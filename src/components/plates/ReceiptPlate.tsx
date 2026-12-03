import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { IN_VIEW } from "../../lib/motion";
import type { Receipt } from "../../types";
import { barcode, receiptPath } from "./draw";

/**
 * Plate 1: a receipt being read line by line. A blue reading bar steps down the receipt once, inking each line as
 * it passes; what Quillo read appears beside it, then where the receipt was filed.
 */
const VIEW_W = 400;
const X0 = 30; // receipt left
const X1 = 232; // receipt right
const MID = (X0 + X1) / 2;
const PAD = 14;
const FIELD_X = 262;

const HOLD = 0.38; // seconds the bar rests on a line
const MOVE = 0.5; // seconds from one line to the next
const START = 0.35;

export function ReceiptPlate({ receipt }: { receipt: Receipt }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, IN_VIEW);
  const still = useReducedMotion() === true;
  const play = inView && !still;

  // Layout, top to bottom.
  const vendorY = 62;
  const addressY = 80;
  const dash1 = 96;
  const dateY = 118;
  const dash2 = 134;
  const itemY0 = 158;
  const step = 24;
  const itemYs = receipt.items.map((_, i) => itemY0 + i * step);
  const taxY = itemY0 + receipt.items.length * step + 2;
  const dash3 = taxY + 18;
  const totalY = dash3 + 28;
  const cardY = totalY + 30;
  const barTop = cardY + 20;
  const barH = 36;
  const thanksY = barTop + barH + 24;
  const bottom = thanksY + 20;
  const viewH = bottom + 24;
  const filedY = Math.min(cardY + 46, bottom - 20);

  // The bar stops on each line in turn; the four read fields belong to these stops.
  const stops = [vendorY, dateY, ...itemYs, taxY, totalY];
  const fieldStops = [0, 1, 2 + receipt.items.length, 3 + receipt.items.length];
  const fieldYs = [vendorY, dateY, taxY, totalY];
  const arrive = (k: number) => START + k * (HOLD + MOVE);
  const end = arrive(stops.length - 1) + HOLD;

  // Keyframes for the reading bar.
  const ys: number[] = [];
  const times: number[] = [];
  stops.forEach((y, k) => {
    ys.push(y - 4, y - 4);
    times.push(arrive(k), arrive(k) + HOLD);
  });
  const total = end + 0.5;
  const barY = [ys[0], ...ys, ys[ys.length - 1]];
  const barTimes = [0, ...times, total].map((t) => t / total);
  const barOpacity = barY.map((_, i) => (i === 0 || i === barY.length - 1 ? 0 : 1));

  /** A line of the receipt: faint until the bar reaches it. */
  const ink = (k: number) =>
    still
      ? { initial: { opacity: 1 } }
      : {
          initial: { opacity: 0.28 },
          animate: play ? { opacity: 1 } : undefined,
          transition: { delay: arrive(k), duration: 0.3 },
        };

  /** Something that appears once the bar has read line k. */
  const appear = (k: number, extra = 0.08) =>
    still
      ? { initial: { opacity: 1, x: 0 } }
      : {
          initial: { opacity: 0, x: -6 },
          animate: play ? { opacity: 1, x: 0 } : undefined,
          transition: { delay: arrive(k) + extra, duration: 0.45 },
        };

  const bars = barcode(X0 + 34, X1 - 34);
  const last = stops.length - 1;

  return (
    <svg ref={ref} viewBox={`0 0 ${VIEW_W} ${viewH}`} aria-hidden="true" className="font-mono">
      {/* the receipt */}
      <path d={receiptPath(X0, X1, 24, bottom)} className="fill-paper stroke-fg" strokeWidth={1.1} />

      <motion.g {...ink(0)}>
        <text
          x={MID}
          y={vendorY}
          textAnchor="middle"
          className="fill-fg text-[12.5px] font-semibold uppercase"
          letterSpacing="0.12em"
        >
          {receipt.vendor}
        </text>
        <text x={MID} y={addressY} textAnchor="middle" className="fill-muted text-[9px]">
          {receipt.address}
        </text>
      </motion.g>

      {[dash1, dash2, dash3].map((y) => (
        <line
          key={y}
          x1={X0 + PAD}
          x2={X1 - PAD}
          y1={y}
          y2={y}
          className="stroke-fg/40"
          strokeWidth={1}
          strokeDasharray="3 3"
        />
      ))}

      <motion.g {...ink(1)} className="fill-fg text-[10.5px]">
        <text x={X0 + PAD} y={dateY}>
          {receipt.date}
        </text>
        <text x={X1 - PAD} y={dateY} textAnchor="end">
          {receipt.time}
        </text>
      </motion.g>

      {receipt.items.map((item, i) => (
        <motion.g key={item.label} {...ink(2 + i)} className="fill-fg text-[10.5px]">
          <text x={X0 + PAD} y={itemYs[i]}>
            {item.label}
          </text>
          <text x={X1 - PAD} y={itemYs[i]} textAnchor="end">
            {item.amount}
          </text>
        </motion.g>
      ))}

      <motion.g {...ink(2 + receipt.items.length)} className="fill-fg text-[10.5px]">
        <text x={X0 + PAD} y={taxY}>
          {receipt.tax.label}
        </text>
        <text x={X1 - PAD} y={taxY} textAnchor="end">
          {receipt.tax.amount}
        </text>
      </motion.g>

      <motion.g {...ink(last)} className="fill-fg text-[13px] font-bold uppercase">
        <text x={X0 + PAD} y={totalY} letterSpacing="0.08em">
          {receipt.total.label}
        </text>
        <text x={X1 - PAD} y={totalY} textAnchor="end">
          {receipt.total.amount}
        </text>
      </motion.g>

      <motion.g {...ink(last)}>
        <text x={MID} y={cardY} textAnchor="middle" className="fill-muted text-[9px]">
          {receipt.card}
        </text>
        {bars.map((b) => (
          <rect key={b.x} x={b.x} y={barTop} width={b.w} height={barH} className="fill-fg" />
        ))}
        <text x={MID} y={thanksY} textAnchor="middle" className="fill-muted text-[9px] uppercase" letterSpacing="0.2em">
          {receipt.thanks}
        </text>
      </motion.g>

      {/* the reading bar */}
      {!still && (
        <motion.g
          initial={{ y: barY[0], opacity: 0 }}
          animate={play ? { y: barY, opacity: barOpacity } : undefined}
          transition={{ duration: total, times: barTimes, ease: "easeInOut" }}
        >
          <rect x={X0 - 4} y={-9} width={X1 - X0 + 8} height={13} className="fill-accent/10" />
          <line x1={X0 - 4} x2={X1 + 4} y1={4} y2={4} className="stroke-accent" strokeWidth={1.4} />
          <path d={`M${X0 - 12} -1 L${X0 - 5} 4 L${X0 - 12} 9 Z`} className="fill-accent" />
        </motion.g>
      )}

      {/* what Quillo read */}
      {receipt.read.map((field, i) => {
        const y = fieldYs[i] - 4;
        return (
          <motion.g key={field.label} {...appear(fieldStops[i])}>
            <line x1={X1 + 8} x2={FIELD_X - 8} y1={y} y2={y} className="stroke-accent" strokeWidth={1} />
            <circle cx={X1 + 8} cy={y} r={2.2} className="fill-accent" />
            <text x={FIELD_X} y={y - 5} className="fill-muted font-sans text-[8.5px] uppercase" letterSpacing="0.14em">
              {field.label}
            </text>
            <text x={FIELD_X} y={y + 10} className="fill-fg font-sans text-[12.5px] font-semibold">
              {field.value}
            </text>
          </motion.g>
        );
      })}

      <motion.g {...appear(last, HOLD + 0.35)}>
        <text x={FIELD_X} y={filedY} className="fill-muted font-sans text-[8.5px] uppercase" letterSpacing="0.14em">
          {receipt.filedAs.label}
        </text>
        <rect x={FIELD_X} y={filedY + 8} width={7} height={7} className="fill-accent" />
        <text x={FIELD_X + 13} y={filedY + 16} className="fill-accent font-sans text-[12.5px] font-semibold">
          {receipt.filedAs.value}
        </text>
      </motion.g>
    </svg>
  );
}
