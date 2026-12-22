"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { type RefObject, useLayoutEffect } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: "expo.out", duration: 1 });}

export { gsap, ScrollTrigger, SplitText };

/** True when the boot script in the root layout enabled the motion layer (`html.motion`). */
export function motionAllowed() {
  return typeof document !== "undefined" && document.documentElement.classList.contains("motion");
}

export function isDesktop() {
  return typeof window !== "undefined" && window.matchMedia("(min-width: 64rem)").matches;
}

export function hasFinePointer() {
  return typeof document !== "undefined" && document.documentElement.classList.contains("fine-pointer");
}

/**
 * Runs GSAP setup scoped to a container and reverts everything on unmount.
 * Only runs when motion is allowed; otherwise the static layout stands.
 */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: gsap.Context) => void | (() => void),
  deps: unknown[] = [],
) {
  useLayoutEffect(() => {
    const el = scope.current;
    if (!el) return;
    if (!motionAllowed()) {
      el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => (n.style.visibility = "visible"));
      return;
    }
    const ctx = gsap.context(setup, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
