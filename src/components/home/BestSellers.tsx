import Link from "next/link";
import { ProductCard } from "@/components/shop/ProductCard";
import { BtnLink } from "@/components/ui/Btn";
import { getProduct } from "@/content/products";

const picks = ["chandni-lawn-suit", "pudina-linen-suit", "jamun-chiffon-suit", "gulab-pret-suit"]
  .map((s) => getProduct(s))
  .filter((p): p is NonNullable<typeof p> => !!p);

/** A clean grid of customer favourites with the existing hover image swap. */
export function BestSellers() {
  return (
    <section aria-labelledby="best-title" className="bg-cream py-24 lg:py-36">
      <div className="page-wrap">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p data-reveal className="eyebrow text-bronze">
              Customer favourites
            </p>
            <h2 id="best-title" data-split className="display mt-4 text-[clamp(2.5rem,1rem+5.4vw,6.5rem)] leading-[0.95]">
              Best <em>sellers</em>.
            </h2>
          </div>
          <Link data-reveal href="/shop" className="link-draw eyebrow w-fit py-2">
            Shop all
          </Link>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {picks.map((p) => (
            <div key={p.slug} data-reveal>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
        <div data-reveal className="mt-14 flex justify-center">
          <BtnLink href="/new-arrivals" variant="dark">
            New arrivals
          </BtnLink>
        </div>
      </div>
    </section>
  );
}
