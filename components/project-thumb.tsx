"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type ProjectThumbProps = {
  project: Project;
  className?: string;
  sizes?: string;
};

/**
 * Shows the project screenshot, or an intentionally plain fallback
 * (dot grid + monogram) when the image is missing or fails to load.
 */
export function ProjectThumb({ project, className, sizes }: ProjectThumbProps) {
  const [failed, setFailed] = useState(false);

  if (!project.image || failed) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "dot-grid flex items-center justify-center bg-accent/10",
          className,
        )}
      >
        <span className="font-display text-4xl text-accent/70">
          {project.name.trim().charAt(0).toUpperCase() || "•"}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={`Screenshot of ${project.name}`}
      fill
      sizes={sizes}
      className={cn("object-cover", className)}
      onError={() => setFailed(true)}
    />
  );
}
