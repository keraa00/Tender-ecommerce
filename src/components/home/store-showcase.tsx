import Link from "next/link";

import { homeButton } from "@/components/home/button";
import { Reveal } from "@/components/home/reveal";
import { StoreFilter, type ShowcaseStore } from "@/components/home/store-filter";
import { StoreGrid } from "@/components/store-grid";
import type { listPublicStores } from "@/lib/stores/queries";

type PublicStore = Awaited<ReturnType<typeof listPublicStores>>[number];

/**
 * Only what a card draws crosses into the client component: the full store
 * row carries its Stripe account, commission and contact settings, none of
 * which belong in the page's payload.
 */
function toShowcase(store: PublicStore): ShowcaseStore {
  return {
    id: store.id,
    slug: store.slug,
    name: store.name,
    description: store.description,
    category: store.category,
    logoUrl: store.logoUrl,
    accentColor: store.accentColor,
    coverUrl: store.coverUrl,
    productCount: store._count.products,
  };
}

export function StoreShowcase({ stores }: { stores: PublicStore[] }) {
  return (
    <section
      id="stores"
      aria-labelledby="stores-title"
      className="scroll-mt-20 border-t border-border bg-home-band px-6 py-16 sm:py-[88px]"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="stores-title"
              className="text-[32px] leading-[1.1] font-semibold tracking-[-0.03em] text-balance sm:text-[40px]"
            >
              Shop the demo stores
            </h2>
            <p className="mt-3 text-[17px] text-pretty text-muted">
              Each one is a separate tenant — none can see another&apos;s products,
              orders or revenue.
            </p>
          </div>
          {stores.length > 0 && (
            <Link href="/stores" className={homeButton("outline", "sm", "shrink-0 self-start sm:self-auto")}>
              View all stores <span aria-hidden>→</span>
            </Link>
          )}
        </Reveal>

        {stores.length > 0 ? (
          <StoreFilter stores={stores.map(toShowcase)} />
        ) : (
          <StoreGrid stores={[]} className="mt-8" />
        )}
      </div>
    </section>
  );
}
