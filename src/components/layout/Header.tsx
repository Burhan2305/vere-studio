"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Photo } from "@/components/ui/Photo";
import { img } from "@/content/images";
import { nav, site } from "@/content/site";
import { gsap, ScrollTrigger } from "@/lib/motion";
import { cn, pkr } from "@/lib/utils";

const menuLinks = [...nav, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }];

export function Header() {
  const { count, setOpen } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const bar = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [solid, setSolid] = useState(false);

  const home = pathname === "/";
  // On the home page the header floats over the campaign photograph.
  const overHero = home && !solid && !menu;

  // Close overlays on navigation (derived from the path, so no extra effect state).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(false);
    setSearch(false);
  }

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setSolid(self.scroll() > 40);
        if (!document.documentElement.classList.contains("motion")) return;
        const down = self.direction === 1 && self.scroll() > 240;
        gsap.to(el, { yPercent: down ? -100 : 0, duration: 0.55, ease: "power3.out", overwrite: true });
      },
    });
    return () => st.kill();
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("scroll-locked", menu || search);
    if (!menu && !search) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setSearch(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, search]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    setSearch(false);
    router.push(term ? `/shop?q=${encodeURIComponent(term)}` : "/shop");
  }

  const tone = overHero ? "text-ivory" : "text-charcoal";

  return (
    <>
      <header
        ref={bar}
        className={cn(
          "inset-x-0 top-0 z-50 transition-[background-color,color] duration-700",
          home ? "fixed" : "sticky",
          overHero ? "bg-transparent" : "bg-ivory/95 backdrop-blur-md",
          tone,
        )}
      >
        {!home && (
          <p className="eyebrow bg-charcoal px-4 py-2.5 text-center text-[0.625rem] text-ivory">
            Complimentary shipping over {pkr(site.freeShippingFrom)} · Cash on delivery (demo)
          </p>
        )}
        <div className={cn("border-b transition-colors duration-700", overHero ? "border-transparent" : solid ? "border-sand" : "border-transparent")}>
          <div className="page-wrap flex h-16 items-center justify-between gap-6 sm:h-20">
            <Link
              data-nav-item
              href="/"
              aria-label="VÉRÉ Studio, home"
              className="display text-[1.75rem] tracking-[0.22em] pl-[0.05em] sm:text-[2rem]"
            >
              VÉRÉ
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-7 min-[100rem]:flex">
              {nav.map((n) => (
                <Link
                  data-nav-item
                  key={n.href}
                  href={n.href}
                  aria-current={pathname === n.href ? "page" : undefined}
                  className="eyebrow link-draw py-2 text-[0.6875rem] aria-[current=page]:[background-size:100%_1px]"
                >
                  {n.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1 sm:gap-4">
              <button
                data-nav-item
                type="button"
                onClick={() => setSearch(true)}
                className="eyebrow min-h-11 px-2 text-[0.6875rem]"
                aria-label="Search the collection"
              >
                Search
              </button>
              <button
                data-nav-item
                type="button"
                onClick={() => setOpen(true)}
                className="eyebrow inline-flex min-h-11 items-center gap-1.5 px-2 text-[0.6875rem]"
                aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
              >
                Bag
                <span
                  className={cn(
                    "grid min-w-5 place-items-center rounded-full px-1.5 text-[0.625rem] leading-5 tabular-nums transition-colors duration-700",
                    overHero ? "bg-ivory text-charcoal" : "bg-charcoal text-ivory",
                  )}
                >
                  {count}
                </span>
              </button>
              <button
                data-nav-item
                type="button"
                onClick={() => setMenu(true)}
                aria-expanded={menu}
                aria-controls="site-menu"
                className="eyebrow -mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-[0.6875rem]"
              >
                Menu
                <span aria-hidden="true" className="grid gap-[5px]">
                  <span className="block h-px w-5 bg-current" />
                  <span className="block h-px w-3 bg-current" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen menu */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "fixed inset-0 z-[60] bg-umber text-ivory transition-[visibility,clip-path] duration-[900ms] ease-[var(--ease-out)]",
          menu ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="page-wrap flex h-16 items-center justify-between sm:h-20">
          <span className="display text-[1.75rem] tracking-[0.22em] sm:text-[2rem]">VÉRÉ</span>
          <button type="button" className="eyebrow -mr-2 min-h-11 px-2" onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
            Close ✕
          </button>
        </div>
        <div className="page-wrap grid h-[calc(100%-5rem)] items-center gap-10 pb-10 lg:grid-cols-12">
          <nav aria-label="Menu" className="lg:col-span-7">
            <ul>
              {menuLinks.map((n, i) => (
                <li key={n.href} className="overflow-hidden">
                  <Link
                    href={n.href}
                    tabIndex={menu ? 0 : -1}
                    style={{ transitionDelay: menu ? `${250 + i * 70}ms` : "0ms" }}
                    className={cn(
                      "group flex items-baseline gap-4 py-1.5 transition-transform duration-[900ms] ease-[var(--ease-out)] sm:py-2",
                      menu ? "translate-y-0" : "translate-y-full",
                    )}
                  >
                    <span className="eyebrow w-6 text-ivory/40">0{i + 1}</span>
                    <span className="display text-[clamp(2.1rem,1rem+4.6vw,4.75rem)] italic transition-[padding] duration-500 ease-[var(--ease-out)] group-hover:pl-4">
                      {n.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative aspect-[4/5] max-h-[70vh] overflow-hidden">
              {menu && <Photo id={img.campaignHall.id} alt="" sizes="35vw" focus="50% 30%" />}
              <div className="absolute inset-0 bg-umber/20" />
            </div>
            <p className="eyebrow mt-4 text-ivory/50">Autumn–Winter 2026</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className={cn(
          "fixed inset-0 z-[60] bg-ivory transition-[opacity,visibility] duration-500",
          search ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="page-wrap pt-6">
          <div className="flex justify-end">
            <button type="button" className="eyebrow min-h-11 px-2" onClick={() => setSearch(false)} tabIndex={search ? 0 : -1}>
              Close ✕
            </button>
          </div>
          <form onSubmit={submit} className="mx-auto mt-[12vh] max-w-3xl" role="search">
            <label htmlFor="site-search" className="eyebrow text-taupe">
              Search the collection
            </label>
            <input
              id="site-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              tabIndex={search ? 0 : -1}
              autoFocus={search}
              placeholder="Blazer, kurta, linen…"
              className="display mt-4 w-full border-0 border-b border-charcoal bg-transparent pb-4 text-[clamp(1.75rem,1rem+3vw,3.5rem)] italic outline-none placeholder:text-sand"
            />
            <p className="mt-4 text-[0.875rem] text-taupe">Press Enter to search.</p>
          </form>
        </div>
      </div>
    </>
  );
}
