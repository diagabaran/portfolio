import { skillGroups } from "@/data/portfolio";
import { getTechIcon } from "@/lib/tech-icons";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export function Skills({ index }: { index: string }) {
  return (
    <Section id="skills" index={index} kicker="Capabilities" title="Skills & tools">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, groupIndex) => (
          <Reveal key={group.title} delay={groupIndex * 0.05}>
            <div className="h-full rounded-xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_16px_40px_-24px_rgb(var(--accent)/0.45)]">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg tracking-tight">
                  {group.title}
                </h3>
                <span className="font-mono text-[10px] text-muted">
                  {String(group.skills.length).padStart(2, "0")}
                </span>
              </div>
              {group.description && (
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {group.description}
                </p>
              )}
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const Icon = getTechIcon(skill);
                  return (
                    <li
                      key={skill}
                      className="group inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1.5 text-sm transition-colors hover:border-accent/60"
                    >
                      {Icon && (
                        <Icon
                          className="size-4 text-muted transition-colors group-hover:text-accent"
                          aria-hidden="true"
                        />
                      )}
                      {skill}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
