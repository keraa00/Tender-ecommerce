import { cn } from "@/lib/cn";

/** A green dot with a ring pulsing out of it: "this is live". Decorative. */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative inline-flex h-2 w-2 shrink-0", className)}>
      <span className="absolute inset-0 animate-ping rounded-full bg-home-green opacity-60" />
      <span className="relative inline-flex h-full w-full rounded-full bg-home-green" />
    </span>
  );
}
