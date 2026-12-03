"use client";

import { useState } from "react";

import { Reveal } from "@/components/home/reveal";
import { StoreCard, type StoreCardStore } from "@/components/store-card";
import { cn } from "@/lib/cn";

export type ShowcaseStore = StoreCardStore & { id: string; productCount: number };

/**
 * The showcase's category chips and the grid they filter, in the browser —
 * a handful of stores, all already on the page. The chips are whatever
 * categories those stores have, in the order they first appear.
 */
export function StoreFilter({ stores }: { stores: ShowcaseStore[] }) {
  const categories = [
    ...new Set(stores.flatMap((store) => (store.category ? [store.category] : []))),
  ];
  const [category, setCategory] = useState<string | null>(null);
  // Bumped per pick, so the cards re-enter (remount) rather than snap.
  const [round, setRound] = useState(0);

  const shown = category ? stores.filter((store) => store.category === category) : stores;

  function pick(next: string | null) {
    if (next === category) return;
    setCategory(next);
    setRound((value) => value + 1);
  }

  return (
    <>
      {categories.length > 1 && (
        <div
          role="group"
          aria-label="Filter stores by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {[null, ...categories].map((option) => {
            const active = option === category;
            return (
              <button
                key={option ?? "all"}
                type="button"
                aria-pressed={active}
                onClick={() => pick(option)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "border border-border-strong bg-surface text-foreground hover:border-muted-soft hover:bg-surface-hover",
                )}
              >
                {option ?? "All"}
              </button>
            );
          })}
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {round > 0 && `${shown.length} ${shown.length === 1 ? "store" : "stores"} shown`}
      </p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((store, index) => (
          <li
            key={`${round}:${store.id}`}
            className={round > 0 ? "animate-home-rise" : undefined}
            style={round > 0 ? { animationDelay: `${index * 70}ms` } : undefined}
          >
            <Reveal delay={index * 70} className="h-full">
              <StoreCard store={store} productCount={store.productCount} />
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
