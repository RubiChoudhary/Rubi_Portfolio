import { Cpu, Database, Globe, Layers, Layout, Plug, Wrench } from "lucide-react";
import type { SkillCategory } from "@/types";
import { Card } from "@/components/ui/Card/Card";
import { Tag } from "@/components/ui/Tag/Tag";
import { IconBox } from "@/components/common/IconBox/IconBox";

interface SkillCategoryCardProps {
  category: SkillCategory;
}

function renderCategoryIcon(icon: SkillCategory["icon"]) {
  switch (icon) {
    case "layout":
      return <Layout size={20} strokeWidth={2} />;
    case "layers":
      return <Layers size={20} strokeWidth={2} />;
    case "cpu":
      return <Cpu size={20} strokeWidth={2} />;
    case "plug":
      return <Plug size={20} strokeWidth={2} />;
    case "globe":
      return <Globe size={20} strokeWidth={2} />;
    case "wrench":
      return <Wrench size={20} strokeWidth={2} />;
    case "database":
      return <Database size={20} strokeWidth={2} />;
  }
}

export function SkillCategoryCard({ category }: SkillCategoryCardProps) {
  return (
    <Card variant="skill" hoverable>
      <div className="skill-card__header">
        <IconBox>{renderCategoryIcon(category.icon)}</IconBox>
        <div className="space-y-1">
          <h3>{category.title}</h3>
          <p className="body-sm">{category.description}</p>
        </div>
      </div>

      <ul className="skill-card__list">
        {category.skills.map((skill) => (
          <li key={skill.name}>
            <Tag>
              <span className="skill-card__dot" aria-hidden="true" />
              <span>{skill.name}</span>
            </Tag>
          </li>
        ))}
      </ul>
    </Card>
  );
}
