import type { ReactNode } from "react";
import { cx } from "../../lib/cx";

/**
 * The small quiet line at the top of a section, like the running head of a printed manual:
 * a hairline, the section's name on the left and an optional note on the right.
 */
export function RunningHead({
  label,
  aside,
  as: Tag = "p",
  id,
  className,
}: {
  label: string;
  aside?: ReactNode;
  /** Use "h2" when the label is the section's heading. */
  as?: "p" | "h2";
  id?: string;
  className?: string;
}) {
  return (
    <div className={cx("flex items-baseline justify-between gap-6 border-t border-line pt-4", className)}>
      <Tag id={id} className="m-0 text-[13px] font-medium tracking-[0.01em] text-muted">
        {label}
      </Tag>
      {aside ? <span className="text-[13px] text-muted">{aside}</span> : null}
    </div>
  );
}
