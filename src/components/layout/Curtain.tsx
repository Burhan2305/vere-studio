"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { gsap, motionAllowed } from "@/lib/motion";

/**
 * Two jobs, both only with motion on:
 *  1. First visit of a session: the wordmark rises, then the curtain lifts.
 *  2. Route changes: a charcoal panel covers the page and wipes upward, so pages feel
 *     like turning a page in a lookbook.
 */
export function Curtain() {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const first = useRef(true);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || !motionAllowed()) return;
    const isFirst = first.current;
    first.current = false;

    const ctx = gsap.context(() => {
      if (isFirst) {
        if (!document.documentElement.classList.contains("intro")) {
          gsap.set(el, { autoAlpha: 0 });
          return;
        }
        const done = () => {
          document.documentElement.classList.remove("intro");
          try {
            sessionStorage.setItem("vere-intro", "1");
          } catch {}
          gsap.set(el, { autoAlpha: 0 });
        };
        gsap
          .timeline({ onComplete: done })
          .from("[data-letter]", { yPercent: 120, duration: 0.6, stagger: 0.05, ease: "expo.out" })
          .from("[data-rule]", { scaleX: 0, duration: 0.5, ease: "power3.inOut" }, 0.2)
          .from("[data-tag]", { autoAlpha: 0, y: 8, duration: 0.5 }, 0.3)
          .to("[data-letter], [data-rule], [data-tag]", { autoAlpha: 0, duration: 0.25, delay: 0.1 })
          .to(el, { yPercent: -100, duration: 0.75, ease: "power4.inOut" }, "-=0.15");
      } else {
        // Cover instantly (before paint), then wipe away to reveal the new page.
        gsap.set(el, { autoAlpha: 1, yPercent: 0 });
        gsap.set("[data-letter], [data-tag]", { autoAlpha: 1, yPercent: 0 });
        gsap.set("[data-rule]", { autoAlpha: 1, scaleX: 1 });
        gsap
          .timeline({ onComplete: () => gsap.set(el, { autoAlpha: 0 }) })
          .from("[data-letter]", { yPercent: 100, duration: 0.3, stagger: 0.03, ease: "power3.out" })
          .to("[data-letter], [data-rule], [data-tag]", { autoAlpha: 0, duration: 0.15 }, ">0.02")
          .to(el, { yPercent: -100, duration: 0.55, ease: "power4.inOut" }, "<");
      }
    }, el);
    return () => ctx.revert();
  }, [pathname]);

  return (
    <div ref={root} className="curtain" aria-hidden="true">
      <div className="text-center">
        <div className="display flex justify-center overflow-hidden pl-[0.18em] text-[clamp(3rem,1rem+10vw,7rem)] leading-[1.25] tracking-[0.18em]">
          {"VÉRÉ".split("").map((c, i) => (
            <span key={i} data-letter className="inline-block">
              {c}
            </span>
          ))}
        </div>
        <div data-rule className="mx-auto my-4 h-px w-24 origin-center bg-ivory/60" />
        <p data-tag className="eyebrow text-ivory/70">
          Studio · Karachi
        </p>
      </div>
    </div>
  );
}
