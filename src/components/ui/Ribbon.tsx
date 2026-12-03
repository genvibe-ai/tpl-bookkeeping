import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { theme } from "../../content";
import { hexToRgb } from "../../lib/theme";

/**
 * THE RIBBON: one dense ribbon of 108 fine threads that twists slowly and leans a little toward the pointer.
 *
 * It is drawn on TWO canvases that fill its stage (the nearest positioned parent): threads turned toward you go on
 * the front canvas, the rest on the back one, so whatever you put between them (`children`, usually the headline)
 * has threads passing both behind and in front of it. Give the stage `position: relative; isolation: isolate;
 * overflow: hidden`, the in-between content `z-index: 2`, and anything that must sit above the threads (a button)
 * `z-index: 4`. The back canvas is z-index 0, the front one 3.
 *
 * The drawing code and its numbers are the approved mockup's. Only the run and the width are props.
 * It draws only while its stage is on screen; people who ask their system for less motion get one still frame.
 */

/** Where the ribbon runs, in fractions of its stage: x of the width, y of the height. Past 0..1 runs off the edge. */
export type RibbonRun = { from: { x: number; y: number }; to: { x: number; y: number } };

/** How wide the ribbon is along its run (s goes 0 → 1), in fractions of the stage's height: start + grow·s + flare·s². */
export type RibbonWidth = { start: number; grow: number; flare: number };

type RibbonProps = {
  /** The run on a wide stage and on a narrow (phone) stage. */
  run: { wide: RibbonRun; narrow: RibbonRun };
  /** The width on a wide stage and on a narrow (phone) stage. */
  width: { wide: RibbonWidth; narrow: RibbonWidth };
  /** Elements the threads fade away from before they touch them (a line of copy, a button). */
  clear?: RefObject<HTMLElement | null>[];
  /** Below this stage width (px) the narrow run and width are used. */
  narrowBelow?: number;
  /** Placed between the two canvases: threads pass behind and in front of it. */
  children?: ReactNode;
};

const N = 108; // threads
const S = 132; // segments along the run
const CLEAR_GAP = 14; // px of empty paper kept around a `clear` element
const CLEAR_FADE = 120; // px over which threads dissolve as they approach it
const STILL_TIME = 9000; // the moment drawn for people who ask for less motion

