import { experience } from "@/data/portfolio";
import { Section } from "@/components/section";
import { Timeline } from "@/components/timeline";

export function Experience({ index }: { index: string }) {
  return (
    <Section
      id="experience"
      index={index}
      kicker="Work & OJT"
      title="Experience"
    >
      <Timeline entries={experience} />
    </Section>
  );
}
