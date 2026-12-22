"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { BtnLink } from "@/components/ui/Btn";
import { Photo } from "@/components/ui/Photo";
import { gsap, motionAllowed } from "@/lib/motion";
import { cn } from "@/lib/utils";

const AUTOPLAY = 4; // seconds per slide

type Slide = {
  id: string;
  alt: string;
  /** object-position: keeps the subject in frame on tall phone screens */
  focus: string;
  eyebrow: string;
  lines: [string, string];
  cta: { label: string; href: string };
  cta2?: { label: string; href: string };
};

const slides: Slide[] = [
  {
    id: "1747847471528-7b95ea7a4c39",
    alt: "Bride in a peacock-teal bridal outfit with gold jewellery",
    focus: "50% 14%",
    eyebrow: "Autumn–Winter 2026 · Karachi",
    lines: ["Dressed in", "heritage."],
    cta: { label: "Shop eastern wear", href: "/eastern-wear" },
    cta2: { label: "The bridal edit", href: "/bridal" },
  },
  {
    id: "1721324807083-e9ddaa99310e",
    alt: "Bride in a red and gold bridal outfit with a veil",
    focus: "50% 26%",
    eyebrow: "The bridal edit",
    lines: ["Made for", "the bride."],
    cta: { label: "Explore bridal", href: "/bridal" },
  },
  {
    id: "1733470324488-d0e10d014d80",
    alt: "Woman in a buttercup festive suit before a floral arch",
    focus: "50% 18%",
    eyebrow: "The eastern edit",
    lines: ["Colour,", "embroidered."],
    cta: { label: "Shop eastern wear", href: "/eastern-wear" },
  },
  {
    id: "1733470381571-c3d082e68457",
    alt: "Woman in a crimson embroidered three-piece suit before a floral arch",
    focus: "50% 12%",
    eyebrow: "Eastern formals",
    lines: ["Deep in", "crimson."],
    cta: { label: "Shop eastern wear", href: "/eastern-wear" },
  },
  {
    id: "1705920824583-0e783235394d",
    alt: "Woman in a plum chiffon suit with a flowing dupatta",
    focus: "50% 20%",
    eyebrow: "The house of VÉRÉ",
    lines: ["Evenings in", "plum chiffon."],
    cta: { label: "Shop eastern wear", href: "/eastern-wear" },
  },
];

const arrowBtn =
  "grid size-12 place-items-center rounded-full border border-ivory/60 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-charcoal focus-visible:bg-ivory focus-visible:text-charcoal";

/**
 * Hero banner carousel: five full-bleed photographs that slide automatically (with a
 * progress line per slide), arrows, swipe and keyboard control. Autoplay pauses only for a
 * hidden tab or the Pause button, and is off when motion is off.
 */
