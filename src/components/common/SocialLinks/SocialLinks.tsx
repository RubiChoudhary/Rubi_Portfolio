import { Github, Linkedin, Mail } from "lucide-react";
import type { SocialLink } from "@/types";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
}

function renderSocialIcon(name: SocialLink["name"]) {
  switch (name) {
    case "GitHub":
      return <Github size={18} strokeWidth={2} />;
    case "LinkedIn":
      return <Linkedin size={18} strokeWidth={2} />;
    case "Email":
      return <Mail size={18} strokeWidth={2} />;
  }
}

export function SocialLinks({ links, className }: SocialLinksProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {links.map((item) => {
        const isExternal = item.href.startsWith("http");
        return (
          <a
            key={item.name}
            href={item.href}
            aria-label={item.label}
            title={item.name}
            className="btn-social"
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
          >
            {renderSocialIcon(item.name)}
          </a>
        );
      })}
    </div>
  );
}
