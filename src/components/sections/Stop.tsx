import { useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { stop } from "../../content";
import { IN_VIEW } from "../../lib/motion";
import { Rise } from "../ui/Rise";
import { RunningHead } from "../ui/RunningHead";

/**
 * What you stop doing: month-end chores in very large type, each struck through once with a blue line as the list
 * scrolls into view (one after another). The strike is drawn with a background, so it follows a chore onto a second
 * line on narrow screens.
 */
export function Stop() {
  const list = useRef<HTMLUListElement>(null);
  const inView = useInView(list, IN_VIEW);
  const still = useReducedMotion() === true;
  const struck = inView || still;

  return (
    <section id="stop" aria-labelledby="stop-title" className="px-gutter pt-[clamp(120px,14vw,240px)]">
      <RunningHead label={stop.label} as="h2" id="stop-title" />

      <ul ref={list} className="mt-12 mb-0 list-none p-0">
        {stop.chores.map((chore, i) => (
          <li
            key={chore}
            className="font-display text-[clamp(44px,7vw,132px)] leading-[1.04] font-semibold tracking-[-0.018em] opsz-96 [&+&]:mt-[0.06em]"
          >
            <span
              className="strike box-decoration-slice"
              data-struck={struck}
              style={{ ["--strike-delay" as string]: `${0.25 + i * 0.32}s` }}
            >
              {chore}
            </span>
          </li>
        ))}
      </ul>

      <Rise delay={0.2} className="mt-14 grid lg:grid-cols-12">
        <p className="m-0 max-w-[40ch] text-[18px] leading-[1.5] text-muted lg:col-span-5 lg:col-start-8">
          {stop.note}
        </p>
      </Rise>
    </section>
  );
}
