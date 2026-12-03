import "server-only";

import { formatMoney } from "@/lib/money";
import { markTextColor, storeInitials } from "@/lib/stores/logo";

/**
 * SAMPLE DATA — NOT REAL ORDERS.
 *
 * The hero's order feed. Orders are tenant data: the Data API is closed and
 * nothing public may list them (one store's sales are none of another's
 * business — or a visitor's). So the feed is a fixed list, labelled as a
 * sample on the page, of real products at their real catalogue prices from
 * the seeded demo stores. Names, colours and currencies come from the live
 * store rows, and an entry whose store is no longer listed drops out.
 */
// Ordered so the three rows on show never hold the same store twice, as the
// feed rotates and wraps round.
const SAMPLE_ORDERS = [
  { id: "sample-1", storeSlug: "nordhavn-supply", item: "Waxed Canvas Rucksack", totalCents: 15900 },
  { id: "sample-2", storeSlug: "rosewater-ceramics", item: "Pour-Over Coffee Set", totalCents: 8900 },
  { id: "sample-3", storeSlug: "halden-coffee", item: "Kenya Nyeri AA", totalCents: 2500 },
  { id: "sample-4", storeSlug: "nordhavn-supply", item: "Wool Watch Cap", totalCents: 3400 },
  { id: "sample-5", storeSlug: "marlowe-paper", item: "Brass Fountain Pen", totalCents: 8900 },
  { id: "sample-6", storeSlug: "wildmoor-apothecary", item: "Lavender Body Balm", totalCents: 1600 },
];

export type FeedRow = {
  id: string;
  item: string;
  storeName: string;
  initials: string;
  /** The store's accent, and the text colour that reads on it. */
  tint: string;
  tintText: string;
  amount: string;
};

export function sampleFeed(
  stores: { slug: string; name: string; accentColor: string | null; currency: string }[],
): FeedRow[] {
  const bySlug = new Map(stores.map((store) => [store.slug, store]));

  return SAMPLE_ORDERS.flatMap((order) => {
    const store = bySlug.get(order.storeSlug);
    if (!store) return [];
    // No accent: the platform blue, as everywhere else a store has none
    // (`markTextColor` puts white on anything that is not a hex colour).
    const tint = store.accentColor ?? "var(--primary)";
    return [
      {
        id: order.id,
        item: order.item,
        storeName: store.name,
        initials: storeInitials(store.name),
        tint,
        tintText: markTextColor(tint),
        amount: formatMoney(order.totalCents, store.currency),
      },
    ];
  });
}
