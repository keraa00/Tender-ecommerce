import { HowItWorksSteps } from "@/components/home/how-it-works-steps";
import { Reveal } from "@/components/home/reveal";

/** The header's and footer's "How it works" land here, clear of the sticky header. */
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="scroll-mt-20 px-6 pt-20 pb-20 sm:pt-24"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.06em] text-primary-text uppercase">
            How it works
          </p>
          <h2
            id="how-it-works-title"
            className="mt-3 text-[32px] leading-[1.1] font-semibold tracking-[-0.03em] text-balance sm:text-[44px]"
          >
            From idea to first payout in three steps
          </h2>
          <p className="mt-4 text-[17px] text-muted">Click a step, or watch it play through.</p>
        </Reveal>

        <HowItWorksSteps />
      </div>
    </section>
  );
}
