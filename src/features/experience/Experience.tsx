import { Briefcase } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { Section } from "@/components/ui/Section/Section";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { ExperienceItemCard } from "@/features/experience/components/ExperienceItemCard";
import "./experience.css";

export function Experience() {
  return (
    <Section id="experience" alternate ariaLabelledBy="experience-heading">
      <SectionHeading
        id="experience-heading"
        badge="Employment History"
        badgeIcon={<Briefcase size={15} strokeWidth={2.2} />}
        title="Professional Experience"
        subtitle="3 years of hands-on experience building React.js, Next.js, and WordPress websites and web applications."
      />

      <div className="experience-timeline">
        {EXPERIENCE_ITEMS.map((item) => (
          <ExperienceItemCard key={item.id} item={item} />
        ))}
      </div>
    </Section>
  );
}
