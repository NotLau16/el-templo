import { MapPin, MessageCircle, Instagram } from "lucide-react";
import { WEEK, WA_LINK, IG_LINK, MAPS_LINK } from "@/lib/utils";

export default function LocationSection() {
  const btn = "flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold";
  return (
    <section id="ubicacion" className="bg-vino-dark py-16 text-crema">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2">
        <div>
          <h2 className="font-impact text-5xl uppercase">Encontrá el templo</h2>
          <p className="mt-2 text-crema/80">Ituzaingó 498, esquina Rondeau — Nueva Córdoba, Córdoba.</p>
          <ul className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10">
            {WEEK.map((w) => (
              <li key={w.day} className={`flex justify-between px-4 py-2.5 text-sm ${w.night ? "font-bold text-oro" : ""}`}>
                <span>{w.day}</span><span>{w.hours}{w.night && " (trasnoche)"}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className={`${btn} bg-fresco text-white`}><MessageCircle size={16} /> WhatsApp</a>
            <a href={IG_LINK} target="_blank" rel="noopener noreferrer" className={`${btn} border border-crema/40`}><Instagram size={16} /> Instagram</a>
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className={`${btn} bg-oro text-carbon`}><MapPin size={16} /> Cómo llegar</a>
          </div>
        </div>
        <iframe title="Mapa de El Templo Sandwichería" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Ituzaing%C3%B3+498,+C%C3%B3rdoba,+Argentina&output=embed"
          className="h-80 w-full rounded-2xl border-0 md:h-full md:min-h-[26rem]" />
      </div>
    </section>
  );
}
