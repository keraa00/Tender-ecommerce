import Link from "next/link";

import { getCurrentUser } from "@/lib/auth/session";
import { AccountMenu } from "@/components/account-menu";
import { AppearanceToggle } from "@/components/appearance-toggle";
import { homeButton } from "@/components/home/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { TenderMark } from "@/components/tender-mark";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { setAdminLocaleAction } from "@/lib/i18n/actions";
import { getAdminI18n } from "@/lib/i18n/server";

/** Rooted at `/` so they still land on the home page from /stores. */
const SECTION_LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Stores", href: "/stores" },
];

export async function SiteHeader({
  /**
   * The landing pages' header: their 1200px column, links to the home page's
   * sections, and the light/dark switch, which re-skins `.theme-home` —
   * nothing else is wrapped in it.
   */
  landing = false,
  /**
   * The seller's admin language. Only the dashboard has one: the landing
   * pages are not translated, so a switcher there would change only the
   * account menu.
   */
  languageSwitcher = false,
}: {
  landing?: boolean;
  languageSwitcher?: boolean;
} = {}) {
  // Signed-in chrome — the Dashboard button and the account menu — speaks the
  // seller's admin language wherever it appears. The rest of the header is
  // the landing pages', which are English.
  const [user, { locale, t }] = await Promise.all([getCurrentUser(), getAdminI18n()]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div
        className={cn(
          "mx-auto flex w-full items-center",
          landing
            ? "max-w-[1200px] gap-6 px-4 py-3.5 sm:px-6"
            : "h-14 max-w-6xl gap-4 px-4 sm:px-6",
        )}
      >
        <Link
          href="/"
          className={cn(
            "flex shrink-0 items-center gap-2 font-semibold tracking-tight",
            landing && "text-lg",
          )}
        >
          <TenderMark size={landing ? "md" : "sm"} />
          Tender
        </Link>

        {landing && (
          <nav aria-label="Sections" className="hidden items-center gap-6 md:flex">
            {SECTION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-[15px] text-home-nav transition-colors hover:text-primary-text"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        <nav
          aria-label="Account"
          className={cn("ms-auto flex items-center text-sm", landing ? "gap-1.5 sm:gap-2" : "gap-1")}
        >
          {user ? (
            <>
              {languageSwitcher ? (
                <LanguageSwitcher
                  locale={locale}
                  label={t.common.language}
                  action={setAdminLocaleAction}
                  className="h-8 gap-1.5 px-2 text-sm font-medium text-muted"
                />
              ) : null}
              {landing ? (
                <Link href="/dashboard" className={homeButton("primary", "sm")}>
                  {t.header.dashboard}
                </Link>
              ) : (
                <ButtonLink href="/dashboard" variant="secondary" size="sm">
                  {t.header.dashboard}
                </ButtonLink>
              )}
              <span className="ms-1.5 flex">
                <AccountMenu
                  name={user.name}
                  email={user.email}
                  platformAdmin={user.platformRole === "PLATFORM_ADMIN"}
                  t={t.header}
                />
              </span>
            </>
          ) : landing ? (
            <>
              <Link href="/login" className={homeButton("ghost", "sm")}>
                Log in
              </Link>
              <Link href="/signup" className={homeButton("primary", "sm")}>
                Start selling
              </Link>
            </>
          ) : (
            <>
              <ButtonLink href="/login" variant="ghost" size="sm">
                Log in
              </ButtonLink>
              <ButtonLink href="/signup" variant="primary" size="sm">
                Start selling
              </ButtonLink>
            </>
          )}
          {landing && (
            <span className="ms-0.5 flex sm:ms-1">
              <AppearanceToggle />
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}
