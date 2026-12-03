import type { ReactNode } from "react";
import { cx } from "../../lib/cx";

/**
 * A plate, as in a printed manual: a drawing inside crop marks, with a caption under it.
 * The drawing itself is decorative (hidden from screen readers); the caption says what it shows.
 */
export function Plate({ caption, children, className }: { caption: string; children: ReactNode; className?: string }) {
  return (
    <figure className={cx("m-0", className)}>
      <div className="plate-frame">{children}</div>
      <figcaption className="mt-3 text-[13px] text-muted">{caption}</figcaption>
    </figure>
  );
}
