"use client";

import { useEffect, useId, useState, type ComponentType } from "react";

import { COMMISSION_PERCENT, KEEP_PERCENT, splitOrder } from "@/components/home/commission";
import { ArrowRightIcon, CheckIcon, LinkIcon, StoreIcon, WalletIcon } from "@/components/home/icons";
import { LiveDot } from "@/components/home/live-dot";
import { Reveal } from "@/components/home/reveal";
import { usePrefersReducedMotion, useInView } from "@/components/home/use-in-view";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/money";
import { slugify } from "@/lib/slug";

const ADVANCE_MS = 2800;

type Step = {
  title: string;
  body: string;
  Icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  tile: string;
};

const STEPS: Step[] = [
  {
    title: "Open a store",
    body: "Pick a name and your storefront goes live straight away.",
    Icon: StoreIcon,
    tile: "bg-primary",
  },
  {
    title: "Connect Stripe",
    body: "A few minutes of Stripe-hosted onboarding. We never touch your bank details.",
    Icon: LinkIcon,
    tile: "bg-home-stripe",
  },
  {
    title: "Get paid",
    body: `Buyers pay you directly. The ${COMMISSION_PERCENT} is split off automatically.`,
    Icon: WalletIcon,
    tile: "bg-home-green",
  },
];

/**
 * The three steps, played through one after another every few seconds.
 *
 * Choosing a step — its card or its dot — selects it and stops the auto-play
 * for good. It also holds while the steps are off screen, and never starts
 * for reduced motion. Each card is a container, not a <button>: the
 * store-name field in the first could not live inside one. The title's
 * button stretches over the card instead (`after:inset-0`), and the field
 * sits above that, so typing in it never selects anything.
 */
