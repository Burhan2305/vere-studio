import Link from "next/link";
import { BtnLink } from "@/components/ui/Btn";
import { Photo } from "@/components/ui/Photo";
import { getProduct } from "@/content/products";
import { pkr } from "@/lib/utils";

const picks = ["laal-embroidered-suit", "basant-floral-suit", "shab-velvet-shawl-suit", "neel-printed-suit"]
  .map((s) => getProduct(s)!)
  .filter(Boolean);

/** Eastern wear in arched frames, staggered vertically so the row reads like a gallery wall. */
export function EasternEdit() {
  return (
    <section aria-labelledby="east-title" className="overflow-hidden bg-cream py-24 lg:py-36">
      <div className="page-wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p data-reveal className="eyebrow text-bronze">
              The eastern edit
            </p>
            <h2 id="east-title" data-split className="display mt-4 text-[clamp(2.75rem,1rem+6vw,7.5rem)] leading-[0.95]">
              Threads of <em>tradition</em>.
            </h2>
          </div>
          <p data-reveal className="max-w-[42ch] text-[1.0625rem] text-ink/80">
            Three-piece suits and formals in lawn, chiffon and velvet: hand-finished embroidery in colours that carry from daytime to the wedding season.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-14 lg:grid-cols-4 lg:gap-x-8">
          {picks.map((p, i) => (
            <Link
              key={p.slug}
              href={`/product/${p.slug}`}
              data-reveal
              className={`group block ${i % 2 === 1 ? "lg:mt-20" : ""}`}
            >
              <div className="zoom-frame relative aspect-[3/4.3] rounded-t-[999px]">
                <Photo id={p.images[0]} alt={p.name} sizes="(min-width: 64rem) 22vw, 46vw" focus="50% 25%" />
                <span className="eyebrow absolute top-[14%] left-1/2 -translate-x-1/2 bg-ivory/90 px-3 py-1.5 text-[0.5625rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  View piece
                </span>
              </div>
              <div className="mt-5 text-center">
                <p className="eyebrow text-taupe">0{i + 1}</p>
                <h3 className="display mt-2 text-[1.35rem] leading-tight italic">{p.name}</h3>
                <p className="mt-1 text-[0.875rem] tabular-nums text-ink/70">{pkr(p.price)}</p>
              </div>
            </Link>
          ))}
        </div>

        <div data-reveal className="mt-16 flex justify-center">
          <BtnLink href="/eastern-wear" variant="dark">
            Shop eastern wear
          </BtnLink>
        </div>
      </div>
    </section>
  );
}
