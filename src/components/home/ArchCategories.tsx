import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { img } from "@/content/images";
import { categoryHref, categoryMeta, products, type Category } from "@/content/products";

const tiles: { cat: Category; photo: { id: string; alt: string }; focus: string }[] = [
  { cat: "eastern", photo: img.suitVelvet, focus: "50% 25%" },
  { cat: "bridal", photo: img.bridalTeal, focus: "50% 18%" },
  { cat: "dresses", photo: img.catDress, focus: "50% 25%" },
  { cat: "western", photo: img.catWestern, focus: "50% 18%" },
  { cat: "coords", photo: img.coordCream, focus: "50% 25%" },
  { cat: "accessories", photo: img.catAccessory, focus: "50% 50%" },
];

/** Category navigation in the same arched frames as the edits above. */
export function ArchCategories() {
  return (
    <section aria-labelledby="cat-title" className="bg-ivory py-24 lg:py-36">
      <div className="page-wrap">
        <div className="text-center">
          <p data-reveal className="eyebrow text-bronze">
            Shop by category
          </p>
          <h2 id="cat-title" data-split className="display mt-4 text-[clamp(2.5rem,1rem+5.4vw,6.5rem)] leading-[0.95]">
            Find your <em>occasion</em>.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 lg:gap-x-8">
          {tiles.map(({ cat, photo, focus }, i) => {
            const count = products.filter((p) => p.category === cat).length;
            return (
              <Link key={cat} href={categoryHref[cat]} data-reveal className="group block">
                <div className="zoom-frame relative aspect-[3/4] rounded-t-[999px]">
                  <Photo id={photo.id} alt="" sizes="(min-width: 48rem) 30vw, 46vw" focus={focus} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140d08]/45 via-transparent to-transparent" />
                </div>
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-sand pb-4">
                  <div>
                    <p className="eyebrow text-taupe">0{i + 1}</p>
                    <h3 className="display mt-1 text-[clamp(1.5rem,1.1rem+1vw,2.25rem)] italic leading-tight">{categoryMeta[cat].label}</h3>
                  </div>
                  <p className="shrink-0 text-[0.8125rem] text-taupe transition-transform duration-500 group-hover:translate-x-1">
                    {count} {count === 1 ? "piece" : "pieces"} →
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
