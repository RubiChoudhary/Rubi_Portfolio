import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { SectionId } from "@/types";
import { Container } from "@/components/layout/Container/Container";

interface SectionProps {
  id: SectionId;
  children: ReactNode;
  alternate?: boolean;
  className?: string;
  containerClassName?: string;
  ariaLabelledBy?: string;
}

export function Section({
  id,
  children,
  alternate = false,
  className,
  containerClassName,
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn("section", alternate && "section-alt", className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
