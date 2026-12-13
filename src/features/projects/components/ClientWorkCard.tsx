import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { ClientWorkItem } from "@/types";
import { Card } from "@/components/ui/Card/Card";
import { Badge } from "@/components/common/Badge/Badge";

interface ClientWorkCardProps {
  item: ClientWorkItem;
}

export function ClientWorkCard({ item }: ClientWorkCardProps) {
  return (
    <Card variant="project" hoverable>
      <div className="project-card__media">
        <Image
          src={item.thumbnail}
          alt={item.thumbnailAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="project-card__img"
        />
        <Badge className="project-card__category">{item.category}</Badge>
      </div>

      <div className="client-card__body">
        <h3>{item.name}</h3>
        <p className="body-sm">{item.note}</p>

        <div className="client-card__footer">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__link"
          >
            <span>Visit Live Website</span>
            <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </Card>
  );
}