export function HowItWorksSteps() {
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 });
  const playing = !stopped && !reducedMotion && inView;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () => setActive((step) => (step + 1) % STEPS.length),
      ADVANCE_MS,
    );
    return () => window.clearInterval(timer);
  }, [playing]);

  function choose(step: number) {
    setActive(step);
    setStopped(true);
  }

  return (
    <div ref={ref}>
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1fr_72px_1fr_72px_1fr]">
        {STEPS.map((step, index) => (
          <StepAndConnector
            key={step.title}
            step={step}
            index={index}
            active={index === active}
            // The arrow into a step lights up once the flow has reached it.
            reached={active > index}
            onChoose={() => choose(index)}
          />
        ))}
      </div>

      <div className="mt-7 flex justify-center">
        {STEPS.map((step, index) => (
          <button
            key={step.title}
            type="button"
            onClick={() => choose(index)}
            aria-label={`Step ${index + 1}: ${step.title}`}
            aria-pressed={index === active}
            className="group grid h-11 w-11 cursor-pointer place-items-center rounded-full"
          >
            <span
              className={cn(
                "h-2 rounded-full transition-[width,background-color] duration-300",
                index === active
                  ? "w-7 bg-primary"
                  : "w-2 bg-border-strong group-hover:bg-muted-soft",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function StepAndConnector({
  step,
  index,
  active,
  reached,
  onChoose,
}: {
  step: Step;
  index: number;
  active: boolean;
  reached: boolean;
  onChoose: () => void;
}) {
  const { Icon } = step;

  return (
    <>
      <Reveal delay={index * 160} className="flex">
        <div
          className={cn(
            "relative flex flex-1 flex-col gap-4 rounded-[20px] border-2 bg-surface p-6 transition-[translate,box-shadow,border-color] duration-200 hover:-translate-y-1 sm:p-7 lg:min-h-[420px]",
            "has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-4 has-[button:focus-visible]:outline-ring",
            active ? "border-primary shadow-home-active" : "border-border hover:shadow-home-lift",
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <span
              aria-hidden
              className={cn("grid h-[52px] w-[52px] place-items-center rounded-[14px] text-white", step.tile)}
            >
              <Icon className="h-6 w-6" strokeWidth={2} />
            </span>
            {/* Decorative: the button's name carries the number. */}
            <span aria-hidden className="font-mono text-[40px] leading-none font-medium text-border-strong">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="text-2xl font-semibold tracking-tight">
            <button
              type="button"
              onClick={onChoose}
              aria-pressed={active}
              className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[18px] focus-visible:outline-none"
            >
              <span className="sr-only">Step {index + 1}: </span>
              {step.title}
            </button>
          </h3>
          <p className="text-base text-pretty text-muted">{step.body}</p>

          {/* Above the stretched button, but clicks on anything other than
              the field fall through to it. */}
          <div className="pointer-events-none relative z-10 mt-auto rounded-xl border border-border bg-surface-subtle p-3.5">
            {index === 0 && <StoreNameDemo onFocus={onChoose} />}
            {index === 1 && <StripeChecklist />}
            {index === 2 && <PayoutSplit />}
          </div>
        </div>
      </Reveal>

      {index < STEPS.length - 1 && (
        <Reveal delay={index * 160 + 80} className="flex items-center justify-center">
          <Connector reached={reached} />
        </Reveal>
      )}
    </>
  );
}

/**
 * Dashes marching towards the next step, with an arrow badge on top. Below
 * `lg` the steps stack, so it turns to point down.
 */
function Connector({ reached }: { reached: boolean }) {
  return (
    <div aria-hidden className="flex h-[72px] w-full items-center justify-center lg:h-full">
      <div className="relative flex h-10 w-[72px] shrink-0 rotate-90 items-center justify-center lg:rotate-0">
        <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 animate-home-dash bg-[linear-gradient(to_right,var(--home-connector)_50%,transparent_0)] bg-size-[12px_2px] bg-repeat-x" />
        <span
          className={cn(
            "relative grid h-10 w-10 place-items-center rounded-full text-white transition-[background-color,box-shadow] duration-300",
            reached ? "bg-primary shadow-home-button" : "bg-home-connector",
          )}
        >
          <ArrowRightIcon className="h-[18px] w-[18px]" strokeWidth={2.25} />
        </span>
      </div>
    </div>
  );
}

/** Step 01: type a name, see the address it gets — by the app's own slugify. */
function StoreNameDemo({ onFocus }: { onFocus: () => void }) {
  const inputId = useId();
  const [name, setName] = useState("Rosewater Ceramics");
  const slug = slugify(name) || "your-store";

  return (
    <>
      <label htmlFor={inputId} className="pointer-events-auto text-[13px] font-medium text-muted">
        Store name
      </label>
      <input
        id={inputId}
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        onFocus={onFocus}
        maxLength={60}
        autoComplete="off"
        spellCheck={false}
        className="pointer-events-auto mt-1.5 block min-h-11 w-full rounded-lg border border-border-strong bg-surface px-3 text-[15px] text-foreground focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary/30"
      />
      <p className="mt-2.5 flex min-w-0 items-center gap-2 text-[13px]">
        <LiveDot />
        <span className="sr-only">Your address: </span>
        <span className="truncate font-mono text-foreground">/s/{slug}</span>
      </p>
    </>
  );
}

function StripeChecklist() {
  const done = (
    <span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-home-green text-white">
      <CheckIcon className="h-3 w-3" strokeWidth={3} />
    </span>
  );

  return (
    <ul className="space-y-2.5 text-sm">
      <li className="flex items-center gap-2.5">
        {done}
        Identity verified by Stripe
      </li>
      <li className="flex items-center gap-2.5">
        {done}
        Bank account added
      </li>
      <li className="flex items-center gap-2.5">
        <span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center">
          <LiveDot className="h-2.5 w-2.5" />
        </span>
        Payouts enabled
      </li>
    </ul>
  );
}

const SAMPLE_ORDER_CENTS = 4800;

function PayoutSplit() {
  const { keepCents, feeCents } = splitOrder(SAMPLE_ORDER_CENTS);
  const usd = (cents: number) => formatMoney(cents, "USD");

  return (
    <>
      <p className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">Order #1042</span>
        <span className="font-mono tabular">{usd(SAMPLE_ORDER_CENTS)}</span>
      </p>
      <div aria-hidden className="mt-2.5 flex h-2.5 gap-0.5 overflow-hidden rounded-full">
        <span className="rounded-s-full bg-primary" style={{ width: KEEP_PERCENT }} />
        <span className="flex-1 rounded-e-full bg-home-amber" />
      </div>
      <p className="mt-2.5 flex justify-between gap-3 text-[13px] text-muted">
        <span>
          To you <strong className="font-mono font-semibold text-foreground tabular">{usd(keepCents)}</strong>
        </span>
        <span>
          Tender <strong className="font-mono font-semibold text-foreground tabular">{usd(feeCents)}</strong>
        </span>
      </p>
    </>
  );
}
