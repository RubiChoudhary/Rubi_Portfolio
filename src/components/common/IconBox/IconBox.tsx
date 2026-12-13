import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface IconBoxProps {
  children: ReactNode;
  size?: "md" | "lg";
  className?: string;
}

export function IconBox({ children, size = "md", className }: IconBoxProps) {
  return (
    <span
      className={cn("icon-box", size === "lg" && "icon-box-lg", className)}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
