"use client";

import { imgSrc } from "@/content/images";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** CSS object-position, e.g. "50% 20%" */
  focus?: string;
};

const widths = [480, 800, 1200, 1800, 2400];

/**
 * Unsplash's CDN already resizes and compresses, so a plain responsive <img> is the right tool.
 * If the CDN hiccups, the image is retried once.
 */
export function Photo({ id, alt, sizes = "(min-width: 64rem) 33vw, 50vw", priority, className, focus }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc(id, 1200)}
      srcSet={widths.map((w) => `${imgSrc(id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      draggable={false}
      onError={(e) => {
        const el = e.currentTarget;
        if (el.dataset.retried) return;
        el.dataset.retried = "1";
        el.removeAttribute("srcset");
        el.src = `${imgSrc(id, 1200)}&retry=1`;
      }}
      style={focus ? { objectPosition: focus } : undefined}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
