import Link from "next/link";

import { homeButton } from "@/components/home/button";
import { COMMISSION_PERCENT, KEEP_PERCENT } from "@/components/home/commission";
import { ArrowRightIcon, CheckIcon } from "@/components/home/icons";
import { LiveDot } from "@/components/home/live-dot";
import { SaleSimulator } from "@/components/home/sale-simulator";
import type { FeedRow } from "@/components/home/sample-orders";

/*
 * The hero plays its entrance with CSS on load — it is on screen from the
 * first paint, so there is nothing to wait for and nothing hidden without
 * JavaScript. Each line rises 60ms after the one before.
 */
const rise = (step: number) => ({ animationDelay: `${step * 60}ms` });

export function Hero({ signedIn, feed }: { signedIn: boolean; feed: FeedRow[] }) {
  return (
    <section className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44rem] bg-linear-to-b from-home-sky via-home-mist to-background"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,var(--home-glow),transparent_70%)] opacity-35 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-40 -z-10 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,var(--home-glow),transparent_70%)] opacity-20 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-14 px-6 pt-12 pb-14 sm:pt-[72px] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="min-w-0">
          <p
            className="inline-flex animate-home-rise items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-[13px] text-muted shadow-sm"
            style={rise(0)}
          >
            <LiveDot />
            Your own storefront, your own Stripe account
          </p>

          <h1
            className="mt-5 animate-home-rise text-[40px] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[56px] lg:text-[64px]"
            style={rise(1)}
          >
            <span className="block">Open a store.</span>
            <span className="block">Take real payments.</span>
            <span className="block text-primary-text">Keep {KEEP_PERCENT}.</span>
          </h1>

          <p
            className="mt-5 max-w-[520px] animate-home-rise text-[19px] leading-[1.55] text-pretty text-muted"
            style={rise(2)}
          >
            Every seller gets an isolated storefront and catalogue. Buyers pay you
            directly through Stripe — Tender only takes {COMMISSION_PERCENT} at the
            moment of the charge.
          </p>

          <div
            className="mt-8 flex animate-home-rise flex-col gap-3 sm:flex-row"
            style={rise(3)}
          >
            <Link
              href={signedIn ? "/dashboard" : "/signup"}
              className={homeButton("primary", "lg", "w-full sm:w-auto")}
            >
              {signedIn ? "Go to dashboard" : "Start selling"}
              <ArrowRightIcon className="h-[18px] w-[18px]" strokeWidth={2} />
            </Link>
            <Link href="/stores" className={homeButton("outline", "lg", "w-full sm:w-auto")}>
              Browse demo stores
            </Link>
          </div>

          <ul
            className="mt-7 flex animate-home-rise flex-wrap gap-x-[22px] gap-y-2 text-sm text-muted"
            style={rise(4)}
          >
            {[
              "No monthly fee",
              "Payouts by Stripe Connect",
              <>
                Live at <span className="font-mono text-[13px]">/s/your-slug</span> instantly
              </>,
            ].map((item, index) => (
              <li key={index} className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 shrink-0 text-home-green" strokeWidth={2.25} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 animate-home-rise" style={rise(3)}>
          <SaleSimulator feed={feed} />
        </div>
      </div>
    </section>
  );
}
