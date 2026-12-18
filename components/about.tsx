import { education, experience, profile } from "@/data/portfolio";
import { hasText } from "@/lib/utils";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

type Detail = { label: string; value: string; href?: string };

export function About({ index }: { index: string }) {
  const details: Detail[] = [];

  if (hasText(profile.location)) {
    details.push({ label: "Based in", value: profile.location });
  }
  if (hasText(profile.email)) {
    details.push({
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    });
  }
  if (education[0]) {
    const entry = education[0];
    details.push({
      label: "Education",
      value: `${entry.title} · ${entry.organization}`,
    });
  }
  if (experience[0]) {
    const entry = experience[0];
    details.push({
      label: "Latest role",
      value: `${entry.title} · ${entry.organization}`,
    });
  }

  return (
    <Section id="about" index={index} kicker="Profile" title="About me">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <div className="space-y-5">
          {profile.bio.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p
                className={
                  i === 0
                    ? "text-pretty text-lg leading-relaxed text-ink sm:text-xl"
                    : "text-pretty leading-relaxed text-muted"
                }
              >
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        {details.length > 0 && (
          <Reveal delay={0.1}>
            <aside className="relative rounded-xl border border-line bg-surface p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_16px_40px_-24px_rgb(var(--accent)/0.45)]">
              <span
                aria-hidden="true"
                className="absolute -top-px left-6 h-0.5 w-10 bg-accent"
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                Details
              </p>
              <dl className="mt-6 space-y-5">
                {details.map((detail) => (
                  <div key={detail.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      {detail.label}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed">
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="link-underline py-0.5"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        detail.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
