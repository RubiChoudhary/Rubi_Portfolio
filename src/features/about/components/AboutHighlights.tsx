import { Boxes, Code2, Globe, MonitorSmartphone, Plug, Wrench } from "lucide-react";
import { PERSONAL_PROFILE } from "@/data/personal";
import type { PersonalProfile } from "@/types";
import { Card } from "@/components/ui/Card/Card";
import { IconBox } from "@/components/common/IconBox/IconBox";

type StrengthIcon = PersonalProfile["about"]["strengths"][number]["icon"];

function renderStrengthIcon(icon: StrengthIcon) {
  switch (icon) {
    case "blocks":
      return <Boxes size={20} strokeWidth={2} />;
    case "monitor":
      return <MonitorSmartphone size={20} strokeWidth={2} />;
    case "plug":
      return <Plug size={20} strokeWidth={2} />;
    case "code":
      return <Code2 size={20} strokeWidth={2} />;
    case "globe":
      return <Globe size={20} strokeWidth={2} />;
    case "wrench":
      return <Wrench size={20} strokeWidth={2} />;
  }
}

export function AboutHighlights() {
  return (
    <div className="about-highlights">
      {PERSONAL_PROFILE.about.strengths.map((item) => (
        <Card key={item.title} hoverable className="about-highlight-card">
          <IconBox>{renderStrengthIcon(item.icon)}</IconBox>
          <h3>{item.title}</h3>
          <p className="body-sm">{item.description}</p>
        </Card>
      ))}
    </div>
  );
}
