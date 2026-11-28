"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import { MENU, type Sandwich, type Size } from "@/data/menu";
import { useCart } from "./CartProvider";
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
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const isUnit = s.group === "extra";
  const size: Size = forceMini && s.mini ? "Mini" : s.mini ? pick : "Clásico";
  const price = size === "Mini" && s.mini ? s.mini : s.classic;
  const itemKey = `${s.id}-${isUnit ? "u" : size}`;
  const inCartQty = items.find((i) => i.key === itemKey)?.qty ?? 0;

  function handleAdd() {
    add({ id: s.id, name: s.name, size: isUnit ? null : size, price });
    setJustAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <article className="flex flex-col rounded-2xl border border-vino/15 bg-[#FFFBF2] p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-3xl font-bold italic text-vino">{s.name}</h3>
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
        <button onClick={handleAdd} aria-label={`Agregar ${s.name} al pedido`}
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
    </article>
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
