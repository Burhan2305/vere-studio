"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/content/products";

export type CartLine = { slug: string; size: string; qty: number };

type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, size: string, qty?: number) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
  /** Last item added: used for the "added" confirmation */
  lastAdded: string | null;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "vere-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  // Load once on the client; storage may be unavailable (private mode), so never throw.
  useEffect(() => {
    let saved: CartLine[] = [];
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) saved = (JSON.parse(raw) as CartLine[]).filter((l) => getProduct(l.slug) && l.qty > 0);
    } catch {}
    // Applied from a microtask so the first client render matches the server's empty cart.
    queueMicrotask(() => {
      setLines(saved);
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  // Close the drawer when the route changes (derived during render, no effect needed).
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.classList.toggle("scroll-locked", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const add = useCallback((slug: string, size: string, qty = 1) => {
    setLines((cur) => {
      const found = cur.find((l) => l.slug === slug && l.size === size);
      if (found) return cur.map((l) => (l === found ? { ...l, qty: Math.min(10, l.qty + qty) } : l));
      return [...cur, { slug, size, qty }];
    });
    setLastAdded(slug);
    setOpen(true);
  }, []);

  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setLines((cur) =>
      cur.flatMap((l) => (l.slug === slug && l.size === size ? (qty <= 0 ? [] : [{ ...l, qty: Math.min(10, qty) }]) : [l])),
    );
  }, []);

  const remove = useCallback((slug: string, size: string) => {
    setLines((cur) => cur.filter((l) => !(l.slug === slug && l.size === size)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartCtx>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return { lines, count, subtotal, open, setOpen, add, setQty, remove, clear, lastAdded };
  }, [lines, open, add, setQty, remove, clear, lastAdded]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

export const FREE_SHIPPING_FROM = 25000;
export const SHIPPING_FEE = 450;
