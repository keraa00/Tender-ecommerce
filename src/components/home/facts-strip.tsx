import { COMMISSION_PERCENT } from "@/components/home/commission";
import { Reveal } from "@/components/home/reveal";

/* What it costs and what you get — facts about the platform, not metrics. */
const FACTS = [
  { value: COMMISSION_PERCENT, label: "per sale, only when you sell" },
  { value: "$0", label: "monthly or setup fees" },
  { value: "1 tenant", label: "per store, fully isolated data" },
  { value: "Stripe", label: "handles identity and payouts" },
];

export function FactsStrip() {
  return (
    <section
      id="pricing"
      aria-label="Pricing at a glance"
      className="scroll-mt-20 border-y border-border bg-home-band"
    >
      <dl className="mx-auto grid w-full max-w-[1200px] gap-x-8 gap-y-6 px-6 py-7 sm:grid-cols-2 lg:grid-cols-4">
        {FACTS.map((fact, index) => (
          <Reveal key={fact.label} delay={index * 70} className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-muted">{fact.label}</dt>
            <dd className="text-[30px] leading-tight font-semibold tracking-tight">{fact.value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
