import { MapPin } from "lucide-react";
import type { TimelineEntry } from "@/data/portfolio";
import { formatPeriod, hasText } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

type TimelineProps = {
  entries: TimelineEntry[];
};

/** Vertical editorial timeline shared by education and experience. */
export function Timeline({ entries }: TimelineProps) {
  return (
    <ol>
      {entries.map((entry, index) => {
        const period = formatPeriod(entry.start, entry.end);
        return (
          <li
            key={`${entry.title}-${entry.organization}-${index}`}
            className="grid grid-cols-[auto_1fr] gap-5 sm:gap-8"
          >
            <div className="flex flex-col items-center" aria-hidden="true">
              <span className="mt-2 size-2.5 shrink-0 rounded-full bg-accent ring-4 ring-bg" />
              {index < entries.length - 1 && (
                <span className="mt-2 w-px flex-1 bg-line" />
              )}
            </div>

            <Reveal
              className={index < entries.length - 1 ? "pb-10" : "pb-2"}
              delay={index * 0.04}
            >
              <div className="rounded-xl border border-line bg-surface p-5 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_16px_40px_-24px_rgb(var(--accent)/0.45)] sm:p-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {hasText(period) && (
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {period}
                  </p>
                )}
                {entry.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="mt-2 text-balance font-display text-xl tracking-tight">
                {entry.title}
              </h3>

              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                <span className="text-accent">{entry.organization}</span>
                {hasText(entry.location) && (
                  <span className="inline-flex items-center gap-1 text-muted">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {entry.location}
                  </span>
                )}
              </p>

              {hasText(entry.summary) && (
                <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-muted">
                  {entry.summary}
                </p>
              )}

              {entry.points && entry.points.length > 0 && (
                <ul className="mt-3 max-w-2xl space-y-1.5">
                  {entry.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        className="mt-2 size-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
