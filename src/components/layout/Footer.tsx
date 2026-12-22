import Link from "next/link";
import { MotionToggle } from "@/components/layout/MotionToggle";
import { Newsletter } from "@/components/layout/Newsletter";
import { nav, site } from "@/content/site";

const col = "grid content-start gap-2.5 text-[0.9375rem]";

export function Footer() {
  return (
    <footer className="bg-umber text-ivory">
      <div className="page-wrap pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display text-[clamp(2.25rem,1.2rem+3vw,4rem)] leading-[1] italic">Letters from the studio.</p>
            <p className="mt-4 max-w-[40ch] text-ivory/70">
              New pieces, fabric notes and private previews. One considered email a month.
            </p>
            <Newsletter />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <div>
              <h2 className="eyebrow mb-5 text-ivory/50">Shop</h2>
              <ul className={col}>
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-draw">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow mb-5 text-ivory/50">Studio</h2>
              <ul className={col}>
                <li>
                  <Link href="/about" className="link-draw">
                    About VÉRÉ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="link-draw">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="link-draw">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/shipping-returns" className="link-draw">
                    Shipping &amp; returns
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow mb-5 text-ivory/50">Visit</h2>
              <address className="grid gap-2.5 text-[0.9375rem] not-italic text-ivory/80">
                <span>{site.address}</span>
                <a href={`mailto:${site.email}`} className="link-draw w-fit">
                  {site.email}
                </a>
                <span>{site.phone}</span>
              </address>
            </div>
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="display mt-20 text-center text-[clamp(4.5rem,2rem+17vw,17rem)] leading-[0.85] tracking-[0.12em] pl-[0.12em] text-ivory/[0.08] select-none"
        >
          VÉRÉ
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-ivory/15 pt-6 text-[0.8125rem] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} BURHAN. All rights reserved. VÉRÉ Studio is a concept brand and this is a demo storefront. Photography via{" "}
            <a href="https://unsplash.com" className="link-draw text-ivory/80" rel="noreferrer">
              Unsplash
            </a>
            .
          </p>
          <div className="text-ivory">
            <MotionToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
