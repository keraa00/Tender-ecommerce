import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost" | "inverse";
type Size = "sm" | "lg";

/*
 * The landing page's buttons. Bigger and rounder than the dashboard's
 * `buttonClasses`, and they lift: 1px up, with a blue shadow on the primary.
 * The `sm` size draws 40px tall but extends its hit area to 44px with an
 * invisible `before:` box.
 */

const base =
  "relative inline-flex cursor-pointer items-center justify-center gap-2 font-medium whitespace-nowrap " +
  "transition-[translate,box-shadow,background-color,border-color,color] duration-200 ease-out " +
  "hover:-translate-y-px active:translate-y-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-[color-mix(in_oklab,var(--primary),black_8%)] hover:shadow-home-button",
  outline:
    "border border-border-strong bg-surface text-foreground hover:border-muted-soft hover:bg-surface-hover",
  ghost: "text-home-nav hover:bg-surface-hover hover:text-foreground",
  /* On the ink panel: no fill, a slate line, white text. */
  inverse:
    "border border-home-ink-line text-white hover:border-home-ink-muted hover:bg-white/5 focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 rounded-[10px] px-3.5 py-2.5 text-sm sm:px-[18px] before:absolute before:-inset-0.5",
  lg: "min-h-[54px] rounded-xl px-6 py-[15px] text-base",
};

export function homeButton(variant: Variant, size: Size, className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}
