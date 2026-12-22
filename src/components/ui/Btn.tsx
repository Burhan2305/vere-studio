import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "dark" | "light" | "outline";

const base =
  "group relative inline-flex min-h-12 items-center justify-center overflow-hidden px-8 text-[0.75rem] font-medium tracking-[0.2em] uppercase transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, { box: string; fill: string }> = {
  dark: { box: "bg-charcoal text-ivory hover:text-charcoal", fill: "bg-ivory" },
  light: { box: "bg-ivory text-charcoal hover:text-ivory", fill: "bg-charcoal" },
  outline: { box: "border border-charcoal text-charcoal hover:text-ivory", fill: "bg-charcoal" },
};

type Common = { variant?: Variant; className?: string; children: React.ReactNode };

function Inner({ variant = "dark", children }: Pick<Common, "variant" | "children">) {
  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 translate-y-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-y-0 group-focus-visible:translate-y-0",
          variants[variant].fill,
        )}
      />
      <span className="relative z-10">{children}</span>
    </>
  );
}

export function BtnLink({ href, variant = "dark", className, children }: Common & { href: string }) {
  return (
    <Link href={href} className={cn(base, variants[variant].box, className)}>
      <Inner variant={variant}>{children}</Inner>
    </Link>
  );
}

export function Btn({
  variant = "dark",
  className,
  children,
  ...rest
}: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} className={cn(base, variants[variant].box, className)}>
      <Inner variant={variant}>{children}</Inner>
    </button>
  );
}
