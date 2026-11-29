import { MapPin } from "lucide-react";
import { WEEK, MAPS_LINK } from "@/lib/utils";

export default function LocationSection() {
  return (
    <section id="ubicacion" className="relative z-0 isolate bg-vino-dark pb-16 pt-12 text-crema sm:pb-20 sm:pt-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2">
        <div>
          <h2 className="font-impact text-4xl uppercase sm:text-5xl">Encontrá el templo</h2>
          <p className="mt-2 text-sm text-crema/80 sm:text-base">Ituzaingó 498, esquina Rondeau — Nueva Córdoba, Córdoba.</p>
          <ul className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10">
            {WEEK.map((w) => (
              <li key={w.day} className={`flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs sm:px-4 sm:text-sm ${w.night ? "font-bold text-oro" : ""}`}>
                <span>{w.day}</span><span className="text-right">{w.hours}{w.night && " (trasnoche)"}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-oro px-5 py-3 text-sm font-bold text-carbon transition hover:brightness-110"><MapPin size={16} /> Cómo llegar</a>
          </div>
        </div>
        <iframe title="Mapa de El Templo Sandwichería" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Ituzaing%C3%B3+498,+C%C3%B3rdoba,+Argentina&output=embed"
          className="relative z-0 h-72 w-full rounded-2xl border-0 sm:h-80 md:h-full md:min-h-[26rem]" />
      </div>
    </section>
  );
}
