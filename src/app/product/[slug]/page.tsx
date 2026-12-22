import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductBuy } from "@/components/shop/ProductBuy";
import { ProductCard } from "@/components/shop/ProductCard";
import { Photo } from "@/components/ui/Photo";
import { categoryHref, categoryMeta, getProduct, products, related } from "@/content/products";
import { site } from "@/content/site";
import { pkr } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.blurb } : {};
}

export default async function ProductPage({ params }: Params) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const cat = categoryMeta[p.category];
  const more = related(p);

  return (
    <>
      <div className="page-wrap pt-6 pb-24 lg:pt-10 lg:pb-32">
        <nav aria-label="Breadcrumb" className="mb-6 text-[0.8125rem] text-taupe">
          <Link href="/" className="link-draw">
            Home
          </Link>{" "}
          /{" "}
          <Link href={categoryHref[p.category]} className="link-draw">
            {cat.label}
          </Link>{" "}
          / <span className="text-ink">{p.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="grid grid-cols-2 gap-3 lg:col-span-7 lg:gap-4">
            <div data-mask className="relative col-span-2 aspect-[4/5] overflow-hidden bg-cream">
              <Photo id={p.images[0]} alt={`${p.name}, front`} priority sizes="(min-width: 64rem) 55vw, 100vw" focus="50% 20%" />
            </div>
            <div data-mask className="relative aspect-[3/4] overflow-hidden bg-cream">
              <Photo id={p.images[1]} alt={`${p.name}, styled`} sizes="(min-width: 64rem) 27vw, 50vw" />
            </div>
            <div data-mask className="relative aspect-[3/4] overflow-hidden bg-cream">
              <Photo id={p.images[2]} alt={`${p.fabric} detail`} sizes="(min-width: 64rem) 27vw, 50vw" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-36">
              {p.isNew && <p className="eyebrow text-bronze">New arrival</p>}
              <h1 className="display mt-2 text-[clamp(2.25rem,1.4rem+2.8vw,3.75rem)]">{p.name}</h1>
              <p className="mt-3 text-[1.5rem] tabular-nums">{pkr(p.price)}</p>
              <p className="mt-6 max-w-[48ch] text-ink/80">{p.blurb}</p>

              <dl className="mt-6 grid grid-cols-2 gap-y-2 text-[0.9375rem]">
                <dt className="text-taupe">Colour</dt>
                <dd>{p.colour}</dd>
                <dt className="text-taupe">Fabric</dt>
                <dd>{p.fabric}</dd>
                <dt className="text-taupe">Collection</dt>
                <dd>{cat.label}</dd>
              </dl>

              <div className="mt-8 border-t border-sand pt-8">
                <ProductBuy product={p} />
              </div>

              <div className="mt-8 divide-y divide-sand border-y border-sand">
                <details className="group py-4" open>
                  <summary className="eyebrow flex min-h-9 cursor-pointer list-none items-center justify-between">
                    Details
                    <span aria-hidden="true" className="text-lg transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <ul className="mt-3 grid gap-1.5 text-[0.9375rem] text-ink/80">
                    {p.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </details>
                <details className="group py-4">
                  <summary className="eyebrow flex min-h-9 cursor-pointer list-none items-center justify-between">
                    Shipping and returns
                    <span aria-hidden="true" className="text-lg transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[0.9375rem] text-ink/80">
                    Complimentary shipping over {pkr(site.freeShippingFrom)}, otherwise {pkr(site.shippingFee)}. Seven-day size exchanges on
                    unworn pieces. See the{" "}
                    <Link href="/shipping-returns" className="link-draw link-line">
                      full policy
                    </Link>
                    . This is a demo store, so no order will be fulfilled.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="more-title" className="bg-cream py-20 lg:py-28">
        <div className="page-wrap">
          <h2 id="more-title" data-split className="display text-[clamp(2rem,1.2rem+3vw,3.75rem)]">
            You may also like.
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
            {more.map((m) => (
              <div key={m.slug} data-reveal>
                <ProductCard product={m} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
