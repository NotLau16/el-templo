"use client";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";
import SafeImg from "./SafeImg";
import { getStatus } from "@/lib/utils";

const LINKS = [
  { href: "#menu", label: "Menú" },
  { href: "#trasnoche", label: "Trasnoche" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#redes", label: "Redes" },
];

function LiveStatus() {
  const [s, setS] = useState<ReturnType<typeof getStatus> | null>(null);
  useEffect(() => {
    const tick = () => setS(getStatus());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  if (!s) return <span className="h-5 w-24" aria-hidden />;
  return (
    <span className="flex items-center gap-1.5 text-xs font-semibold text-crema/90">
      <span className={`h-2 w-2 rounded-full ${s.open ? "bg-fresco shadow-[0_0_0_3px_rgba(46,125,50,.35)]" : "bg-crema/40"}`} />
      {s.open ? (s.night ? "Modo Trasnoche hasta las 6 AM" : "Abierto ahora") : "Cerrado ahora"}
    </span>
  );
}

export default function Navbar() {
  const { count, setOpen } = useCart();
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-vino-dark">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label="El Templo Sandwichería">
          <SafeImg src="/images/logo.png" alt="Logo El Templo Sandwichería" className="h-10 w-10 rounded-full object-contain shadow-md ring-1 ring-oro/40" />
          <span className="font-display text-xl font-bold italic text-oro">El Templo</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium text-crema/80 md:flex">
          {LINKS.map((l) => <a key={l.href} href={l.href} className="hover:text-oro">{l.label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <LiveStatus />
          <button onClick={() => setOpen(true)} aria-label={`Abrir pedido, ${count} ítems`}
            className="relative rounded-full bg-oro p-2.5 text-carbon transition active:scale-95">
            <ShoppingBag size={18} />
            {count > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-vino px-1 text-[11px] font-bold text-crema">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
