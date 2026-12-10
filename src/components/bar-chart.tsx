"use client";

import { useState } from "react";

export type BarSeries = { name: string; slot: 1 | 2; values: number[] };

type Props = {
  /** Short accessible description of what the chart shows. */
  ariaLabel: string;
  categories: string[];
  series: BarSeries[];
  /** Axis maximum; bars are scaled against it. */
  max: number;
  /** Number of horizontal gridlines above the baseline. */
  ticks?: number;
  unit?: string;
  decimals?: number;
  /** Optional caption under the chart (source, conditions). */
  caption?: string;
};

const W = 640;
const H = 300;
const M = { top: 28, right: 12, bottom: 44, left: 56 };
const PLOT_W = W - M.left - M.right;
const PLOT_H = H - M.top - M.bottom;
const GAP = 2; // surface gap between adjacent bars
const R = 4; // rounded data-end radius

function fmt(v: number, decimals: number, unit: string) {
  return `${v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${unit}`;
}

/** Bar with a rounded top, anchored square to the baseline. */
function barPath(x: number, y: number, w: number, h: number) {
  const r = Math.min(R, w / 2, h);
  return `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`;
}

/**
 * Small grouped bar chart drawn in SVG. Colours come from the validated
 * --series-1 / --series-2 tokens; values are always labelled, and the same
 * numbers are available as a table, so colour is never the only cue.
 */
export function BarChart({ ariaLabel, categories, series, max, ticks = 4, unit = "", decimals = 0, caption }: Props) {
  const [hover, setHover] = useState<{ c: number; s: number } | null>(null);

  const groupW = PLOT_W / categories.length;
  const barW = Math.min(64, (groupW * 0.62 - GAP * (series.length - 1)) / series.length);
  const clusterW = barW * series.length + GAP * (series.length - 1);
  const y = (v: number) => M.top + PLOT_H - (v / max) * PLOT_H;

  const bars = categories.flatMap((cat, c) =>
    series.map((s, si) => {
      const v = s.values[c];
      const x = M.left + groupW * c + (groupW - clusterW) / 2 + si * (barW + GAP);
      return { c, si, cat, name: s.name, slot: s.slot, v, x, top: y(v) };
    }),
  );
  const active = hover ? bars.find((b) => b.c === hover.c && b.si === hover.s) : undefined;

  return (
    <figure className="viz">
      {series.length > 1 && (
        <ul className="viz-legend">
          {series.map((s) => (
            <li key={s.name}>
              <span className="viz-swatch" style={{ background: `var(--series-${s.slot})` }} aria-hidden="true" />
              {s.name}
            </li>
          ))}
        </ul>
      )}

      <div className="viz-plot">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} onMouseLeave={() => setHover(null)}>
          {Array.from({ length: ticks + 1 }, (_, i) => {
            const v = (max / ticks) * i;
            return (
              <g key={i}>
                <line
                  x1={M.left}
                  x2={W - M.right}
                  y1={y(v)}
                  y2={y(v)}
                  className={i === 0 ? "viz-baseline" : "viz-grid"}
                />
                <text x={M.left - 8} y={y(v)} dy="0.32em" textAnchor="end" className="viz-tick">
                  {fmt(v, 0, unit)}
                </text>
              </g>
            );
          })}

          {categories.map((cat, c) => (
            <text key={cat} x={M.left + groupW * c + groupW / 2} y={H - M.bottom + 22} textAnchor="middle" className="viz-cat">
              {cat}
            </text>
          ))}

          {bars.map((b) => {
            const dim = active && !(active.c === b.c && active.si === b.si);
            return (
              <g key={`${b.c}-${b.si}`}>
                <path
                  d={barPath(b.x, b.top, barW, y(0) - b.top)}
                  fill={`var(--series-${b.slot})`}
                  opacity={dim ? 0.45 : 1}
                />
                <text x={b.x + barW / 2} y={b.top - 7} textAnchor="middle" className="viz-value">
                  {fmt(b.v, decimals, unit)}
                </text>
                {/* Hit target: taller and wider than the bar itself */}
                <rect
                  x={b.x - GAP}
                  y={M.top}
                  width={barW + GAP * 2}
                  height={PLOT_H}
                  fill="transparent"
                  tabIndex={0}
                  aria-label={`${b.cat}, ${b.name}: ${fmt(b.v, decimals, unit)}`}
                  onMouseEnter={() => setHover({ c: b.c, s: b.si })}
                  onFocus={() => setHover({ c: b.c, s: b.si })}
                  onBlur={() => setHover(null)}
                  className="viz-hit"
                />
              </g>
            );
          })}
        </svg>

        {active && (
          <div
            className="viz-tooltip"
            style={{ left: `${((active.x + barW / 2) / W) * 100}%`, top: `${(active.top / H) * 100}%` }}
            role="status"
          >
            <span className="viz-tooltip-title">{active.cat}</span>
            <span className="viz-tooltip-row">
              <span className="viz-swatch" style={{ background: `var(--series-${active.slot})` }} aria-hidden="true" />
              {active.name}
              <strong>{fmt(active.v, decimals, unit)}</strong>
            </span>
          </div>
        )}
      </div>

      {caption && <figcaption className="viz-caption">{caption}</figcaption>}

      <details className="viz-table">
        <summary>View the data as a table</summary>
        <table>
          <thead>
            <tr>
              <th scope="col"></th>
              {series.map((s) => (
                <th key={s.name} scope="col">
                  {s.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, c) => (
              <tr key={cat}>
                <th scope="row">{cat}</th>
                {series.map((s) => (
                  <td key={s.name}>{fmt(s.values[c], decimals, unit)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
