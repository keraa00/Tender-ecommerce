import { cookies } from "next/headers";
import Link from "next/link";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { APPEARANCE_COOKIE, parseAppearance } from "@/lib/appearance";
import { SITE } from "@/lib/site";

// Typed by hand rather than with `LayoutProps`: that helper is keyed on route
// paths, and a layout inside the `(marketing)` route group owns no path of its
// own.
export default async function MarketingLayout({
  children,
}: {
  children: ReactNode;
}) {
  const appearance = parseAppearance(
    (await cookies()).get(APPEARANCE_COOKIE)?.value,
  );

  return (
    // `theme-home` re-points the colour tokens at the landing palette for these
    // pages only — see globals.css. The dashboard keeps the neutral chrome.
    // `data-appearance` is the visitor's light/dark pick; without one the
    // palette follows the system.
    // `text-foreground` re-resolves the text colour here: inherited from <body>
    // it would come from the system's tokens, not the visitor's pick.
    // `overflow-x-clip` trims the glows that hang past the edges without a
    // sideways scroll; unlike `overflow-hidden` it keeps the header sticky.
    <div
      data-appearance={appearance}
      className="theme-home relative isolate flex flex-1 flex-col overflow-x-clip bg-background text-foreground"
    >
      {SITE.demo ? (
        // Inline flow rather than flex, so the sentence wraps word by word:
        // two lines at most on a phone, one on a desktop.
        <p
          role="note"
          className="bg-home-ink px-4 py-2 text-center text-[13px] leading-5 text-balance text-home-ink-fg home-dark:border-b home-dark:border-border"
        >
          <span className="me-2 inline-block rounded-full bg-home-amber px-2 text-xs leading-[18px] font-semibold text-home-ink">
            Demo
          </span>
          Stripe test mode — nothing is charged or shipped.{" "}
          <Link
            href="/signup"
            className="ms-1 inline-block font-medium whitespace-nowrap text-white underline-offset-4 hover:underline focus-visible:outline-white"
          >
            Try the seller side →
          </Link>
        </p>
      ) : null}
      <SiteHeader landing />
      {children}
      <SiteFooter />
    </div>
  );
}
