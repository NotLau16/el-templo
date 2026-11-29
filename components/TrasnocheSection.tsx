import { Moon } from "lucide-react";

export default function TrasnocheSection() {
  return (
    <section id="trasnoche" className="overflow-hidden bg-carbon py-14 text-crema sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-10 md:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-oro sm:text-base"><Moon size={18} /> Modo Trasnoche en Nueva Córdoba</p>
          <h2 className="mt-3 font-impact text-4xl uppercase leading-none sm:text-6xl lg:text-7xl">La previa, el bajón y el after tienen templo.</h2>
          <p className="mt-4 max-w-md text-sm text-crema/75 sm:mt-5 sm:text-base">Jueves, viernes y sábados abrimos hasta las 6 de la mañana, en la esquina de Ituzaingó y Rondeau. Pan de masa madre a cualquier hora de la noche.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Jue", "Vie", "Sáb"].map((d) => <span key={d} className="rounded-full border border-oro/50 px-4 py-1.5 text-sm font-bold text-oro">{d}</span>)}
          </div>
        </div>
        <div className="text-center" aria-hidden>
          <div className="font-impact text-[clamp(4.75rem,20vw,9.5rem)] leading-none text-transparent md:text-[clamp(6.25rem,11vw,10.5rem)]" style={{ WebkitTextStroke: "2px #D4A359" }}>06:00</div>
          <p className="font-display text-lg italic text-crema/60 sm:text-xl">hasta que sale el sol</p>
        </div>
      </div>
    </section>
  );
}
