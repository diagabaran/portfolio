import {
  certificates,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";
import { hasText } from "@/lib/utils";

export type SectionId =
  | "about"
  | "skills"
  | "education"
  | "experience"
  | "projects"
  | "certificates"
  | "contact";

export type SectionLink = { id: SectionId; label: string };

/**
 * The single source of truth for which sections exist.
 * Empty sections (and their nav links) disappear automatically.
 */
export function getVisibleSections(): SectionLink[] {
  const sections: SectionLink[] = [];

  if (profile.bio.some(hasText)) {
    sections.push({ id: "about", label: "About" });
  }
  if (skillGroups.some((group) => group.skills.length > 0)) {
    sections.push({ id: "skills", label: "Skills" });
  }
  if (education.length > 0) {
    sections.push({ id: "education", label: "Education" });
  }
  if (experience.length > 0) {
    sections.push({ id: "experience", label: "Experience" });
  }
  if (projects.length > 0) {
    sections.push({ id: "projects", label: "Projects" });
  }
  if (certificates.length > 0) {
    sections.push({ id: "certificates", label: "Certificates" });
  }
  const canContact =
    hasText(profile.email) ||
    hasText(profile.github) ||
    hasText(profile.linkedin) ||
    Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_KEY);
  if (canContact) {
    sections.push({ id: "contact", label: "Contact" });
  }

  return sections;
}

/** "01", "02", ... for the visible section at `id`. */
export function sectionIndex(id: SectionId) {
  const index = getVisibleSections().findIndex((section) => section.id === id);
  return index === -1 ? "" : String(index + 1).padStart(2, "0");
}
