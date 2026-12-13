import {
  Blocks,
  Bug,
  Gauge,
  GitBranch,
  Globe,
  Layers,
  MonitorSmartphone,
  Plug,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { ENGINEERING_PRACTICES } from "@/data/quality";
import type { EngineeringPractice } from "@/types";
import { Section } from "@/components/ui/Section/Section";
import { Card } from "@/components/ui/Card/Card";
import { IconBox } from "@/components/common/IconBox/IconBox";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import "./quality.css";

function renderPracticeIcon(icon: EngineeringPractice["icon"]) {
  switch (icon) {
    case "blocks":
      return <Blocks size={20} strokeWidth={2} />;
    case "monitor":
      return <MonitorSmartphone size={20} strokeWidth={2} />;
    case "plug":
      return <Plug size={20} strokeWidth={2} />;
    case "refresh":
      return <RefreshCw size={20} strokeWidth={2} />;
    case "layers":
      return <Layers size={20} strokeWidth={2} />;
    case "git":
      return <GitBranch size={20} strokeWidth={2} />;
    case "bug":
      return <Bug size={20} strokeWidth={2} />;
    case "globe":
      return <Globe size={20} strokeWidth={2} />;
    case "wrench":
      return <Wrench size={20} strokeWidth={2} />;
    case "gauge":
      return <Gauge size={20} strokeWidth={2} />;
  }
}

export function EngineeringQuality() {
  return (
    <Section id="quality" alternate ariaLabelledBy="quality-heading">
      <SectionHeading
        id="quality-heading"
        badge="Engineering Quality"
        badgeIcon={<ShieldCheck size={15} strokeWidth={2.2} />}
        title="Frontend Development Practices"
        subtitle="How I structure React and Next.js interfaces, integrate REST APIs, and maintain reliable cross-browser websites."
      />

      <div className="quality-grid">
        {ENGINEERING_PRACTICES.map((practice) => (
          <Card key={practice.id} hoverable className="quality-card">
            <IconBox>{renderPracticeIcon(practice.icon)}</IconBox>
            <div className="quality-card__body">
              <h3>{practice.title}</h3>
              <p className="body-sm">{practice.description}</p>
              <p className="quality-card__example">{practice.exampleRef}</p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
