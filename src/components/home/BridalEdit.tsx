import Link from "next/link";
import { BtnLink } from "@/components/ui/Btn";
import { Photo } from "@/components/ui/Photo";
import { getProduct } from "@/content/products";
import { pkr } from "@/lib/utils";

const picks = [
  { slug: "zarina-bridal-set", focus: "50% 18%", offset: "" },
  { slug: "surkh-bridal-lehenga", focus: "50% 55%", offset: "lg:mt-24" },
  { slug: "neelam-teal-bridal", focus: "50% 18%", offset: "lg:mt-8" },
].map((p) => ({ ...p, product: getProduct(p.slug)! }));

/** The bridal edit: a dark, jewel-toned chapter with three tall portraits. */
export function BridalEdit() {
  return (
    <section aria-labelledby="bridal-title" className="overflow-hidden bg-umber py-24 text-ivory lg:py-36">
      <div className="page-wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p data-reveal className="eyebrow text-sand">
              The bridal edit
            </p>
            <h2 id="bridal-title" data-split className="display mt-4 text-[clamp(2.75rem,1rem+7vw,9rem)] leading-[0.92]">
              For the <em>biggest</em> day.
            </h2>
          </div>
          <p data-reveal className="text-[1.0625rem] text-ivory/75 lg:col-span-4">
            Velvet, zardozi and hand-set crystals: bridal couture made to measure, with fittings arranged by the studio.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3 lg:gap-10">
          {picks.map(({ product: p, focus, offset }) => (
            <Link key={p.slug} href={`/product/${p.slug}`} data-reveal className={`group block ${offset}`}>
              <div className="zoom-frame relative aspect-[3/4.5] bg-charcoal">
                <Photo id={p.images[0]} alt={p.name} sizes="(min-width: 48rem) 30vw, 100vw" focus={focus} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140d08]/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="display text-[1.6rem] italic leading-tight">{p.name}</p>
                  <p className="mt-1 text-[0.875rem] text-ivory/80 tabular-nums">{pkr(p.price)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div data-reveal className="mt-16">
          <BtnLink href="/bridal" variant="light">
            Explore bridal
          </BtnLink>
        </div>
      </div>
    </section>
  );
}
