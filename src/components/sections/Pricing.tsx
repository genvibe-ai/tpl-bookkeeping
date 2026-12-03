import { pricing } from "../../content";
import { cx } from "../../lib/cx";
import type { Plan } from "../../types";
import { Rise } from "../ui/Rise";
import { RunningHead } from "../ui/RunningHead";
import { StartButton } from "../ui/StartButton";

/**
 * Pricing: two plans set plainly side by side as type (no cards, no glow): a name, a very large price, five lines
 * between hairlines, and the page's one button on one of them. A small note about the free month under both.
 */
export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="px-gutter pt-[clamp(120px,14vw,240px)]">
      <RunningHead label={pricing.label} />
      <Rise>
        <h2
          id="pricing-title"
          className="mt-10 mb-0 max-w-[22ch] font-display text-[clamp(32px,3.6vw,60px)] leading-[1] font-semibold tracking-[-0.015em] text-balance opsz-96"
        >
          {pricing.statement}
        </h2>
      </Rise>

      <div className="mt-[clamp(48px,6vw,96px)] grid border-t-[1.5px] border-fg md:grid-cols-2">
        {pricing.plans.map((plan, i) => (
          <Rise key={plan.name} delay={i * 0.12} className={cx(i === 1 && "md:border-l md:border-line-strong")}>
            <PlanColumn plan={plan} side={i === 0 ? "left" : "right"} />
          </Rise>
        ))}
      </div>

      <p className="mt-10 mb-0 max-w-[58ch] text-[15px] leading-[1.55] text-muted">{pricing.note}</p>
    </section>
  );
}

function PlanColumn({ plan, side }: { plan: Plan; side: "left" | "right" }) {
  const titleId = `plan-${plan.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <article
      aria-labelledby={titleId}
      className={cx(
        "flex h-full flex-col pt-8 pb-12",
        side === "left" ? "md:pr-[clamp(24px,4vw,72px)]" : "border-t border-line-strong md:border-t-0 md:pl-[clamp(24px,4vw,72px)]",
      )}
    >
      <div>
        <h3
          id={titleId}
          className="m-0 font-display text-[clamp(26px,2.4vw,38px)] leading-[1.05] font-semibold tracking-[-0.01em]"
        >
          {plan.name}
        </h3>
        <p className="mt-2 mb-0 text-[15px] text-muted">{plan.summary}</p>
      </div>

      <p className="mt-8 mb-0 flex items-end gap-4">
        <span className="font-display text-[clamp(104px,12vw,210px)] leading-[0.8] font-semibold tracking-[-0.02em] opsz-96">
          <span className="mr-[0.04em] align-top text-[0.36em] leading-none">{pricing.currency}</span>
          {plan.price}
        </span>
        <span className="pb-1 text-[15px] text-muted">{pricing.period}</span>
      </p>

      <ul className="mt-10 mb-0 list-none border-t border-line-strong p-0">
        {plan.features.map((feature) => (
          <li key={feature} className="border-b border-line py-3.5 text-[16.5px] leading-[1.4]">
            {feature}
          </li>
        ))}
      </ul>

      {plan.cta && (
        <div className="mt-10">
          <StartButton link={plan.cta} />
        </div>
      )}
    </article>
  );
}
