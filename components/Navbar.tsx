"use client";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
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
  if (!s) return <span className="h-5 w-16 lg:w-24" aria-hidden />;
  return (
    <span className="flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-crema/90">
      <span className={`h-2 w-2 shrink-0 rounded-full ${s.open ? "bg-fresco shadow-[0_0_0_3px_rgba(46,125,50,.35)]" : "bg-crema/40"}`} />
      <span className="lg:hidden">{s.open ? (s.night ? "Hasta 6 AM" : "Abierto") : "Cerrado"}</span>
      <span className="hidden lg:inline">{s.open ? (s.night ? "Modo Trasnoche hasta las 6 AM" : "Abierto ahora") : "Cerrado ahora"}</span>
    </span>
  );
}

export default function Navbar() {
  const { count, setOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-vino-dark">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3">
        <a href="#top" onClick={() => setMenuOpen(false)} className="flex shrink-0 items-center gap-2 sm:gap-2.5" aria-label="El Templo Sandwichería">
          <SafeImg src="/images/logo.png" alt="Logo El Templo Sandwichería" className="h-9 w-9 rounded-full object-contain shadow-md ring-1 ring-oro/40 sm:h-10 sm:w-10" />
          <span className="font-display text-lg font-bold italic text-oro sm:text-xl">El Templo</span>
        </a>
        <nav className="hidden items-center gap-4 text-sm font-medium text-crema/80 md:flex lg:gap-6">
          {LINKS.map((l) => <a key={l.href} href={l.href} className="transition hover:text-oro">{l.label}</a>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LiveStatus />
          <button onClick={() => setOpen(true)} aria-label={`Abrir pedido, ${count} ítems`}
            className="relative shrink-0 rounded-full bg-oro p-2.5 text-carbon transition active:scale-95">
            <ShoppingBag size={18} />
            {count > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-vino px-1 text-[11px] font-bold text-crema">{count}</span>}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            className="rounded-full border border-white/15 p-2 text-crema transition hover:border-oro/50 hover:text-oro md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav aria-label="Navegación móvil" className="border-t border-white/10 bg-vino-dark px-4 py-3 md:hidden">
          <div className="flex flex-col divide-y divide-white/10">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-semibold text-crema/90 transition hover:text-oro"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
