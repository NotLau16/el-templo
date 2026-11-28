"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Camera, Check, Plus, RotateCcw } from "lucide-react";
import { MENU, type Sandwich, type Size } from "@/data/menu";
import { useCart } from "./CartProvider";
import SafeImg from "./SafeImg";
import { ars } from "@/lib/utils";

const FILTERS: { id: string; label: string; fn: (s: Sandwich) => boolean }[] = [
  { id: "todos", label: "Todos", fn: () => true },
  { id: "desmechada", label: "Carne desmechada", fn: (s) => s.group === "desmechada" },
  { id: "gourmet", label: "Gourmet / Autor", fn: (s) => s.group === "gourmet" },
  { id: "clasicos", label: "Clásicos", fn: (s) => s.group === "clasico" },
  { id: "minis", label: "Solo minis", fn: (s) => s.mini !== undefined },
];

function Card({ s, forceMini }: { s: Sandwich; forceMini: boolean }) {
  const { items, add } = useCart();
  const [pick, setPick] = useState<Size>("Clásico");
  const [flipped, setFlipped] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const isUnit = s.group === "extra";
  const size: Size = forceMini && s.mini ? "Mini" : s.mini ? pick : "Clásico";
  const price = size === "Mini" && s.mini ? s.mini : s.classic;
  const itemKey = `${s.id}-${isUnit ? "u" : size}`;
  const inCartQty = items.find((i) => i.key === itemKey)?.qty ?? 0;
  const canFlip = Boolean(s.image);

  function handleAdd(e?: React.MouseEvent) {
    e?.stopPropagation();
    add({ id: s.id, name: s.name, size: isUnit ? null : size, price });
    setJustAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="[perspective:1200px]">
      <motion.article
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 24 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative grid h-full min-h-[268px] rounded-2xl"
      >
        {/* Frente: información del sándwich */}
        <div
          aria-hidden={flipped}
          style={{ backfaceVisibility: "hidden" }}
          className={`col-start-1 row-start-1 flex flex-col rounded-2xl border border-vino/15 bg-[#FFFBF2] p-5 ${flipped ? "pointer-events-none" : ""}`}
        >
          <div className="flex items-start justify-between gap-3">
            {canFlip ? (
              <button
                type="button"
                onClick={() => setFlipped(true)}
                aria-label={`Ver foto de ${s.name}`}
                className="group/name flex items-center gap-2 text-left"
              >
                <h3 className="font-display text-3xl font-bold italic text-vino transition group-hover/name:text-vino-dark group-hover/name:underline decoration-oro/70 underline-offset-4">
                  {s.name}
                </h3>
                <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-vino/10 px-2 py-0.5 text-[11px] font-semibold text-vino transition group-hover/name:bg-vino group-hover/name:text-crema">
                  <Camera size={12} />
                  <span className="hidden sm:inline">Foto</span>
                </span>
              </button>
            ) : (
              <h3 className="font-display text-3xl font-bold italic text-vino">{s.name}</h3>
            )}
            {s.tag && <span className="shrink-0 rounded-full bg-vino px-2.5 py-1 text-[11px] font-semibold text-crema">{s.tag}</span>}
          </div>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-carbon/75">{s.ingredients}</p>

          {!isUnit && (
            <div className="mt-4 grid grid-cols-2 rounded-full bg-crema p-1 text-sm font-semibold" role="group" aria-label={`Tamaño de ${s.name}`}>
              {(["Clásico", "Mini"] as Size[]).map((opt) => {
                const disabled = opt === "Mini" && !s.mini;
                const active = size === opt;
                return (
                  <button key={opt} disabled={disabled || forceMini} onClick={() => setPick(opt)} aria-pressed={active}
                    className={`rounded-full py-2 transition ${active ? "bg-vino text-crema" : "text-carbon/70"} ${disabled ? "opacity-30" : ""}`}>
                    {opt}
                  </button>
                );
              })}
            </div>
          )}
          {!isUnit && !s.mini && <p className="mt-1.5 text-xs text-carbon/50">Solo en versión clásica</p>}

          <div className="mt-4 flex items-center justify-between gap-2">
            <span className="font-impact text-3xl tracking-wide">{ars(price)}</span>
            <button onClick={() => handleAdd()} aria-label={`Agregar ${s.name} al pedido`}
              className={`flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-bold transition active:scale-95 ${justAdded ? "bg-fresco text-white" : "bg-carbon text-crema hover:bg-vino"}`}>
              {justAdded ? <Check size={16} /> : <Plus size={16} />}
              <span>{justAdded ? "Agregado" : "Agregar"}</span>
              {inCartQty > 0 && (
                <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-oro px-1.5 text-[11px] font-extrabold text-carbon">
                  {inCartQty}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Dorso: foto del sándwich */}
        {canFlip && s.image && (
          <div
            aria-hidden={!flipped}
            onClick={() => setFlipped(false)}
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            className={`col-start-1 row-start-1 relative cursor-pointer overflow-hidden rounded-2xl border border-oro/40 bg-carbon text-crema shadow-xl ${!flipped ? "pointer-events-none" : ""}`}
          >
            <SafeImg src={s.image} alt={`Sándwich ${s.name}`} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/20 to-carbon/75" />

            <div className="relative flex h-full flex-col justify-between p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-3xl font-bold italic text-oro drop-shadow">{s.name}</h3>
                  {s.tag && (
                    <span className="mt-1 inline-block rounded-full bg-vino/90 px-2.5 py-0.5 text-[11px] font-semibold text-crema">
                      {s.tag}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setFlipped(false); }}
                  aria-label={`Volver a la descripción de ${s.name}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-oro/40 bg-carbon/75 px-3 py-1.5 text-xs font-semibold text-crema backdrop-blur transition hover:bg-vino"
                >
                  <RotateCcw size={12} /> Volver
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="font-impact text-3xl tracking-wide text-crema drop-shadow">{ars(price)}</span>
                <button
                  type="button"
                  onClick={(e) => handleAdd(e)}
                  aria-label={`Agregar ${s.name} al pedido`}
                  className={`flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-bold shadow-lg transition active:scale-95 ${justAdded ? "bg-fresco text-white" : "bg-oro text-carbon hover:brightness-110"}`}
                >
                  {justAdded ? <Check size={16} /> : <Plus size={16} />}
                  <span>{justAdded ? "Agregado" : "Agregar"}</span>
                  {inCartQty > 0 && (
                    <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-vino px-1.5 text-[11px] font-extrabold text-crema">
                      {inCartQty}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </motion.article>
    </div>
  );
}

export default function MenuSection() {
  const [filter, setFilter] = useState("todos");
  const active = FILTERS.find((f) => f.id === filter) ?? FILTERS[0];
  const list = MENU.filter((s) => (filter === "todos" ? true : s.group !== "extra" && active.fn(s)));

  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="font-impact text-5xl uppercase text-vino-dark sm:text-6xl">Los sándwiches + cargados</h2>
      <p className="mt-2 max-w-lg text-carbon/70">Todos en pan ciabatta de masa madre. Elegí clásico o mini y armá tu pedido: te lo mandamos directo a WhatsApp.</p>
      <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2" role="tablist">
        {FILTERS.map((f) => (
          <button key={f.id} role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${filter === f.id ? "border-vino bg-vino text-crema" : "border-vino/30 text-vino"}`}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => <Card key={`${s.id}-${filter}`} s={s} forceMini={filter === "minis"} />)}
      </div>
    </section>
  );
}
