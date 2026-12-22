"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Btn } from "@/components/ui/Btn";
import type { Product } from "@/content/products";
import { cn } from "@/lib/utils";

export function ProductBuy({ product }: { product: Product }) {
  const { add } = useCart();
  const single = product.sizes.length === 1;
  const [size, setSize] = useState<string | null>(single ? product.sizes[0] : null);
  const [error, setError] = useState(false);

  function onAdd() {
    if (!size) {
      setError(true);
      return;
    }
    add(product.slug, size);
  }

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p id="size-label" className="eyebrow">
          {single ? "Size" : "Select size"}
        </p>
        {!single && (
          <Link href="/faq" className="link-draw text-[0.8125rem] text-taupe">
            Size guidance
          </Link>
        )}
      </div>
      <div role="radiogroup" aria-labelledby="size-label" className="mt-3 flex flex-wrap gap-2">
        {product.sizes.map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={size === s}
            onClick={() => {
              setSize(s);
              setError(false);
            }}
            className={cn(
              "min-h-12 min-w-14 border px-4 text-[0.8125rem] tracking-[0.1em] uppercase transition-colors duration-300",
              size === s ? "border-charcoal bg-charcoal text-ivory" : "border-sand hover:border-charcoal",
            )}
          >
            {s}
          </button>
        ))}
      </div>
      <p role="alert" className="mt-3 min-h-5 text-[0.875rem] text-[#9b2c2c]">
        {error && "Please choose a size to add this piece to your bag."}
      </p>
      <Btn variant="dark" className="mt-3 w-full" onClick={onAdd}>
        Add to bag
      </Btn>
    </div>
  );
}
