"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useRef, useState } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { categoryMeta, products, type Category } from "@/content/products";
import { gsap, useMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Sort = "featured" | "newest" | "price-asc" | "price-desc";
const SIZES = ["XS", "S", "M", "L", "XL"];
const cats = Object.keys(categoryMeta) as Category[];

type Props = {
  /** Fix the category (category pages); omit on Shop All to show category chips. */
  category?: Category;
  onlyNew?: boolean;
};

export function Collection(props: Props) {
  return (
    <Suspense fallback={<div className="page-wrap min-h-[60vh]" aria-busy="true" />}>
      <CollectionKeyed {...props} />
    </Suspense>
  );
}

// Re-initialise when the URL query changes (e.g. a new header search).
function CollectionKeyed(props: Props) {
  const sp = useSearchParams();
  return <CollectionInner key={sp.toString()} {...props} q0={sp.get("q") ?? ""} cat0={sp.get("category")} />;
}

function CollectionInner({ category, onlyNew, q0, cat0 }: Props & { q0: string; cat0: string | null }) {
  const fixed = category;
  const [cat, setCat] = useState<Category | "all">(fixed ?? (cats.includes(cat0 as Category) ? (cat0 as Category) : "all"));
  const [q, setQ] = useState(q0);
  const [size, setSize] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>(onlyNew ? "newest" : "featured");
  const root = useRef<HTMLDivElement>(null);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let out = products.filter(
      (p) =>
        (fixed ? p.category === fixed : cat === "all" || p.category === cat) &&
        (!onlyNew || p.isNew) &&
        (!size || p.sizes.includes(size)) &&
        (!term || `${p.name} ${p.colour} ${p.fabric} ${categoryMeta[p.category].label}`.toLowerCase().includes(term)),
    );
    if (sort === "price-asc") out = [...out].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") out = [...out].sort((a, b) => b.price - a.price);
    else if (sort === "newest") out = [...out].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    else out = [...out].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return out;
  }, [fixed, cat, q, size, sort, onlyNew]);

  const sig = list.map((p) => p.slug).join("|");
  useMotion(
    root,
    () => {
      gsap.from("[data-card]", { autoAlpha: 0, y: 34, duration: 0.9, stagger: 0.05, ease: "power3.out" });
    },
    [sig],
  );

  const chip = (active: boolean) =>
    cn(
      "min-h-11 border px-5 text-[0.75rem] tracking-[0.14em] uppercase transition-colors duration-300",
      active ? "border-charcoal bg-charcoal text-ivory" : "border-sand hover:border-charcoal",
    );

  return (
    <div ref={root} className="page-wrap pb-24 lg:pb-36">
      <div className="sticky top-[6.1rem] z-30 -mx-[clamp(1.25rem,0.6rem+2.8vw,3.5rem)] border-y border-sand bg-ivory/95 px-[clamp(1.25rem,0.6rem+2.8vw,3.5rem)] py-4 backdrop-blur-md max-lg:static">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
            {!fixed && (
              <>
                <button type="button" className={chip(cat === "all")} aria-pressed={cat === "all"} onClick={() => setCat("all")}>
                  All
                </button>
                {cats.map((c) => (
                  <button key={c} type="button" className={chip(cat === c)} aria-pressed={cat === c} onClick={() => setCat(c)}>
                    {categoryMeta[c].label}
                  </button>
                ))}
              </>
            )}
            {fixed && <p className="eyebrow py-3 text-taupe">{categoryMeta[fixed].blurb}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <label className="sr-only" htmlFor="col-q">
              Search products
            </label>
            <input
              id="col-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search"
              className="field !min-h-11 !w-36 !py-2 text-[0.9375rem]"
            />
            <label className="sr-only" htmlFor="col-size">
              Size
            </label>
            <select
              id="col-size"
              value={size ?? ""}
              onChange={(e) => setSize(e.target.value || null)}
              className="min-h-11 border-b border-taupe bg-transparent pr-2 text-[0.9375rem]"
            >
              <option value="">Any size</option>
              {SIZES.map((s) => (
                <option key={s} value={s}>
                  Size {s}
                </option>
              ))}
            </select>
            <label className="sr-only" htmlFor="col-sort">
              Sort by
            </label>
            <select
              id="col-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="min-h-11 border-b border-taupe bg-transparent pr-2 text-[0.9375rem]"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>
      </div>

      <p className="mt-6 text-[0.875rem] text-taupe" role="status" aria-live="polite">
        {list.length} {list.length === 1 ? "piece" : "pieces"}
        {q.trim() && <> matching “{q.trim()}”</>}
      </p>

      {list.length === 0 ? (
        <div className="py-24 text-center">
          <p className="display text-[2rem]">Nothing matches yet.</p>
          <p className="mt-3 text-taupe">Try a different search or clear the filters.</p>
          <button
            type="button"
            className="link-draw eyebrow mt-6 min-h-11"
            onClick={() => {
              setQ("");
              setSize(null);
              setCat(fixed ?? "all");
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16">
          {list.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}
