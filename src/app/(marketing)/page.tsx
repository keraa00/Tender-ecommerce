import { ClosingCta } from "@/components/home/closing-cta";
import { FactsStrip } from "@/components/home/facts-strip";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { sampleFeed } from "@/components/home/sample-orders";
import { StoreShowcase } from "@/components/home/store-showcase";
import { getCurrentUser } from "@/lib/auth/session";
import { listPublicStores } from "@/lib/stores/queries";

/*
 * Every section is a server component. The client islands are small and
 * sit inside them: the sale simulator, the auto-playing steps, the store
 * filter, and the scroll reveals (components/home).
 */
export default async function HomePage() {
  const [stores, user] = await Promise.all([
    listPublicStores(6),
    getCurrentUser(),
  ]);
  const signedIn = user !== null;

  return (
    <main className="flex-1">
      <Hero signedIn={signedIn} feed={sampleFeed(stores)} />
      <FactsStrip />
      <HowItWorks />
      <StoreShowcase stores={stores} />
      <ClosingCta signedIn={signedIn} />
    </main>
  );
}
