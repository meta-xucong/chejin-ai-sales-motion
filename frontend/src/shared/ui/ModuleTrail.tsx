import { memo, useId } from "react";
import type { SymbolName } from "./Symbol";

// The ribbon is ornamental. Its bends depend on the module icon, never on record values.
const defaults = [45, 17, 51, 10, 42];
const bends: Partial<Record<SymbolName, number[]>> = {
  leads:    defaults,
  vehicles: [50, 39, 11, 35, 24],
  sales:    [20, 46, 26,  9, 49],
  workers:  [50, 21, 38, 16, 38],
  tasks:    [27,  9, 50, 16, 27],
  logs:     [32, 44, 15, 47, 10],
};

export const ModuleTrail = memo(function ModuleTrail({ icon }: { icon: SymbolName }) {
  const id = useId();
  const [start, a, b, c, end] = bends[icon] ?? defaults;

  // Smooth horizontal tangents at every bend keep even a very wide header continuous.
  function strand(t: number) {
    const l = 205 + 54 * t, m = 455 - 35 * t, r = 655 + 56 * t;
    const y1 = a + 13 * t, y2 = b + (b > 30 ? -25 : 19) * t, y3 = c + 23 * t;
    return `M-10 ${start + 7 * t}
      C90 ${start} ${l - 93} ${y1} ${l} ${y1}
      S${m - 82} ${y2} ${m} ${y2}
      S${r - 82} ${y3} ${r} ${y3}
      S820 ${end} 910 ${end - 6 * t}`;
  }

  return (
    <div className="module-trail" aria-hidden="true">
      <svg viewBox="0 0 900 64" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id={id}>
            <stop stopColor="#97f8e1" stopOpacity="0" />
            <stop offset=".25" stopColor="#63cdb8" stopOpacity=".62" />
            <stop offset=".53" stopColor="#defb92" />
            <stop offset=".78" stopColor="#aeef36" />
            <stop offset="1" stopColor="#d6ff87" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke={`url(#${id})`} strokeWidth=".82">
          {Array.from({ length: 22 }, (_, i) =>
            <path key={i} d={strand(i / 21)} opacity={.16 + .22 * Math.abs(i / 10.5 - 1)} />
          )}
          <path className="trail-light" pathLength="1000" d={strand(0)} />
          <path className="trail-light echo" pathLength="1000" d={strand(.88)} />
        </g>
      </svg>
    </div>
  );
});
