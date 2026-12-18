"use client";

import { useCallback, useState } from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, type Project } from "@/data/portfolio";
import { getTechIcon } from "@/lib/tech-icons";
import { hasText } from "@/lib/utils";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ProjectThumb } from "@/components/project-thumb";
import { ProjectModal } from "@/components/project-modal";

export function Projects({ index }: { index: string }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <>
      <Section id="projects" index={index} kicker="Selected work" title="Projects">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, projectIndex) => {
            const hasDetails = Boolean(
              project.description ||
                project.highlights?.length ||
                project.liveUrl ||
                project.repoUrl,
            );
            const hasActions = Boolean(
              hasDetails || project.liveUrl || project.repoUrl,
            );

            return (
              <Reveal
                key={project.slug}
                delay={(projectIndex % 3) * 0.05}
                className="h-full"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_16px_40px_-24px_rgb(var(--accent)/0.45)]">
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                    <ProjectThumb
                      project={project}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-accent/0 transition-colors duration-300 group-hover:bg-accent/10"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-line bg-bg/90 px-2 py-0.5 font-mono text-[10px] tracking-wider text-muted">
                      {String(projectIndex + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-balance font-display text-xl tracking-tight">
                        {project.name}
                      </h3>
                      {project.year && (
                        <span className="mt-1 shrink-0 font-mono text-[11px] text-muted">
                          {project.year}
                        </span>
                      )}
                    </div>

                    {project.context && (
                      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        {project.context}
                      </p>
                    )}

                    {hasText(project.summary) && (
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {project.summary}
                      </p>
                    )}

                    {project.role && (
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        Role <span className="ml-1 text-ink">{project.role}</span>
                      </p>
                    )}

                    {project.tags && project.tags.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}

                    {project.tech.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => {
                          const Icon = getTechIcon(tech);
                          return (
                            <li
                              key={tech}
                              className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
                            >
                              {Icon && (
                                <Icon
                                  className="size-3"
                                  aria-hidden="true"
                                />
                              )}
                              {tech}
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {hasActions && (
                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
                        {hasDetails && (
                          <button
                            type="button"
                            onClick={() => setSelected(project)}
                            className="link-underline text-sm font-medium"
                          >
                            Details
                          </button>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
                          >
                            Live
                            <ExternalLink
                              className="size-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
                          >
                            Code
                            <FaGithub className="size-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <ProjectModal project={selected} onClose={closeModal} />
    </>
  );
}
