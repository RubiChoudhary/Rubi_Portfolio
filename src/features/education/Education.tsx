import { BookOpen } from "lucide-react";
import { EDUCATION_ITEMS } from "@/data/education";
import { Section } from "@/components/ui/Section/Section";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { EducationCard } from "@/features/education/components/EducationCard";
import "./education.css";

export function Education() {
  return (
    <Section id="education" ariaLabelledBy="education-heading">
      <SectionHeading
        id="education-heading"
        badge="Academic Background"
        badgeIcon={<BookOpen size={15} strokeWidth={2.2} />}
        title="Education"
        subtitle="Computer Science and Engineering degree foundation supporting frontend software development."
      />

      <div className="grid-2">
        {EDUCATION_ITEMS.map((item) => (
          <EducationCard key={item.id} item={item} />
        ))}
      </div>
    </Section>
  );
}
