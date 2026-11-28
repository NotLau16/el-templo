export const WA_NUMBER = "5493516285224";
export const WA_LINK = `https://wa.me/${WA_NUMBER}`;
export const IG_LINK = "https://www.instagram.com/eltemplo.sdwch/";
export const MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=Ituzaing%C3%B3+498+C%C3%B3rdoba+Argentina";

/** Formato ARS determinista ($13.800): evita diferencias de Intl entre servidor y cliente. */
export const ars = (n: number) => "$" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// Minutos desde las 00:00. Cierres > 1440 pasan la medianoche (1800 = 06:00 del día siguiente).
const SCHEDULE: Record<number, [number, number] | null> = {
  0: null, 1: [600, 1380], 2: [600, 1380], 3: [600, 1380], 4: [600, 1800], 5: [600, 1800], 6: [660, 1800],
};

export const WEEK = [
  { day: "Lunes", hours: "10:00 – 23:00", night: false },
  { day: "Martes", hours: "10:00 – 23:00", night: false },
  { day: "Miércoles", hours: "10:00 – 23:00", night: false },
  { day: "Jueves", hours: "10:00 – 06:00", night: true },
  { day: "Viernes", hours: "10:00 – 06:00", night: true },
  { day: "Sábado", hours: "11:00 – 06:00", night: true },
  { day: "Domingo", hours: "Cerrado", night: false },
];

export function getStatus(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Argentina/Cordoba", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const mins = Number(get("hour")) * 60 + Number(get("minute"));
  const today = SCHEDULE[day];
  const yesterday = SCHEDULE[(day + 6) % 7];
  const overflow = !!yesterday && yesterday[1] > 1440 && mins < yesterday[1] - 1440;
  const inToday = !!today && mins >= today[0] && mins < today[1];
  const night = overflow || (inToday && !!today && today[1] > 1440 && mins >= 1200);
  return { open: overflow || inToday, night };
}
