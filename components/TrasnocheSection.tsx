import { Moon } from "lucide-react";

export default function TrasnocheSection() {
  return (
    <section id="trasnoche" className="bg-carbon py-20 text-crema">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 font-semibold text-oro"><Moon size={18} /> Modo Trasnoche en Nueva Córdoba</p>
          <h2 className="mt-3 font-impact text-5xl uppercase leading-none sm:text-7xl">La previa, el bajón y el after tienen templo.</h2>
          <p className="mt-5 max-w-md text-crema/75">Jueves, viernes y sábados abrimos hasta las 6 de la mañana, en la esquina de Ituzaingó y Rondeau. Pan de masa madre a cualquier hora de la noche.</p>
          <div className="mt-6 flex gap-2">
            {["Jue", "Vie", "Sáb"].map((d) => <span key={d} className="rounded-full border border-oro/50 px-4 py-1.5 text-sm font-bold text-oro">{d}</span>)}
          </div>
        </div>
        <div className="text-center" aria-hidden>
          <div className="font-impact text-[clamp(7rem,28vw,15rem)] leading-none text-transparent" style={{ WebkitTextStroke: "2px #D4A359" }}>06:00</div>
          <p className="font-display text-xl italic text-crema/60">hasta que sale el sol</p>
        </div>
      </div>
    </section>
  );
}
