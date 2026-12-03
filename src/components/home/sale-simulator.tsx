"use client";

import { useEffect, useId, useState } from "react";

import { COMMISSION_PERCENT, KEEP_PERCENT, splitOrder } from "@/components/home/commission";
import { LiveDot } from "@/components/home/live-dot";
import type { FeedRow } from "@/components/home/sample-orders";
import { usePrefersReducedMotion, useInView } from "@/components/home/use-in-view";
import { formatMoney } from "@/lib/money";

const MIN_DOLLARS = 10;
const MAX_DOLLARS = 500;
const STEP_DOLLARS = 5;
const START_DOLLARS = 100;

/** The feed's rows, newest first: how long ago each position "arrived". */
const AGES = ["just now", "3 min ago", "6 min ago"];
const ROTATE_MS = 2800;

const usd = (cents: number) => formatMoney(cents, "USD");

/**
 * The hero's "Simulate a sale" card: drag an order total and watch it split
 * between the seller and Tender, rounded exactly as checkout rounds it. Below
 * it, a sample feed of test orders that ticks over every few seconds — held
 * still for reduced motion, and while the card is off screen.
 */
export function SaleSimulator({ feed }: { feed: FeedRow[] }) {
  const sliderId = useId();
  const [dollars, setDollars] = useState(START_DOLLARS);
  const totalCents = dollars * 100;
  const { keepCents, feeCents } = splitOrder(totalCents);

  const reducedMotion = usePrefersReducedMotion();
  const [feedRef, feedInView] = useInView<HTMLDivElement>();
  const [tick, setTick] = useState(0);
  const rotating = !reducedMotion && feedInView && feed.length > AGES.length;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => setTick((value) => value + 1), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [rotating]);

  // Each tick a new order arrives on top and the rest move down one.
  const rows = AGES.slice(0, feed.length).map((age, position) => ({
    ...feed[(tick - position + feed.length * AGES.length) % feed.length],
    age,
  }));

  return (
    <div className="rounded-[20px] border border-border bg-surface p-5 shadow-home-card sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[15px] font-semibold">Simulate a sale</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-home-tint-success px-2.5 py-1 text-xs font-medium text-success">
          <LiveDot className="h-[7px] w-[7px]" />
          Live demo
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={sliderId} className="text-sm text-muted">
            Order total
          </label>
          <output htmlFor={sliderId} className="font-mono text-base font-medium tabular">
            {usd(totalCents)}
          </output>
        </div>
        <input
          id={sliderId}
          type="range"
          min={MIN_DOLLARS}
          max={MAX_DOLLARS}
          step={STEP_DOLLARS}
          value={dollars}
          onChange={(event) => setDollars(Number(event.target.value))}
          aria-valuetext={usd(totalCents)}
          className="mt-1 block h-11 w-full cursor-pointer accent-primary"
        />
      </div>

      <div aria-hidden className="mt-2 flex h-3.5 gap-0.5 overflow-hidden rounded-full">
        <span className="rounded-s-full bg-primary" style={{ width: KEEP_PERCENT }} />
        <span className="flex-1 rounded-e-full bg-home-amber" />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-home-tint-primary p-3.5">
          <dt className="text-[13px] text-muted">You keep</dt>
          <dd className="mt-1.5 font-mono text-2xl leading-none font-semibold tracking-tight whitespace-nowrap text-primary-text tabular sm:text-[28px]">
            {usd(keepCents)}
          </dd>
        </div>
        <div className="rounded-xl bg-home-tint-amber p-3.5">
          <dt className="text-[13px] text-muted">Tender&apos;s {COMMISSION_PERCENT}</dt>
          <dd className="mt-1.5 font-mono text-2xl leading-none font-semibold tracking-tight whitespace-nowrap text-home-amber-text tabular sm:text-[28px]">
            {usd(feeCents)}
          </dd>
        </div>
      </dl>
      {/* The tiles above are for sighted users; this says it once, politely. */}
      <p aria-live="polite" className="sr-only">
        On {usd(totalCents)} you keep {usd(keepCents)} and Tender takes {usd(feeCents)}.
      </p>

      {rows.length > 0 && (
        <div ref={feedRef} className="mt-5 border-t border-border pt-4">
          <p className="text-[13px] text-muted">Sample test orders across demo stores</p>
          <ul className="mt-2">
            {rows.map((row, position) => (
              <li
                key={row.id}
                className={
                  position === 0 && tick > 0
                    ? "flex animate-home-rise items-center gap-3 py-2"
                    : "flex items-center gap-3 py-2"
                }
              >
                <span
                  aria-hidden
                  className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[10px] text-xs font-semibold"
                  style={{ backgroundColor: row.tint, color: row.tintText }}
                >
                  {row.initials}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{row.item}</span>
                  <span className="block text-xs text-muted">
                    {row.storeName} · {row.age}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-sm font-medium tabular">{row.amount}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
