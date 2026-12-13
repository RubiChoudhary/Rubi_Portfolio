import { User } from "lucide-react";
import { PERSONAL_PROFILE } from "@/data/personal";
import { Section } from "@/components/ui/Section/Section";
import { Card } from "@/components/ui/Card/Card";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { AboutHighlights } from "@/features/about/components/AboutHighlights";
import "./about.css";

export function About() {
  const { about } = PERSONAL_PROFILE;

  return (
    <Section id="about" alternate ariaLabelledBy="about-heading">
      <SectionHeading
        id="about-heading"
        badge={about.badge}
        badgeIcon={<User size={15} strokeWidth={2.2} />}
        title={about.title}
        subtitle={about.subtitle}
        align="left"
      />

      <div className="about-grid">
        <Card className="about-story">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className={index === 0 ? "heading-sm" : "body-md"}>
              {paragraph}
            </p>
          ))}

          <div className="about-facts">
            {about.quickFacts.map((fact) => (
              <div key={fact.label}>
                <p className="about-fact__label">{fact.label}</p>
                <p className="about-fact__value">{fact.value}</p>
              </div>
            ))}
          </div>
        </Card>

        <AboutHighlights />
      </div>
    </Section>
  );
}
