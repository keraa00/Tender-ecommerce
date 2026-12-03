import { calculatePlatformFee, DEFAULT_COMMISSION_BPS } from "@/lib/money";

/**
 * The landing page's numbers, all from the one commission constant checkout
 * opens stores with — the copy never says 5% on its own.
 */

const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 2,
});

/** "5%" */
export const COMMISSION_PERCENT = percent.format(DEFAULT_COMMISSION_BPS / 10_000);

/** "95%" */
export const KEEP_PERCENT = percent.format(1 - DEFAULT_COMMISSION_BPS / 10_000);

/** How an order total splits, exactly as checkout rounds it. */
export function splitOrder(totalCents: number) {
  const feeCents = calculatePlatformFee(totalCents, DEFAULT_COMMISSION_BPS);
  return { feeCents, keepCents: totalCents - feeCents };
}
