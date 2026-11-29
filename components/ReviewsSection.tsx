import { Star, Instagram } from "lucide-react";
import { IG_LINK, MAPS_LINK } from "@/lib/utils";

// Reseñas de ejemplo para la demo: reemplazar por reseñas reales de Google Maps.
const REVIEWS = [
  { name: "Camila R.", when: "hace 2 semanas", text: "El de carne desmechada es una locura, el pan de masa madre hace toda la diferencia. Volvimos tres veces en la semana." },
  { name: "Tomás G.", when: "hace un mes", text: "Salvaron la noche a las 4 AM. Llegó rápido, bien cargado y calentito. Totalmente recomendable para después de salir." },
  { name: "Lucía M.", when: "hace 2 meses", text: "Probé el Profeta, de lo más original que comí en Nueva Córdoba. Atención muy amable y precios justos." },
];

export default function ReviewsSection() {
  return (
    <section id="resenas" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-impact text-4xl uppercase text-vino-dark sm:text-5xl">Cinco estrellas, sin vueltas</h2>
          <p className="mt-2 flex items-center gap-2 text-sm text-carbon/70 sm:text-base">
            <span className="flex text-oro">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={18} fill="currentColor" />)}</span>
            <strong className="text-carbon">5.0</strong> · 44 reseñas en Google Maps
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="rounded-full border border-vino px-4 py-2 text-vino">Dejá tu reseña</a>
          <a href={IG_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-vino px-4 py-2 text-crema"><Instagram size={16} /> @eltemplo.sdwch</a>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {REVIEWS.map((r) => (
          <figure key={r.name} className="rounded-2xl border border-carbon/10 bg-white p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-vino font-bold text-crema">{r.name[0]}</span>
              <div><p className="text-sm font-bold">{r.name}</p><p className="text-xs text-carbon/50">{r.when}</p></div>
            </div>
            <div className="mt-3 flex text-oro">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} fill="currentColor" />)}</div>
            <blockquote className="mt-2 text-sm leading-relaxed text-carbon/80">{r.text}</blockquote>
          </figure>
        ))}
      </div>
    </section>
  );
}
