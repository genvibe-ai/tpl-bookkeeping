import { motion } from "motion/react";
import { howItWorks } from "../../content";
import { cx } from "../../lib/cx";
import { EASE_OUT, IN_VIEW } from "../../lib/motion";
import type { Step } from "../../types";
import { ClosePlate } from "../plates/ClosePlate";
import { MatchPlate } from "../plates/MatchPlate";
import { ReceiptPlate } from "../plates/ReceiptPlate";
import { Plate } from "../ui/Plate";
import { Rise } from "../ui/Rise";
import { RunningHead } from "../ui/RunningHead";

/**
 * How it works: three steps, each a very large numeral with a short heading and two lines, and a plate drawn in code
 * beside it. Each step has its own arrangement: a tall plate on the right, a wide plate on the left, a square plate
 * set low on the right.
 */
export function HowItWorks() {
  const [one, two, three] = howItWorks.steps;

  return (
    <section id="how" aria-labelledby="how-title" className="px-gutter pt-[clamp(88px,10vw,168px)]">
      <RunningHead label={howItWorks.label} />
      <motion.h2
        id="how-title"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={IN_VIEW}
        transition={{ duration: 1, ease: EASE_OUT }}
        className="mt-10 max-w-[13ch] font-display text-[clamp(40px,5.6vw,100px)] leading-[0.95] font-semibold tracking-[-0.02em] text-balance opsz-96"
      >
        {howItWorks.statement}
      </motion.h2>

      {/* Step 1: text left, a tall plate on the right */}
      <div className="mt-[clamp(72px,9vw,150px)] grid gap-12 lg:grid-cols-12 lg:gap-8">
        <StepText step={one} className="lg:col-span-5 lg:self-center" />
        <Rise className="lg:col-span-5 lg:col-start-8">
          <Plate caption={one.caption} className="mx-auto max-w-[480px] lg:mx-0">
            <ReceiptPlate receipt={howItWorks.receipt} />
          </Plate>
        </Rise>
      </div>

      {/* Step 2: a wide plate on the left, text on the right */}
      <div className="mt-[clamp(96px,12vw,200px)] grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
        <Rise className="order-2 lg:order-1 lg:col-span-7">
          <Plate caption={two.caption}>
            <MatchPlate bank={howItWorks.bank} />
          </Plate>
        </Rise>
        <StepText step={two} className="order-1 lg:order-2 lg:col-span-4 lg:col-start-9" />
      </div>

      {/* Step 3: text indented, a square plate set low on the right */}
      <div className="mt-[clamp(96px,12vw,200px)] grid gap-12 lg:grid-cols-12 lg:gap-8">
        <StepText step={three} className="lg:col-span-5 lg:col-start-2" />
        <Rise className="lg:col-span-4 lg:col-start-8 lg:mt-40">
          <Plate caption={three.caption} className="mx-auto max-w-[440px] lg:mx-0">
            <ClosePlate close={howItWorks.close} />
          </Plate>
        </Rise>
      </div>
    </section>
  );
}

function StepText({ step, className }: { step: Step; className?: string }) {
  return (
    <Rise className={cx("flex items-end gap-[clamp(16px,2vw,32px)]", className)}>
      <span
        aria-hidden="true"
        className="shrink-0 font-display text-[clamp(150px,19vw,330px)] leading-[0.74] font-semibold tracking-[-0.02em] opsz-96"
      >
        {step.numeral}
      </span>
      <div className="max-w-[34ch] pb-1">
        <h3 className="m-0 font-display text-[clamp(24px,2.3vw,36px)] leading-[1.05] font-semibold tracking-[-0.01em]">
          <span className="sr-only">{step.numeral}. </span>
          {step.title}
        </h3>
        <p className="mt-3 mb-0 text-[17px] leading-[1.5] text-muted">{step.text}</p>
      </div>
    </Rise>
  );
}