export function Ribbon({ run, width, clear, narrowBelow = 760, children }: RibbonProps) {
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);
  // The loop reads the latest props from here, so new props never restart it.
  const props = useRef({ run, width, clear, narrowBelow });
  useEffect(() => {
    props.current = { run, width, clear, narrowBelow };
  });

  useEffect(() => {
    const cb = backRef.current;
    const cf = frontRef.current;
    const stage = cb?.parentElement;
    const xb = cb?.getContext("2d");
    const xf = cf?.getContext("2d");
    if (!cb || !cf || !stage || !xb || !xf) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const thread = hexToRgb(theme.colors.accent);
    const deep = hexToRgb(theme.colors.deep);

    const fit = (c: HTMLCanvasElement) => {
      const r = c.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      if (c.width !== Math.round(r.width * d) || c.height !== Math.round(r.height * d)) {
        c.width = Math.round(r.width * d);
        c.height = Math.round(r.height * d);
      }
      return { w: r.width, h: r.height, d, left: r.left, top: r.top };
    };

    let seen = false;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => (seen = e.isIntersecting)), {
      threshold: 0.02,
    });
    io.observe(stage);

    let mx = 0;
    let my = 0;
    let sx = 0;
    let sy = 0;
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
    };
    if (!still) stage.addEventListener("pointermove", onMove);

    const P = new Float32Array((S + 1) * 4);
    const boxes: number[] = [];

    const draw = (t: number) => {
      const { w, h, d, left, top } = fit(cb);
      fit(cf);
      const { run: runs, width: widths, clear: keepClear, narrowBelow: below } = props.current;
      const T = t / 1000;
      const phone = w < below;
      const r = phone ? runs.narrow : runs.wide;
      const b = phone ? widths.narrow : widths.wide;
      sx += (mx - sx) * 0.04;
      sy += (my - sy) * 0.04;
      for (const x of [xb, xf]) {
        x.setTransform(d, 0, 0, d, 0, 0);
        x.clearRect(0, 0, w, h);
        x.lineCap = "round";
      }

      // Boxes the threads keep clear of, in the stage's own coordinates.
      boxes.length = 0;
      for (const ref of keepClear ?? []) {
        const el = ref.current;
        if (!el) continue;
        const e = el.getBoundingClientRect();
        if (!e.width || !e.height) continue;
        boxes.push(e.left - left, e.top - top, e.right - left, e.bottom - top);
      }

      // The spine: position, twist and width at each step along the run.
      for (let i = 0; i <= S; i++) {
        const s = i / S;
        P[i * 4] = (r.from.x + (r.to.x - r.from.x) * s) * w;
        P[i * 4 + 1] =
          h *
            (r.from.y +
              (r.to.y - r.from.y) * s +
              0.075 * Math.sin(s * 6.1 + T * 0.22 + sx * 1.2) +
              0.03 * Math.sin(s * 13 - T * 0.31)) +
          sy * 26;
        P[i * 4 + 2] = s * 8.2 + T * 0.17 + 0.9 * Math.sin(s * 3.4 + T * 0.13) + sx * 0.9;
        P[i * 4 + 3] = h * (b.start + b.grow * s + b.flare * s * s);
      }

      // The threads: each one a strand across the ribbon, its depth (z) deciding canvas, weight and strength.
      for (let j = 0; j < N; j++) {
        const u = j / (N - 1) - 0.5;
        const isDeep = j % 18 === 9;
        for (let i = 0; i < S; i++) {
          const a0 = i * 4;
          const a1 = a0 + 4;
          const s = i / S;
          const th = P[a0 + 2];
          const th2 = P[a1 + 2];
          const z = u * Math.sin(th) + 0.5;
          const x1 = P[a0] + u * P[a0 + 3] * 0.22 * Math.sin(th);
          const y1 = P[a0 + 1] + u * P[a0 + 3] * Math.cos(th);
          const x2 = P[a1] + u * P[a1 + 3] * 0.22 * Math.sin(th2);
          const y2 = P[a1 + 1] + u * P[a1 + 3] * Math.cos(th2);
          const edge = Math.min(1, s * 9) * Math.min(1, (1 - s) * 14);
          let a = (isDeep ? 0.55 : 0.15 + 0.66 * z * z) * edge;

          if (boxes.length) {
            const px = (x1 + x2) / 2;
            const py = (y1 + y2) / 2;
            for (let q = 0; q < boxes.length; q += 4) {
              const dx = Math.max(boxes[q] - px, 0, px - boxes[q + 2]);
              const dy = Math.max(boxes[q + 1] - py, 0, py - boxes[q + 3]);
              const dist = Math.hypot(dx, dy);
              if (dist < CLEAR_GAP + CLEAR_FADE) {
                const k = Math.max(0, (dist - CLEAR_GAP) / CLEAR_FADE);
                a *= k * k * (3 - 2 * k); // a soft dissolve, not a cut
              }
            }
            if (a < 0.004) continue;
          }

          const x = z > 0.5 ? xf : xb;
          x.strokeStyle = `rgba(${isDeep ? deep : thread},${a.toFixed(3)})`;
          x.lineWidth = isDeep ? 0.9 : 0.55 + 1.3 * z;
          x.beginPath();
          x.moveTo(x1, y1);
          x.lineTo(x2, y2);
          x.stroke();
        }
      }
    };

    let raf = 0;
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (seen) draw(t);
    };
    const redrawStill = () => draw(STILL_TIME);

    if (still) {
      redrawStill();
      // Fonts can move the copy the threads keep clear of; draw the still frame again once they are in.
      void document.fonts?.ready.then(redrawStill);
      window.addEventListener("resize", redrawStill);
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", redrawStill);
    };
  }, []);

  return (
    <>
      <canvas ref={backRef} aria-hidden="true" className="ribbon-canvas z-0" />
      {children}
      <canvas ref={frontRef} aria-hidden="true" className="ribbon-canvas z-[3]" />
    </>
  );
}
