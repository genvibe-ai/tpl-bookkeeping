import { motion, useInView, useReducedMotion } from "motion/react";
import { useId, useRef } from "react";
import { IN_VIEW } from "../../lib/motion";
import type { MonthClose } from "../../types";

/**
 * Plate 3: the month, stamped closed. Each day is ticked off with a small blue dot, then a stamp is pressed onto the
 * page once (no bounce: it settles from a little larger, as a stamp does).
 */
const VIEW_W = 360;
const LEFT = 24;
const CELL = (VIEW_W - LEFT * 2) / 7;
const GRID_TOP = 112;
const ROW_H = 40;

export function ClosePlate({ close }: { close: MonthClose }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, IN_VIEW);
  const still = useReducedMotion() === true;
  const play = inView && !still;
  const filterId = `ink-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const days = Array.from({ length: close.days }, (_, i) => {
    const slot = close.firstColumn + i;
    return { day: i + 1, col: slot % 7, row: Math.floor(slot / 7) };
  });
  const rows = Math.ceil((close.firstColumn + close.days) / 7);
  const viewH = GRID_TOP + rows * ROW_H + 10;
  const dotStep = 0.035;
  const stampAt = 0.3 + close.days * dotStep + 0.25;
  const cx = VIEW_W / 2;
  const cy = GRID_TOP + (rows * ROW_H) / 2 - 12;

  return (
    <svg ref={ref} viewBox={`0 0 ${VIEW_W} ${viewH}`} aria-hidden="true">
      <defs>
        {/* a touch of roughness, so the stamp reads as ink on paper */}
        <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.1" />
        </filter>
      </defs>

      <text x={LEFT} y={40} className="fill-fg text-[11px] font-semibold uppercase" letterSpacing="0.16em">
        {close.month}
      </text>
      <text x={VIEW_W - LEFT} y={40} textAnchor="end" className="fill-muted text-[10px]">
        {close.business}
      </text>
      <line x1={LEFT} x2={VIEW_W - LEFT} y1={54} y2={54} className="stroke-fg" strokeWidth={1} />

      {close.weekdays.map((w, i) => (
        <text
          key={`${w}-${i}`}
          x={LEFT + CELL * i + CELL / 2}
          y={80}
          textAnchor="middle"
          className="fill-muted text-[9.5px] font-medium"
        >
          {w}
        </text>
      ))}

      {Array.from({ length: rows }, (_, r) => (
        <line
          key={r}
          x1={LEFT}
          x2={VIEW_W - LEFT}
          y1={GRID_TOP + r * ROW_H - 18}
          y2={GRID_TOP + r * ROW_H - 18}
          className="stroke-fg/12"
          strokeWidth={1}
        />
      ))}

      {days.map(({ day, col, row }) => {
        const x = LEFT + CELL * col + CELL / 2;
        const y = GRID_TOP + row * ROW_H;
        return (
          <g key={day}>
            <text x={x} y={y} textAnchor="middle" className="fill-fg/75 text-[12px] tabular-nums">
              {day}
            </text>
            <motion.circle
              cx={x}
              cy={y + 9}
              r={1.8}
              className="fill-accent"
              initial={{ opacity: still ? 1 : 0 }}
              animate={play ? { opacity: 1 } : undefined}
              transition={{ delay: 0.3 + (day - 1) * dotStep, duration: 0.2 }}
            />
          </g>
        );
      })}

      {/* the stamp */}
      <g transform={`translate(${cx} ${cy}) rotate(-8)`}>
        <motion.g
          initial={still ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.18 }}
          animate={play ? { opacity: 1, scale: 1 } : undefined}
          transition={{ delay: stampAt, duration: 0.42, ease: [0.3, 0, 0.2, 1] }}
        >
          {/* the paper under the stamp, so the days beneath fall back */}
          <rect x={-118} y={-46} width={236} height={92} rx={9} className="fill-canvas" opacity={0.86} />
          <g filter={`url(#${filterId})`} className="stroke-accent">
            <rect x={-118} y={-46} width={236} height={92} rx={9} className="fill-none" strokeWidth={3.4} />
            <rect x={-110} y={-38} width={220} height={76} rx={5} className="fill-none" strokeWidth={1.2} />
            <text
              x={2.6}
              y={6}
              textAnchor="middle"
              className="fill-accent font-display text-[44px] font-bold uppercase opsz-96"
              letterSpacing="0.12em"
              stroke="none"
            >
              {close.stamp}
            </text>
            <text
              x={1}
              y={27}
              textAnchor="middle"
              className="fill-accent font-sans text-[9.5px] font-semibold uppercase"
              letterSpacing="0.22em"
              stroke="none"
            >
              {close.stampDate}
            </text>
          </g>
        </motion.g>
      </g>
    </svg>
  );
}
