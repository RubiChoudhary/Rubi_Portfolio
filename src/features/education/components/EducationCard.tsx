import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import type { EducationItem } from "@/types";
import { Card } from "@/components/ui/Card/Card";
import { IconBox } from "@/components/common/IconBox/IconBox";
import { Badge } from "@/components/common/Badge/Badge";

interface EducationCardProps {
  item: EducationItem;
}

export function EducationCard({ item }: EducationCardProps) {
  return (
    <Card variant="education" hoverable>
      <div className="education-card__top">
        <div className="education-card__identity">
          <IconBox size="lg">
            <GraduationCap size={24} strokeWidth={2} />
          </IconBox>
          <div className="space-y-1">
            <h3>{item.degree}</h3>
            <p className="body-sm">{item.field}</p>
            <p className="body-sm font-semibold">{item.institution}</p>
          </div>
        </div>

        {item.badge ? <Badge>{item.badge}</Badge> : null}
      </div>

      <div className="education-card__meta">
        <span className="education-card__meta-item">
          <Calendar size={14} strokeWidth={2} aria-hidden="true" />
          <span>{item.duration}</span>
        </span>

        {item.location ? (
          <span className="education-card__meta-item">
            <MapPin size={14} strokeWidth={2} aria-hidden="true" />
            <span>{item.location}</span>
          </span>
        ) : null}

        {item.score ? (
          <span className="education-card__meta-item">
            <Award size={14} strokeWidth={2} aria-hidden="true" />
            <span>{item.score}</span>
          </span>
        ) : null}
      </div>
    </Card>
  );
}
