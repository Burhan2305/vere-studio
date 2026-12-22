import { cn } from "@/lib/utils";

export function SectionHead({
  eyebrow,
  title,
  aside,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div>
        <p data-reveal className="eyebrow text-bronze">
          {eyebrow}
        </p>
        <h2 data-split className="display mt-4 text-[clamp(2.25rem,1.2rem+3.8vw,4.5rem)]">
          {title}
        </h2>
      </div>
      {aside && (
        <div data-reveal className="shrink-0">
          {aside}
        </div>
      )}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header data-hero className="page-wrap pt-14 pb-12 lg:pt-24 lg:pb-16">
      <p data-reveal className="eyebrow text-bronze">
        {eyebrow}
      </p>
      <h1 data-split className="display mt-5 max-w-[16ch] text-[clamp(2.75rem,1.4rem+6vw,6.5rem)]">
        {title}
      </h1>
      {children && (
        <div data-reveal className="mt-6 max-w-[52ch] text-[1.0625rem] text-ink/80">
          {children}
        </div>
      )}
    </header>
  );
}
