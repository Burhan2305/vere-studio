"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, hasFinePointer, isDesktop, ScrollTrigger, SplitText, useMotion } from "@/lib/motion";

/**
 * One motion layer for every page. Server-rendered markup opts in with data attributes:
 *  data-reveal  fade and rise as it enters
 *  data-split   headline lines rise out of a mask
 *  data-mask    image unveils with a clip-path wipe
 *  data-parallax inner image drifts against scroll (desktop)
 * Everything is visible by default and only hidden when the motion layer is on.
 */
export function PageMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const visited = useRef(false);

  // New route: start at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useMotion(
    root,
    () => {
      // Wait for the intro curtain on first visit, or the route wipe on later navigations.
      const intro = document.documentElement.classList.contains("intro");
      const delay = intro ? Number(document.documentElement.dataset.introDelay || 0) : visited.current ? 0.25 : 0;
      visited.current = true;

      // Reveal on scroll
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(items, { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(items, {
        start: "top 96%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.07, delay: delay * 0.6, ease: "power3.out" }),
      });

      // Headline lines
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        gsap.set(el, { autoAlpha: 1 });
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 0.95,
              stagger: 0.08,
              delay: el.closest("[data-hero]") ? delay : 0,
              scrollTrigger: { trigger: el, start: "top 95%", once: true },
            }),
        });
      });

      // Image wipes
      gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
        const inner = el.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
          delay: el.closest("[data-hero]") ? delay : 0,
        });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.0, ease: "power4.inOut" });
        if (inner) tl.fromTo(inner, { scale: 1.2 }, { scale: 1, duration: 1.3, ease: "power3.out" }, 0);
      });

      if (isDesktop()) {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -7 },
            { yPercent: 7, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      }

      if (hasFinePointer()) {
        // Magnetic feel on primary calls to action
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
          const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            x((e.clientX - (r.left + r.width / 2)) * 0.25);
            y((e.clientY - (r.top + r.height / 2)) * 0.35);
          };
          const leave = () => {
            x(0);
            y(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
        });
      }

      // Triggers created above only evaluate on the next scroll tick; nudge them so content that
      // is already on screen (the hero) plays immediately instead of waiting for a scroll.
      const raf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        ScrollTrigger.update();
      });
      const late = window.setTimeout(() => ScrollTrigger.update(), 400);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(late);
      };
    },
    [pathname],
  );

  return (
    <div ref={root} key={pathname}>
      {children}
    </div>
  );
}
