import { Briefcase, Code2, Layers } from "lucide-react";
import { PERSONAL_PROFILE } from "@/data/personal";
import type { HeroStat } from "@/types";
import { Card } from "@/components/ui/Card/Card";
import { IconBox } from "@/components/common/IconBox/IconBox";

function renderStatIcon(icon: HeroStat["icon"]) {
  switch (icon) {
    case "briefcase":
      return <Briefcase size={20} strokeWidth={2} />;
    case "layers":
      return <Layers size={20} strokeWidth={2} />;
    case "code":
      return <Code2 size={20} strokeWidth={2} />;
  }
}

export function HeroStats() {
  return (
    <div className="hero-stats" aria-label="Career highlights">
      {PERSONAL_PROFILE.stats.map((stat) => (
        <Card key={stat.id} variant="stat" hoverable>
          <IconBox>{renderStatIcon(stat.icon)}</IconBox>
          <div>
            <p className="hero-stat__value">{stat.value}</p>
            <p className="hero-stat__label">{stat.label}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
