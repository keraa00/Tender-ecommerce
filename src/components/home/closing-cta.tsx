import Link from "next/link";

import { homeButton } from "@/components/home/button";
import { COMMISSION_PERCENT } from "@/components/home/commission";
import { Reveal } from "@/components/home/reveal";

/** The last word before the footer, on an ink panel in either scheme. */
export function ClosingCta({ signedIn }: { signedIn: boolean }) {
  return (
    <section aria-labelledby="closing-cta-title" className="bg-home-band px-6 pb-24">
      <Reveal className="relative isolate mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[28px] bg-home-ink px-6 py-12 sm:px-12 sm:py-16 home-dark:border home-dark:border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-24 -z-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,var(--primary),transparent_70%)] opacity-45 blur-2xl"
        />
        <div className="max-w-xl">
          <h2
            id="closing-cta-title"
            className="text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-white sm:text-[40px]"
          >
            Your store could be live today.
          </h2>
          <p className="mt-3 text-[17px] text-home-ink-muted">
            No monthly fee. {COMMISSION_PERCENT} only when you make a sale.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href={signedIn ? "/dashboard" : "/signup"}
            className={homeButton("primary", "lg", "focus-visible:outline-white")}
          >
            {signedIn ? "Go to dashboard" : "Start selling"}
          </Link>
          <Link href="/stores" className={homeButton("inverse", "lg")}>
            Browse demo stores
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
