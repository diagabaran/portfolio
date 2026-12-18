import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  children: ReactNode;
  className?: string;
};

/** Consistent section shell: anchor target, numbered heading, spacing. */
export function Section({
  id,
  index,
  kicker,
  title,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("scroll-mt-24 border-t border-line", className)}
    >
      <div className="mx-auto w-full max-w-content px-5 py-20 sm:px-8 sm:py-28">
        <div className="relative mb-10 sm:mb-14">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[6rem] leading-none text-accent/[0.07] sm:-top-16 sm:text-[10rem]"
          >
            {index}
          </span>
          <div className="relative flex items-end gap-6">
            <div>
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
                <span className="grid size-7 place-items-center border border-accent/30 bg-accent/10 text-[10px] tracking-normal text-accent">
                  {index}
                </span>
                <span className="text-muted">{kicker}</span>
              </p>
              <h2
                id={`${id}-heading`}
                className="mt-4 text-balance font-display text-3xl tracking-tight sm:text-4xl lg:text-[2.75rem]"
              >
                {title}
              </h2>
            </div>
            <span
              className="mb-2 hidden h-px flex-1 bg-gradient-to-r from-accent/50 via-line to-transparent sm:block"
              aria-hidden="true"
            />
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
