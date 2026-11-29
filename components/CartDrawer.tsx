"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X, Send } from "lucide-react";
import { useCart } from "./CartProvider";
import { ars, WA_NUMBER } from "@/lib/utils";

export default function CartDrawer() {
  const { items, count, total, open, setOpen, change, clear } = useCart();
  const [mode, setMode] = useState<"retiro" | "envio">("retiro");
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const canSend = items.length > 0 && name.trim() !== "" && !(mode === "envio" && address.trim() === "");

  function send() {
    const lines = items.map((i) => `• ${i.qty}x ${i.name}${i.size ? ` (${i.size})` : ""} – ${ars(i.qty * i.price)}`);
    const parts: (string | null)[] = [
      "🔥 *Nuevo pedido – El Templo*",
      `👤 ${name.trim()}`,
      mode === "retiro" ? "🏪 Retiro en el local (Ituzaingó 498)" : `🛵 Envío a: ${address.trim()}`,
      "", "🥪 *Pedido:*", ...lines, "",
      `💰 *Total: ${ars(total)}*`,
      notes.trim() ? `📝 Notas: ${notes.trim()}` : null,
    ];
    const msg = parts.filter((l): l is string => l !== null).join("\n");
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  }

  const field = "w-full rounded-xl border border-vino/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-vino";

  return (
    <>
      <AnimatePresence>
        {!open && count > 0 && (
          <motion.button
            key="floating-cart"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            onClick={() => setOpen(true)}
            aria-label={`Ver carrito, ${count} ítems, total ${ars(total)}`}
            className="fixed bottom-4 right-4 z-40 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full bg-vino px-4 py-3 text-sm font-bold text-crema shadow-[0_12px_30px_rgba(18,16,16,0.45)] ring-2 ring-oro/70 transition hover:bg-vino-dark active:scale-95 sm:bottom-5 sm:right-5 sm:gap-3 sm:px-5 sm:py-3.5"
          >
            <ShoppingBag size={18} className="text-oro" />
            <span>Ver carrito ({count})</span>
            <span className="rounded-full bg-oro px-2.5 py-0.5 font-impact text-base tracking-wide text-carbon">{ars(total)}</span>
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <>
            <motion.div key="bg" className="fixed inset-0 z-50 bg-carbon/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside key="panel" role="dialog" aria-label="Tu pedido"
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-crema shadow-2xl"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.28 }}>
            <div className="flex items-center justify-between border-b border-vino/15 p-4">
              <h2 className="font-display text-2xl font-bold italic text-vino">Tu pedido</h2>
              <button onClick={() => setOpen(false)} aria-label="Cerrar" className="rounded-full p-2 hover:bg-vino/10"><X size={20} /></button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-4">
              {items.length === 0 ? (
                <p className="py-10 text-center text-carbon/60">Todavía no agregaste nada. Elegí un sándwich del menú.</p>
              ) : (
                <ul className="space-y-3">
                  {items.map((i) => (
                    <li key={i.key} className="flex items-center justify-between gap-3 rounded-xl bg-[#FFFBF2] p-3">
                      <div>
                        <p className="font-display text-lg font-bold italic text-vino">{i.name}{i.size && <span className="font-sans text-xs font-semibold not-italic text-carbon/60"> · {i.size}</span>}</p>
                        <p className="text-sm font-semibold">{ars(i.qty * i.price)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => change(i.key, -1)} aria-label="Quitar uno" className="rounded-full border border-vino/30 p-1.5"><Minus size={14} /></button>
                        <span className="w-5 text-center font-bold">{i.qty}</span>
                        <button onClick={() => change(i.key, 1)} aria-label="Agregar uno" className="rounded-full border border-vino/30 p-1.5"><Plus size={14} /></button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="grid grid-cols-2 rounded-full bg-white p-1 text-sm font-semibold">
                {([["retiro", "Retiro en el local"], ["envio", "Envío a domicilio"]] as const).map(([v, l]) => (
                  <button key={v} onClick={() => setMode(v)} aria-pressed={mode === v} className={`rounded-full py-2 ${mode === v ? "bg-vino text-crema" : "text-carbon/70"}`}>{l}</button>
                ))}
              </div>
              {mode === "retiro" && <p className="-mt-3 text-xs text-carbon/60">Retirás en Ituzaingó 498, esquina Rondeau.</p>}
              {mode === "envio" && <input className={field} required placeholder="Dirección de entrega (obligatoria)" value={address} onChange={(e) => setAddress(e.target.value)} />}
              <input className={field} required aria-required="true" placeholder="Tu nombre (obligatorio)" value={name} onChange={(e) => setName(e.target.value)} />
              <textarea className={field} rows={2} placeholder='Notas (ej: "sin pepinos", "pago con transferencia")' value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>

            <div className="space-y-3 border-t border-vino/15 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Total</span>
                <span className="font-impact text-3xl">{ars(total)}</span>
              </div>
              {items.length > 0 && !canSend && (
                <p className="text-xs font-medium text-vino">
                  {name.trim() === "" && mode === "envio" && address.trim() === ""
                    ? "Completá tu nombre y dirección para enviar el pedido."
                    : name.trim() === ""
                      ? "Completá tu nombre para enviar el pedido."
                      : "Completá la dirección de entrega para enviar el pedido."}
                </p>
              )}
              <button onClick={send} disabled={!canSend} className="flex w-full items-center justify-center gap-2 rounded-full bg-fresco py-3.5 font-bold text-white transition active:scale-[.98] disabled:opacity-40">
                <Send size={18} /> Enviar pedido por WhatsApp
              </button>
              {items.length > 0 && <button onClick={clear} className="w-full text-center text-xs text-carbon/60 underline">Vaciar pedido</button>}
            </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
