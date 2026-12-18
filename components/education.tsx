import { education } from "@/data/portfolio";
import { Section } from "@/components/section";
import { Timeline } from "@/components/timeline";

export function Education({ index }: { index: string }) {
  return (
    <Section id="education" index={index} kicker="Learning" title="Education">
      <Timeline entries={education} />
    </Section>
  );
}
