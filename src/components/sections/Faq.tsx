import { motion } from "motion/react";
import { useId, useState } from "react";
import { faq } from "../../content";
import { EASE_OUT } from "../../lib/motion";
import type { FaqItem } from "../../types";
import { Rise } from "../ui/Rise";

/**
 * Questions: four questions set large and plain between hairlines; each opens and closes in place.
 * The section's name sits in the left margin, like a note in a printed manual.
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-title" className="px-gutter pt-[clamp(120px,14vw,240px)]">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="border-t border-line pt-4 lg:col-span-3">
          <h2 id="faq-title" className="m-0 text-[13px] font-medium tracking-[0.01em] text-muted">
            {faq.title}
          </h2>
        </div>
        <Rise className="lg:col-span-9">
          <div className="border-t-[1.5px] border-fg">
            {faq.items.map((item, i) => (
              <Question
                key={item.question}
                item={item}
                open={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            ))}
          </div>
        </Rise>
      </div>
    </section>
  );
}

function Question({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  const id = useId();
  const buttonId = `${id}-q`;
  const panelId = `${id}-a`;

  return (
    <div className="border-b border-line-strong">
      <h3 className="m-0">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center justify-between gap-8 border-0 bg-transparent py-[clamp(22px,2.4vw,34px)] text-left font-display text-[clamp(24px,2.9vw,46px)] leading-[1.08] font-semibold tracking-[-0.012em] text-fg transition-colors duration-300 hover:text-accent"
        >
          <span>{item.question}</span>
          <span aria-hidden="true" className="toggle-mark" />
        </button>
      </h3>
      {/* Answers stay in the page (good for search); closed ones are inert. */}
      <motion.div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="overflow-hidden"
      >
        <p className="m-0 max-w-[60ch] pr-12 pb-[clamp(26px,2.6vw,38px)] text-[18px] leading-[1.55] text-muted">
          {item.answer}
        </p>
      </motion.div>
    </div>
  );
}
