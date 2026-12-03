import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { StoreMark } from "@/components/store-mark";
import type { Store } from "@/lib/db/types";

export type StoreCardStore = Pick<
  Store,
  "slug" | "name" | "description" | "logoUrl" | "accentColor" | "category"
> & {
  /** The picture from the top of the store's home page — see `storeCoverImage`. */
  coverUrl: string | null;
};

/**
 * A store on the landing pages (the home page's showcase and /stores): its
 * cover photo with its category and size on top, then its name, pitch and
 * address. The whole card is the link. Draws with the landing palette
 * (`.theme-home`), which is the only place it appears.
 */
export function StoreCard({
  store,
  productCount,
}: {
  store: StoreCardStore;
  productCount?: number;
}) {
  const accent = store.accentColor ?? "var(--primary)";

  return (
    <Link
      href={`/s/${store.slug}`}
      style={{ "--store-accent": accent } as CSSProperties}
      className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-border bg-surface transition-[translate,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-border-strong hover:shadow-home-lift"
    >
      <div className="relative h-[190px] shrink-0 overflow-hidden bg-surface-subtle">
        {store.coverUrl ? (
          <Image
            src={store.coverUrl}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            aria-hidden
            className="grid h-full w-full place-items-center"
            style={{
              background:
                "linear-gradient(135deg, var(--store-accent) 0%, transparent 140%)",
            }}
          >
            {store.logoUrl ? (
              <StoreMark
                name={store.name}
                logoUrl={store.logoUrl}
                accentColor={store.accentColor}
                size="lg"
                className="shadow-sm ring-1 ring-black/5"
              />
            ) : null}
          </div>
        )}

        {/* Over the photo, so white and ink in either scheme. */}
        {store.category && (
          <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-home-ink shadow-sm">
            {store.category}
          </span>
        )}
        {typeof productCount === "number" && (
          <span className="absolute right-3 bottom-3 rounded-full bg-home-ink/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm tabular">
            {productCount} {productCount === 1 ? "product" : "products"}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight">{store.name}</h3>
        {store.description && (
          <p className="mt-1.5 line-clamp-2 text-[15px] text-pretty text-muted">
            {store.description}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="truncate font-mono text-[13px] text-muted-soft">/s/{store.slug}</span>
          <span className="shrink-0 text-sm font-medium text-primary-text">
            Visit store <span aria-hidden>→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
