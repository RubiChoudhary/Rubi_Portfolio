import { Cpu } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { Section } from "@/components/ui/Section/Section";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { SkillCategoryCard } from "@/features/skills/components/SkillCategoryCard";
import "./skills.css";

export function Skills() {
  return (
    <Section id="skills" ariaLabelledBy="skills-heading">
      <SectionHeading
        id="skills-heading"
        badge="Technical Skills"
        badgeIcon={<Cpu size={15} strokeWidth={2.2} />}
        title="Core Frontend Technologies & Tools"
        subtitle="Practical experience across React.js, Next.js, JavaScript, TypeScript, REST API integration, responsive CSS, and WordPress development."
      />

      <div className="skills-grid">
        {SKILL_CATEGORIES.map((category) => (
          <SkillCategoryCard key={category.id} category={category} />
        ))}
      </div>
    </Section>
  );
}
