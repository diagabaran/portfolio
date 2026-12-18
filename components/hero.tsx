import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { education, profile, projects, skillGroups } from "@/data/portfolio";
import { hasText, initials } from "@/lib/utils";
import { SocialLinks } from "@/components/social-links";

type HeroProps = {
  hasPhoto: boolean;
  hasCv: boolean;
};

const marqueeItems = Array.from(
  new Set(skillGroups.flatMap((group) => group.skills)),
);

export function Hero({ hasPhoto, hasCv }: HeroProps) {
  const name = profile.name.trim() || "Your Name";
  const showProjects = projects.length > 0;
  const showContact = hasText(profile.email);
  const primary = showProjects
    ? { href: "#projects", label: "View projects" }
    : showContact
      ? { href: `mailto:${profile.email}`, label: "Get in touch" }
      : null;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(var(--accent)/0.20),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="dot-grid mask-fade-b pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative mx-auto grid w-full max-w-content items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-20">
        <div>
          {(hasText(profile.location) || hasText(profile.availability)) && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {hasText(profile.availability) && (
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[10px] tracking-[0.14em]">
                  <span
                    className="size-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {profile.availability}
                </span>
              )}
              {hasText(profile.location) && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                  {profile.location}
                </span>
              )}
            </div>
          )}

          <h1
            id="hero-heading"
            className="mt-6 text-balance font-display text-[clamp(3rem,10vw,6rem)] font-medium leading-[0.95] tracking-[-0.03em]"
          >
            {name}
            <span className="text-accent">.</span>
          </h1>
          <svg
            aria-hidden="true"
            viewBox="0 0 300 12"
            fill="none"
            className="mt-1 h-3 w-44 text-accent/70"
          >
            <path
              d="M2 9C60 3 150 2 298 6"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {hasText(profile.title) && (
            <p className="mt-6 max-w-xl text-pretty text-lg leading-snug text-ink/90 sm:text-xl">
              {profile.title}
            </p>
          )}

          {hasText(profile.tagline) && (
            <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted">
              {profile.tagline}
            </p>
          )}

          {(primary || hasCv) && (
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {primary && (
                <a
                  href={primary.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent shadow-lg shadow-accent/20 transition-all active:scale-[0.98] hover:bg-accent/90"
                >
                  {primary.label}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
              {hasCv && (
                <a
                  href={profile.cv}
                  download
                  className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-accent"
                >
                  Download CV
                  <Download
                    className="size-4 transition-transform group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          )}

          <SocialLinks className="mt-10 flex items-center gap-2" />
        </div>

        <div className="relative mx-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:max-w-none">
          {/* Soft violet glow so the portrait blends into the hero */}
          <div
            aria-hidden="true"
            className="absolute inset-x-2 bottom-8 top-10 rounded-[45%] bg-accent/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-6 size-40 rounded-full border border-accent/30 sm:size-56"
          />
          <div
            aria-hidden="true"
            className="absolute -left-3 bottom-12 size-3 bg-accent"
          />
          {education[0]?.tags?.[0] && (
            <div className="absolute -bottom-2 left-2 z-10 inline-flex items-center gap-2 rounded-full border border-line bg-surface/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted shadow-sm backdrop-blur-sm">
              <span
                className="size-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              {education[0].tags[0]}
            </div>
          )}
          <div className="relative aspect-[4/5]">
            {hasPhoto ? (
              <Image
                src={profile.photo}
                alt={`Portrait of ${name}`}
                fill
                priority
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 20rem, 72vw"
                className="mask-fade-b object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <span className="font-display text-[7rem] leading-none tracking-tight text-accent/90 sm:text-[8.5rem]">
                  {initials(profile.name) || "•"}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {marqueeItems.length > 0 && (
        <div className="relative overflow-hidden border-y border-line bg-surface/40 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div
            aria-hidden="true"
            className="marquee-track flex w-max py-3"
          >
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 items-center gap-6 pr-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
              >
                {marqueeItems.map((item) => (
                  <span key={item} className="flex items-center gap-6">
                    {item}
                    <span className="size-1 rounded-full bg-accent/60" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
