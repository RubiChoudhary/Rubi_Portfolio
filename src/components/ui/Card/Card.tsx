import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hoverable?: boolean;
  variant?: "default" | "stat" | "skill" | "experience" | "project" | "education";
}

const VARIANT_CLASSES: Record<NonNullable<CardProps["variant"]>, string> = {
  default: "",
  stat: "card-stat",
  skill: "card-skill",
  experience: "card-experience",
  project: "card-project",
  education: "card-education",
};

export function Card({
  children,
  hoverable = false,
  variant = "default",
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "card",
        VARIANT_CLASSES[variant],
        hoverable && "card-hover",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
