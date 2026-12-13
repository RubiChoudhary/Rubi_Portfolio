import { Calendar } from "lucide-react";
import type { ExperienceItem } from "@/types";
import { Card } from "@/components/ui/Card/Card";
import { Tag } from "@/components/ui/Tag/Tag";
import { Badge } from "@/components/common/Badge/Badge";

interface ExperienceItemCardProps {
  item: ExperienceItem;
}

export function ExperienceItemCard({ item }: ExperienceItemCardProps) {
  return (
    <article className="experience-item">
      <span className="experience-item__marker" aria-hidden="true" />
      <Card variant="experience" hoverable>
        <div className="experience-item__header">
          <div>
            <h3>{item.role}</h3>
            <p className="experience-item__company">
              {item.company} · {item.employmentType}
            </p>
          </div>

          <div className="experience-item__meta">
            <Badge icon={<Calendar size={14} strokeWidth={2} />}>
              {item.duration}
            </Badge>
          </div>
        </div>

        <ul className="experience-item__list">
          {item.responsibilities.map((responsibility, idx) => (
            <li key={idx}>{responsibility}</li>
          ))}
        </ul>

        <div className="experience-item__tech">
          {item.technologies.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      </Card>
    </article>
  );
}
