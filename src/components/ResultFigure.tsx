import type { CSSProperties } from "react";
import type { Figure } from "@/data/profile";

export default function ResultFigure({ figure }: { figure: Figure }) {
  const [min, max] = figure.domain;
  const at = (value: number) => `${((value - min) / (max - min)) * 100}%`;

  return (
    <figure data-animate="" className="graph-paper rounded-lg p-5 sm:p-8">
      <figcaption className="mb-5">
        <span className="block font-semibold leading-snug">{figure.title}</span>
        <span className="mt-1 block text-sm text-muted">{figure.note}</span>
      </figcaption>

      <div className="grid grid-cols-[minmax(0,7rem)_1fr_2.75rem] gap-x-3 text-sm sm:grid-cols-[10.5rem_1fr_3.25rem] sm:gap-x-4">
        <ul className="contents">
          {figure.points.map((point, index) => (
            <li key={point.label} className="col-span-3 grid min-h-10 grid-cols-subgrid items-center">
              <span className={`leading-tight ${point.highlight ? "font-semibold" : ""}`}>{point.label}</span>
              <span aria-hidden className="relative h-full">
                <span className="absolute inset-x-0 top-1/2 h-px bg-mark/50" />
                {figure.reference && (
                  <span
                    className="absolute inset-y-0 border-l border-dashed border-muted"
                    style={{ left: at(figure.reference.value) }}
                  />
                )}
                {point.range && (
                  <span
                    className={`chart-range absolute top-1/2 h-[3px] -translate-y-1/2 ${point.highlight ? "bg-accent/40" : "bg-mark/60"}`}
                    style={{
                      left: at(point.range[0]),
                      width: `${((point.range[1] - point.range[0]) / (max - min)) * 100}%`,
                    }}
                  />
                )}
                <span
                  className={`chart-dot absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ${point.highlight ? "bg-accent" : "bg-mark"}`}
                  style={{ left: at(point.value), "--i": index } as CSSProperties}
                />
              </span>
              <span
                className={`text-right tabular-nums ${point.highlight ? "font-semibold text-accent" : ""}`}
              >
                {point.display}
              </span>
            </li>
          ))}
        </ul>

        <div aria-hidden className="relative col-start-2 h-6 border-t border-mark text-xs text-muted">
          {figure.ticks.map((tick, index) => (
            <span
              key={tick.value}
              className={`absolute top-1.5 -translate-x-1/2 whitespace-nowrap ${index % 2 ? "max-sm:hidden" : ""}`}
              style={{ left: at(tick.value) }}
            >
              {tick.value === figure.reference?.value ? figure.reference.label : tick.label}
            </span>
          ))}
        </div>
      </div>
      <p className="chart-remark mt-6 -rotate-1 text-right font-hand text-xl leading-tight text-accent">{figure.remark}</p>
    </figure>
  );
}
