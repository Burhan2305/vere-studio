"use client";

import Link from "next/link";
import { useRef } from "react";
import { FREE_SHIPPING_FROM, useCart } from "@/components/cart/CartProvider";
import { Btn, BtnLink } from "@/components/ui/Btn";
import { Photo } from "@/components/ui/Photo";
import { getProduct } from "@/content/products";
import { cn, pkr } from "@/lib/utils";

export function CartLines({ compact }: { compact?: boolean }) {
  const { lines, setQty, remove } = useCart();
  return (
    <ul className="divide-y divide-sand">
      {lines.map((l) => {
        const p = getProduct(l.slug)!;
        return (
          <li key={`${l.slug}-${l.size}`} className={cn("flex gap-4", compact ? "py-5" : "py-7")}>
            <Link href={`/product/${p.slug}`} className={cn("shrink-0", compact ? "w-24" : "w-28 sm:w-36")}>
              <div className="zoom-frame aspect-[3/4]">
                <Photo id={p.images[0]} alt={p.name} sizes="150px" />
              </div>
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex justify-between gap-3">
                <div>
                  <Link href={`/product/${p.slug}`} className="display text-[1.15rem] leading-tight">
                    {p.name}
                  </Link>
                  <p className="mt-1 text-[0.8125rem] text-taupe">
                    {p.colour} · Size {l.size}
                  </p>
                </div>
                <p className="shrink-0 text-[0.875rem] tabular-nums">{pkr(p.price * l.qty)}</p>
              </div>
              <div className="mt-auto flex items-center justify-between pt-4">
                <div className="flex items-center border border-sand">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${p.name}`}
                    className="grid size-11 place-items-center text-lg"
                    onClick={() => setQty(l.slug, l.size, l.qty - 1)}
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-[0.875rem] tabular-nums" aria-live="polite">
                    {l.qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${p.name}`}
                    className="grid size-11 place-items-center text-lg"
                    onClick={() => setQty(l.slug, l.size, l.qty + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => remove(l.slug, l.size)}
                  className="link-draw min-h-11 text-[0.8125rem] text-taupe"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ShippingNote({ subtotal }: { subtotal: number }) {
  const left = FREE_SHIPPING_FROM - subtotal;
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);
  return (
    <div>
      <p className="text-[0.8125rem] text-ink">
        {left > 0 ? `You are ${pkr(left)} away from complimentary shipping.` : "Your order qualifies for complimentary shipping."}
      </p>
      <div className="mt-2 h-px bg-sand">
        <div className="h-px bg-charcoal transition-[width] duration-700 ease-[var(--ease-out)]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { lines, subtotal, open, setOpen, count } = useCart();
  const panel = useRef<HTMLDivElement>(null);

  return (
    <div
      className={cn("fixed inset-0 z-[70]", open ? "visible" : "invisible delay-500")}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <button
        type="button"
        aria-label="Close bag"
        tabIndex={-1}
        onClick={() => setOpen(false)}
        className={cn(
          "absolute inset-0 cursor-default bg-charcoal/45 backdrop-blur-[2px] transition-opacity duration-500",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        ref={panel}
        className={cn(
          "absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl transition-transform duration-700 ease-[var(--ease-out)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-sand px-6 py-5">
          <h2 className="display text-[1.5rem]">
            Your bag <span className="text-taupe text-[1.1rem]">({count})</span>
          </h2>
          <button type="button" onClick={() => setOpen(false)} className="eyebrow -mr-2 min-h-11 px-2" tabIndex={open ? 0 : -1}>
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="display text-[1.75rem]">Your bag is empty.</p>
            <p className="max-w-[28ch] text-taupe">Pieces you add will wait here for you.</p>
            <BtnLink href="/shop" variant="dark">
              Explore the shop
            </BtnLink>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              <CartLines compact />
            </div>
            <div className="border-t border-sand px-6 py-5">
              <ShippingNote subtotal={subtotal} />
              <div className="mt-5 flex items-baseline justify-between">
                <span className="eyebrow">Subtotal</span>
                <span className="display text-[1.5rem] tabular-nums">{pkr(subtotal)}</span>
              </div>
              <p className="mt-1 text-[0.75rem] text-taupe">Shipping calculated at checkout. Demo store: no payment is taken.</p>
              <div className="mt-5 grid gap-3">
                <BtnLink href="/checkout" variant="dark" className="w-full">
                  Checkout
                </BtnLink>
                <Btn variant="outline" className="w-full" onClick={() => setOpen(false)}>
                  Continue browsing
                </Btn>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
