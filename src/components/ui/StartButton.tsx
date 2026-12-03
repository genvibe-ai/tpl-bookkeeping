import type { Link } from "../../types";
import { cx } from "../../lib/cx";

/**
 * The page's ONE button style: solid blue, white words, 10 px corners, no glow.
 * Used for "Start free" in the first screen, on one plan and in the closing section.
 */
export function StartButton({ link, className }: { link: Link; className?: string }) {
  return (
    <a href={link.href} className={cx("start-button", className)}>
      {link.label}
    </a>
  );
}
