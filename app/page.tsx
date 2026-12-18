import fs from "node:fs";
import path from "node:path";
import { profile } from "@/data/portfolio";
import { getVisibleSections, sectionIndex } from "@/lib/sections";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Certificates } from "@/components/certificates";
import { Contact } from "@/components/contact";

/** Check that a public file (e.g. "/cv.pdf") exists at build time. */
function publicFileExists(url?: string) {
  if (!url?.startsWith("/")) return false;
  return fs.existsSync(
    path.join(process.cwd(), "public", url.replace(/^\/+/, "")),
  );
}

export default function HomePage() {
  const visible = getVisibleSections();
  const shows = (id: string) => visible.some((section) => section.id === id);

  return (
    <main id="main" className="flex-1">
      <Hero
        hasPhoto={publicFileExists(profile.photo)}
        hasCv={publicFileExists(profile.cv)}
      />

      {shows("about") && <About index={sectionIndex("about")} />}
      {shows("skills") && <Skills index={sectionIndex("skills")} />}
      {shows("education") && <Education index={sectionIndex("education")} />}
      {shows("experience") && <Experience index={sectionIndex("experience")} />}
      {shows("projects") && <Projects index={sectionIndex("projects")} />}
      {shows("certificates") && (
        <Certificates index={sectionIndex("certificates")} />
      )}
      {shows("contact") && <Contact index={sectionIndex("contact")} />}
    </main>
  );
}