export function HeroCampaign() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const cur = useRef(0);
  const busy = useRef(false);
  const timer = useRef<gsap.core.Tween | null>(null);
  const hold = useRef(false);
  const stopped = useRef(false);
  const goRef = useRef<(n: number, dir?: 1 | -1) => void>(() => {});

  const items = () => Array.from(root.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? []);

  /** Starts the progress line for the current slide; when it fills, advance. */
  const arm = useCallback(() => {
    timer.current?.kill();
    const el = root.current;
    if (!el || !motionAllowed()) return;
    const bars = Array.from(el.querySelectorAll<HTMLElement>("[data-bar]"));
    bars.forEach((b, i) => gsap.set(b, { scaleX: i < cur.current ? 1 : 0 }));
    timer.current = gsap.fromTo(
      bars[cur.current],
      { scaleX: 0 },
      { scaleX: 1, duration: AUTOPLAY, ease: "none", onComplete: () => goRef.current(cur.current + 1, 1) },
    );
    if (hold.current || stopped.current) timer.current.pause();
  }, []);

  const goTo = useCallback(
    (n: number, dir: 1 | -1 = 1) => {
      const el = root.current;
      if (!el || busy.current) return;
      const next = (n + slides.length) % slides.length;
      if (next === cur.current) return;
      const from = cur.current;
      cur.current = next;
      setIdx(next);
      if (!motionAllowed()) return; // CSS crossfade handles it

      const all = items();
      const a = all[from];
      const b = all[next];
      const lines = (s: HTMLElement) => s.querySelectorAll("[data-ln]");
      const ctas = (s: HTMLElement) => s.querySelectorAll("[data-cta]");
      const kb = b.querySelector("[data-kb]");

      busy.current = true;
      timer.current?.kill();
      gsap.set(b, { autoAlpha: 1, zIndex: 2, clipPath: dir === 1 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" });
      gsap.set(a, { zIndex: 1 });
      gsap.set(lines(b), { yPercent: 115 });
      gsap.set(ctas(b), { autoAlpha: 0, y: 14 });
      gsap.set(kb, { scale: 1.22 });
      el.querySelectorAll<HTMLElement>("[data-bar]").forEach((bar, i) => gsap.set(bar, { scaleX: i < next ? 1 : 0 }));

      gsap
        .timeline({
          onComplete: () => {
            gsap.set(a, { autoAlpha: 0, clipPath: "inset(0% 0% 0% 0%)" });
            gsap.set(b, { zIndex: 1 });
            busy.current = false;
            arm();
          },
        })
        .to(lines(a), { yPercent: -115, duration: 0.45, stagger: 0.04, ease: "power3.in" }, 0)
        .to(ctas(a), { autoAlpha: 0, duration: 0.3 }, 0)
        .to(b, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power4.inOut" }, 0.1)
        .to(kb, { scale: 1.05, duration: 1.6, ease: "expo.out" }, 0.1)
        .to(lines(b), { yPercent: 0, duration: 1, stagger: 0.08, ease: "expo.out" }, 0.65)
        .to(ctas(b), { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.9);
    },
    [arm],
  );

  useEffect(() => {
    goRef.current = goTo;
  }, [goTo]);

  // First entrance: wait (briefly) for the first photograph, then open it up.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!motionAllowed()) {
      el.dataset.ready = "true";
      return;
    }
    const html = document.documentElement;
    const d = html.classList.contains("intro") ? Number(html.dataset.introDelay || 1) : 0;
    const all = items();
    const navItems = Array.from(document.querySelectorAll("[data-nav-item]"));
    const first = all[0];
    let dead = false;

    // Drop the CSS pre-hide first so GSAP doesn't read its transform as a pixel offset.
    el.dataset.ready = "true";
    all.slice(1).forEach((s) => gsap.set(s, { autoAlpha: 0 }));
    gsap.set(first.querySelectorAll("[data-ln]"), { yPercent: 115 });
    gsap.set(first.querySelectorAll("[data-cta]"), { autoAlpha: 0, y: 14 });
    gsap.set("[data-ui]", { autoAlpha: 0 });
    gsap.set(navItems, { autoAlpha: 0, y: -12 });
    gsap.set(first, { clipPath: "inset(100% 0% 0% 0%)" }); // inline styles now own the start state

    const img = first.querySelector("img");
    const ready = Promise.race([
      img && !img.complete ? img.decode().catch(() => undefined) : Promise.resolve(),
      new Promise((r) => setTimeout(r, 1800)),
    ]);
    ready.then(() => {
      if (dead) return;
      gsap
        .timeline({ delay: d })
        .add(arm, 1.4)
        .to(first, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut" }, 0)
        .fromTo(first.querySelector("[data-kb]"), { scale: 1.3 }, { scale: 1.05, duration: 1.9, ease: "expo.out" }, 0)
        .to(navItems, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" }, 0.5)
        .to(first.querySelectorAll("[data-ln]"), { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "expo.out" }, 0.6)
        .to(first.querySelectorAll("[data-cta]"), { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.95)
        .to("[data-ui]", { autoAlpha: 1, duration: 0.8 }, 1.1);
    });

    const onVis = () => {
      if (document.hidden) timer.current?.pause();
      else if (!hold.current && !stopped.current) timer.current?.resume();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      dead = true;
      document.removeEventListener("visibilitychange", onVis);
      timer.current?.kill();
      gsap.killTweensOf([...all, ...all.flatMap((s) => Array.from(s.querySelectorAll("*")))]);
    };
  }, [arm]);

  // Keyboard and swipe
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let x0: number | null = null;
    const down = (e: PointerEvent) => {
      x0 = (e.target as HTMLElement).closest("a,button") ? null : e.clientX;
    };
    const up = (e: PointerEvent) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 60) goRef.current(cur.current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goRef.current(cur.current + 1, 1);
      if (e.key === "ArrowLeft") goRef.current(cur.current - 1, -1);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("keydown", key);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("keydown", key);
    };
  }, []);

  // Autoplay only stops for the Pause button (or a hidden tab); hovering or clicking arrows never stalls it.
  function toggle() {
    stopped.current = !stopped.current;
    setPaused(stopped.current);
    if (stopped.current) timer.current?.pause();
    else timer.current?.resume();
  }

  const n = String(idx + 1).padStart(2, "0");

  return (
    <section
      ref={root}
      data-hero
      data-hero-root
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="relative isolate h-svh min-h-[40rem] overflow-hidden bg-umber text-ivory"
    >
      <h1 className="sr-only">VÉRÉ Studio: eastern formals and bridal couture</h1>

      {slides.map((s, i) => (
        <div
          key={s.id}
          data-slide
          data-active={i === idx}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${slides.length}`}
          aria-hidden={i !== idx}
          className="absolute inset-0 z-[1]"
        >
          <div className="absolute inset-0 overflow-hidden bg-umber">
            <div data-kb className="h-full w-full">
              <Photo id={s.id} alt={s.alt} priority={i === 0} sizes="100vw" focus={s.focus} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#140d08]/85 via-[#140d08]/15 to-[#140d08]/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#140d08]/55 via-transparent to-transparent" />
          </div>

          <div className="page-wrap relative flex h-full flex-col justify-end pb-28 sm:pb-32">
            <p className="eyebrow mb-5 flex items-center gap-4 text-[0.625rem] text-ivory/90 sm:text-[0.6875rem]">
              <span>{s.eyebrow}</span>
            </p>
            <h2 className="display text-[clamp(3rem,0.4rem+8.6vw,9.5rem)] leading-[0.92]" aria-label={s.lines.join(" ")}>
              <span className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
                <span data-ln className="block">
                  {s.lines[0]}
                </span>
              </span>
              <span className="-mt-[0.06em] block overflow-hidden pr-[0.1em] pb-[0.14em]" aria-hidden="true">
                <span data-ln className="block italic">
                  {s.lines[1]}
                </span>
              </span>
            </h2>
            <div className="mt-7 flex flex-col gap-3 xs:flex-row">
              <span data-cta className="inline-flex">
                <BtnLink href={s.cta.href} variant="light" className="w-full xs:w-auto" >
                  {s.cta.label}
                </BtnLink>
              </span>
              {s.cta2 && (
                <span data-cta className="inline-flex">
                  <BtnLink
                    href={s.cta2.href}
                    variant="outline"
                    className="w-full border-ivory text-ivory hover:text-charcoal xs:w-auto [&>span:first-child]:bg-ivory"
                  >
                    {s.cta2.label}
                  </BtnLink>
                </span>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <div data-ui className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="page-wrap pointer-events-auto flex items-center justify-between gap-6 pb-7 sm:pb-9">
          <div className="flex flex-1 items-center gap-2 sm:max-w-md" aria-hidden="true">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                onClick={() => goTo(i, i > idx ? 1 : -1)}
                className="group relative h-6 flex-1"
                aria-label={`Go to slide ${i + 1}`}
              >
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ivory/35 transition-[height] duration-300 group-hover:h-[3px]" />
                <span
                  data-bar
                  data-bar-state={i <= idx ? "on" : "off"}
                  className="absolute inset-x-0 top-1/2 h-px origin-left -translate-y-1/2 bg-ivory transition-[height] duration-300 group-hover:h-[3px]"
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <p className="eyebrow hidden tabular-nums sm:block" aria-live="off">
              {n} <span className="text-ivory/50">/ 0{slides.length}</span>
            </p>
            <button
              type="button"
              onClick={toggle}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className={cn(arrowBtn, "eyebrow hidden text-[0.5625rem] sm:grid")}
            >
              {paused ? "Play" : "Pause"}
            </button>
            <button type="button" onClick={() => goTo(idx - 1, -1)} className={arrowBtn} aria-label="Previous slide">
              ←
            </button>
            <button type="button" onClick={() => goTo(idx + 1, 1)} className={arrowBtn} aria-label="Next slide">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
