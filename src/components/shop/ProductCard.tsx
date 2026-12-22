import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { categoryMeta, type Product } from "@/content/products";
import { pkr } from "@/lib/utils";

export function ProductCard({
  product,
  priority,
  sizes = "(min-width: 64rem) 25vw, 50vw",
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <article data-card className="group">
      <Link href={`/product/${product.slug}`} className="block" aria-label={`${product.name}, ${pkr(product.price)}`}>
        <div className="zoom-frame relative aspect-[3/4]">
          <Photo id={product.images[0]} alt="" sizes={sizes} priority={priority} />
          <div className="alt-img absolute inset-0">
            <Photo id={product.images[1]} alt="" sizes={sizes} />
          </div>
          {product.isNew && (
            <span className="eyebrow absolute top-3 left-3 bg-ivory px-3 py-1.5 text-[0.625rem]">New</span>
          )}
          <span className="eyebrow absolute inset-x-0 bottom-0 translate-y-full bg-ivory/95 py-3 text-center text-[0.625rem] transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-y-0 max-lg:hidden">
            View piece
          </span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="display text-[1.25rem] leading-tight">{product.name}</h3>
            <p className="mt-1 text-[0.8125rem] text-taupe">
              {categoryMeta[product.category].label} · {product.colour}
            </p>
          </div>
          <p className="shrink-0 pt-0.5 text-[0.875rem] tabular-nums">{pkr(product.price)}</p>
        </div>
      </Link>
    </article>
  );
}
