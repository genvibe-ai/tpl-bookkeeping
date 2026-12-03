import { useRef } from "react";
import { hero } from "../../content";
import { Ribbon, type RibbonRun, type RibbonWidth } from "../ui/Ribbon";
import { StartButton } from "../ui/StartButton";

/**
 * The first screen's ribbon, with the approved mockup's numbers: on a desktop it sweeps up the right side,
 * on a phone it crosses the screen between the headline and the button.
 */
const RUN: { wide: RibbonRun; narrow: RibbonRun } = {
  wide: { from: { x: 0.27, y: 1.2 }, to: { x: 1.1, y: 0.42 } },
  narrow: { from: { x: -0.5, y: 0.7 }, to: { x: 1.12, y: 0.5 } },
};
const WIDTH: { wide: RibbonWidth; narrow: RibbonWidth } = {
  wide: { start: 0.12, grow: 0.1, flare: 0.5 },
  narrow: { start: 0.1, grow: 0.3, flare: 0 },
};

export function Hero() {
  const row = useRef<HTMLDivElement>(null);

  return (
    <section id="top" aria-labelledby="hero-title" className="stage bg-canvas text-fg">
      <Ribbon run={RUN} width={WIDTH} clear={[row]}>
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            {hero.headline.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
        </div>
      </Ribbon>
      <div ref={row} className="hero-row">
        <StartButton link={hero.cta} />
        <p>{hero.sentence}</p>
      </div>
    </section>
  );
}
