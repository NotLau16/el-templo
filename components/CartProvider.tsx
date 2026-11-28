"use client";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Size } from "@/data/menu";

export interface CartItem { key: string; id: string; name: string; size: Size | null; price: number; qty: number }
interface Ctx {
  items: CartItem[]; count: number; total: number; open: boolean;
  setOpen: (v: boolean) => void;
  add: (i: Omit<CartItem, "qty" | "key">) => void;
  change: (key: string, delta: number) => void;
  clear: () => void;
}
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  const value = useMemo<Ctx>(() => ({
    items, open, setOpen,
    count: items.reduce((a, i) => a + i.qty, 0),
    total: items.reduce((a, i) => a + i.qty * i.price, 0),
    add: (i) => setItems((prev) => {
      const key = `${i.id}-${i.size ?? "u"}`;
      return prev.some((p) => p.key === key)
        ? prev.map((p) => (p.key === key ? { ...p, qty: p.qty + 1 } : p))
        : [...prev, { ...i, key, qty: 1 }];
    }),
    change: (key, d) => setItems((prev) => prev.map((p) => (p.key === key ? { ...p, qty: p.qty + d } : p)).filter((p) => p.qty > 0)),
    clear: () => setItems([]),
  }), [items, open]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
