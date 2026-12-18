"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/data/portfolio";
import { getTechIcon } from "@/lib/tech-icons";
import { ProjectThumb } from "@/components/project-thumb";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  // Lock scroll, trap focus, close on Escape, restore focus on close.
  useEffect(() => {
    if (!project) return;

    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLinks = Boolean(project.liveUrl || project.repoUrl);

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center overflow-y-auto bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-2xl rounded-2xl border border-line bg-bg shadow-2xl sm:my-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line p-5 sm:p-6">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {project.year ? `${project.year} · ` : ""}Project
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 truncate font-display text-2xl tracking-tight"
            >
              {project.name}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-ink"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-5 sm:p-6">
          {project.image && (
            <div className="relative mb-6 aspect-video overflow-hidden rounded-lg border border-line">
              <ProjectThumb
                project={project}
                sizes="(min-width: 640px) 42rem, 100vw"
              />
            </div>
          )}

          {(project.description || project.summary) && (
            <p className="text-pretty leading-relaxed text-muted">
              {project.description ?? project.summary}
            </p>
          )}

          {project.context && (
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {project.context}
            </p>
          )}

          {project.role && (
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              My role{" "}
              <span className="ml-1 text-ink">{project.role}</span>
            </p>
          )}

          {project.tags && project.tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-accent/10 px-3 py-1 text-xs text-accent"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {project.tech.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tech.map((tech) => {
                const Icon = getTechIcon(tech);
                return (
                  <li
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted"
                  >
                    {Icon && (
                      <Icon className="size-3.5" aria-hidden="true" />
                    )}
                    {tech}
                  </li>
                );
              })}
            </ul>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Highlights
              </h3>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-relaxed text-muted"
                  >
                    <span
                      className="mt-2 size-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasLinks && (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-on-accent"
                >
                  Live demo
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent"
                >
                  Source code
                  <FaGithub className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}
