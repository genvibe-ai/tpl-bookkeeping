import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT, IN_VIEW } from "../../lib/motion";

/** Rises once into place (and fades in) the first time it scrolls into view. */
export function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={IN_VIEW}
      transition={{ duration: 1.1, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
