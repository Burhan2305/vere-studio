"use client";

import { CartLines, ShippingNote } from "@/components/cart/CartDrawer";
import { FREE_SHIPPING_FROM, SHIPPING_FEE, useCart } from "@/components/cart/CartProvider";
import { BtnLink } from "@/components/ui/Btn";
import { pkr } from "@/lib/utils";

export function CartView() {
  const { lines, subtotal, count } = useCart();
  const shipping = subtotal >= FREE_SHIPPING_FROM || subtotal === 0 ? 0 : SHIPPING_FEE;

  if (lines.length === 0) {
    return (
      <div className="page-wrap pb-32 text-center">
        <p className="display text-[clamp(2rem,1.2rem+3vw,3.5rem)]">Your bag is empty.</p>
        <p className="mx-auto mt-4 max-w-[40ch] text-taupe">When you add something, it will wait for you here.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <BtnLink href="/shop">Explore the shop</BtnLink>
          <BtnLink href="/new-arrivals" variant="outline">
            New arrivals
          </BtnLink>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap grid gap-12 pb-24 lg:grid-cols-12 lg:gap-16 lg:pb-36">
      <div className="lg:col-span-7">
        <p className="eyebrow border-b border-sand pb-4 text-taupe">
          {count} {count === 1 ? "item" : "items"}
        </p>
        <CartLines />
      </div>
      <aside aria-label="Order summary" className="lg:col-span-5">
        <div className="bg-cream p-6 sm:p-8 lg:sticky lg:top-36">
          <h2 className="display text-[1.75rem]">Summary</h2>
          <dl className="mt-6 grid grid-cols-2 gap-y-3 text-[0.9375rem]">
            <dt>Subtotal</dt>
            <dd className="text-right tabular-nums">{pkr(subtotal)}</dd>
            <dt>Shipping</dt>
            <dd className="text-right tabular-nums">{shipping === 0 ? "Complimentary" : pkr(shipping)}</dd>
            <dt className="border-t border-sand pt-4 text-[1.0625rem]">Total</dt>
            <dd className="display border-t border-sand pt-4 text-right text-[1.5rem] tabular-nums">{pkr(subtotal + shipping)}</dd>
          </dl>
          <div className="mt-6">
            <ShippingNote subtotal={subtotal} />
          </div>
          <BtnLink href="/checkout" className="mt-8 w-full">
            Continue to checkout
          </BtnLink>
          <p className="mt-4 text-[0.8125rem] text-taupe">Demo store: no payment is taken and no order is placed.</p>
        </div>
      </aside>
    </div>
  );
}
