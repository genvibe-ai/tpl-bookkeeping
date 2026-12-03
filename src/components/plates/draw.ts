/** Small drawing helpers shared by the three plates (all in SVG user units). */

/** The outline of a paper receipt: straight top and sides, a torn zigzag bottom. */
export function receiptPath(x0: number, x1: number, top: number, bottom: number, tooth = 10, depth = 6) {
  const teeth = Math.max(1, Math.round((x1 - x0) / tooth));
  const t = (x1 - x0) / teeth;
  let d = `M${x0} ${top} H${x1} V${bottom}`;
  for (let k = 0; k < teeth; k++) {
    const right = x1 - k * t;
    d += ` L${(right - t / 2).toFixed(2)} ${bottom + depth} L${(right - t).toFixed(2)} ${bottom}`;
  }
  return `${d} Z`;
}

/** Bars of a printed barcode: a fixed, repeatable pattern (same picture on every load). */
export function barcode(x0: number, x1: number) {
  const bars: { x: number; w: number }[] = [];
  let seed = 7;
  let x = x0;
  while (x < x1) {
    seed = (seed * 9301 + 49297) % 233280;
    const w = 1 + Math.floor((seed / 233280) * 3);
    if (x + w > x1) break;
    bars.push({ x, w });
    seed = (seed * 9301 + 49297) % 233280;
    x += w + 1 + Math.floor((seed / 233280) * 3);
  }
  return bars;
}
