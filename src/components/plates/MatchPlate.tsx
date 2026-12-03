import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { IN_VIEW } from "../../lib/motion";
import type { BankMatch } from "../../types";
import { receiptPath } from "./draw";

/**
 * Plate 2: a bank line matched to its receipt. The matched line is ringed, then one blue stroke draws itself from
 * the bank line to the receipt's total, and the pair is marked as matched.
 */
const VIEW_W = 640;
const SHEET = { x0: 18, x1: 356, top: 34, bottom: 266 };
const RECEIPT = { x0: 474, x1: 610, top: 44, bottom: 244 };
const ROW_Y0 = 112;
const ROW_STEP = 38;

export function MatchPlate({ bank }: { bank: BankMatch }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, IN_VIEW);
  const still = useReducedMotion() === true;
  const play = inView && !still;

  const rowY = (i: number) => ROW_Y0 + i * ROW_STEP;
  const matchY = rowY(bank.matchRow) - 4;
  const totalY = RECEIPT.bottom - 46;
  const from = { x: SHEET.x1 - 6, y: matchY };
  const to = { x: RECEIPT.x0 - 6, y: totalY - 4 };
  const bend = (to.x - from.x) * 0.5;
  const curve = `M${from.x} ${from.y} C${from.x + bend} ${from.y}, ${to.x - bend} ${to.y}, ${to.x} ${to.y}`;
  const labelX = (from.x + to.x) / 2;
  const labelY = Math.min(from.y, to.y) - 18;

  /** Draws a stroke once (pathLength 0 → 1), after `delay` seconds. */
  const draw = (delay: number, duration: number) =>
    still
      ? { initial: { pathLength: 1, opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: play ? { pathLength: 1, opacity: 1 } : undefined,
          transition: {
            pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] as const },
            opacity: { delay, duration: 0.01 },
          },
        };

  const appear = (delay: number) =>
    still
      ? { initial: { opacity: 1 } }
      : {
          initial: { opacity: 0 },
          animate: play ? { opacity: 1 } : undefined,
          transition: { delay, duration: 0.5 },
        };

  return (
    <svg ref={ref} viewBox={`0 0 ${VIEW_W} 300`} aria-hidden="true" className="font-mono">
      {/* the bank statement */}
      <rect
        x={SHEET.x0}
        y={SHEET.top}
        width={SHEET.x1 - SHEET.x0}
        height={SHEET.bottom - SHEET.top}
        className="fill-paper stroke-fg"
        strokeWidth={1.1}
      />
      <text
        x={SHEET.x0 + 18}
        y={SHEET.top + 30}
        className="fill-muted font-sans text-[9px] uppercase"
        letterSpacing="0.14em"
      >
        {bank.title}
      </text>
      <line
        x1={SHEET.x0 + 18}
        x2={SHEET.x1 - 18}
        y1={SHEET.top + 44}
        y2={SHEET.top + 44}
        className="stroke-fg"
        strokeWidth={1}
      />
      {bank.rows.map((row, i) => {
        const y = rowY(i);
        const matched = i === bank.matchRow;
        return (
          <g key={`${row.date}-${row.payee}`} className={matched ? "fill-fg" : "fill-fg/55"}>
            <text x={SHEET.x0 + 18} y={y} className="text-[10.5px]">
              {row.date}
            </text>
            <text x={SHEET.x0 + 78} y={y} className="text-[10.5px] uppercase" letterSpacing="0.04em">
              {row.payee}
            </text>
            <text x={SHEET.x1 - 18} y={y} textAnchor="end" className="text-[10.5px]">
              {row.amount}
            </text>
            {i < bank.rows.length - 1 && (
              <line
                x1={SHEET.x0 + 18}
                x2={SHEET.x1 - 18}
                y1={y + 17}
                y2={y + 17}
                className="stroke-fg/15"
                strokeWidth={1}
              />
            )}
          </g>
        );
      })}

      {/* the ring around the matched line */}
      <motion.rect
        x={SHEET.x0 + 10}
        y={matchY - 14}
        width={SHEET.x1 - SHEET.x0 - 20}
        height={28}
        rx={5}
        className="fill-none stroke-accent"
        strokeWidth={1.4}
        {...draw(0.2, 0.8)}
      />

      {/* the receipt */}
      <path d={receiptPath(RECEIPT.x0, RECEIPT.x1, RECEIPT.top, RECEIPT.bottom, 9.7, 5)} className="fill-paper stroke-fg" strokeWidth={1.1} />
      <text
        x={(RECEIPT.x0 + RECEIPT.x1) / 2}
        y={RECEIPT.top + 28}
        textAnchor="middle"
        className="fill-fg text-[8.5px] font-semibold uppercase"
        letterSpacing="0.1em"
      >
        {bank.receiptVendor}
      </text>
      {[56, 80, 44, 70, 62].map((w, i) => (
        <rect
          key={i}
          x={RECEIPT.x0 + 14}
          y={RECEIPT.top + 46 + i * 16}
          width={w}
          height={4}
          rx={2}
          className="fill-fg/20"
        />
      ))}
      <line
        x1={RECEIPT.x0 + 12}
        x2={RECEIPT.x1 - 12}
        y1={totalY - 22}
        y2={totalY - 22}
        className="stroke-fg/40"
        strokeDasharray="3 3"
      />
      <g className="fill-fg text-[10.5px] font-bold uppercase">
        <text x={RECEIPT.x0 + 12} y={totalY} letterSpacing="0.06em">
          {bank.receiptTotal.label}
        </text>
        <text x={RECEIPT.x1 - 12} y={totalY} textAnchor="end">
          {bank.receiptTotal.amount}
        </text>
      </g>
      <motion.line
        x1={RECEIPT.x0 + 12}
        x2={RECEIPT.x1 - 12}
        y1={totalY + 7}
        y2={totalY + 7}
        className="stroke-accent"
        strokeWidth={1.4}
        {...draw(2.0, 0.5)}
      />

      {/* the stroke that joins them */}
      <motion.circle cx={from.x} cy={from.y} r={3.2} className="fill-accent" {...appear(0.9)} />
      <motion.path d={curve} className="fill-none stroke-accent" strokeWidth={1.6} {...draw(1.0, 1.0)} />
      <motion.circle cx={to.x} cy={to.y} r={3.2} className="fill-accent" {...appear(1.95)} />
      <motion.g {...appear(2.1)}>
        <path
          d={`M${labelX - 36} ${labelY - 4} l4 4 l8 -9`}
          className="fill-none stroke-accent"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={labelX - 20} y={labelY} className="fill-accent font-sans text-[12px] font-semibold">
          {bank.matchLabel}
        </text>
      </motion.g>
    </svg>
  );
}
