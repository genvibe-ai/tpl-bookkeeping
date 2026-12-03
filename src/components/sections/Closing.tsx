import { useRef } from "react";
import { closing } from "../../content";
import { Ribbon, type RibbonRun, type RibbonWidth } from "../ui/Ribbon";
import { StartButton } from "../ui/StartButton";

/**
 * The closing section: the ribbon returns. On a desktop it crosses the whole page, rising from the bottom left and
 * passing through the closing line; on a phone it crosses between the closing line and the button, widening to the
 * left (the first screen's phone ribbon, mirrored).
 */
const RUN: { wide: RibbonRun; narrow: RibbonRun } = {
  wide: { from: { x: -0.12, y: 0.82 }, to: { x: 1.12, y: 0.42 } },
  narrow: { from: { x: 1.5, y: 0.7 }, to: { x: -0.12, y: 0.5 } },
};
const WIDTH: { wide: RibbonWidth; narrow: RibbonWidth } = {
  wide: { start: 0.08, grow: 0.22, flare: 0.14 },
  narrow: { start: 0.1, grow: 0.3, flare: 0 },
};

export function Closing() {
  const row = useRef<HTMLDivElement>(null);

  return (
    <section aria-labelledby="closing-title" className="stage mt-[clamp(96px,10vw,180px)] bg-canvas text-fg">
      <Ribbon run={RUN} width={WIDTH} clear={[row]}>
        <div className="closing-copy">
          <h2 id="closing-title" className="closing-title">
            {closing.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
        </div>
      </Ribbon>
      <div ref={row} className="closing-row">
        <StartButton link={closing.cta} />
        <p>{closing.sentence}</p>
      </div>
    </section>
  );
}
