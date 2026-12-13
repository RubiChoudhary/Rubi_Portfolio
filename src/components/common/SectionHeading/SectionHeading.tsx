import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/common/Badge/Badge";

interface SectionHeadingProps {
  id?: string;
  badge?: string;
  badgeIcon?: ReactNode;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  id,
  badge,
  badgeIcon,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "section-header",
        align === "center" && "text-center",
        className
      )}
    >
      {badge ? <Badge icon={badgeIcon}>{badge}</Badge> : null}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </div>
  );
}
