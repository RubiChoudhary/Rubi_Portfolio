import { ArrowRight, Code2, Download, Mail } from "lucide-react";
import { PERSONAL_PROFILE } from "@/data/personal";
import { Badge } from "@/components/common/Badge/Badge";
import { Button } from "@/components/common/Button/Button";
import { SocialLinks } from "@/components/common/SocialLinks/SocialLinks";

export function HeroContent() {
  return (
    <div className="hero-content">
      <Badge icon={<Code2 size={15} strokeWidth={2.2} />}>
        {PERSONAL_PROFILE.greeting}
      </Badge>

      <h1 className="heading-xl">{PERSONAL_PROFILE.name}</h1>

      <div className="hero-role">
        <span className="hero-role__bar" aria-hidden="true" />
        <span>{PERSONAL_PROFILE.role}</span>
      </div>

      <p className="heading-lg hero-headline">
        {PERSONAL_PROFILE.headlinePrefix}{" "}
        <span className="hero-highlight">
          {PERSONAL_PROFILE.headlineHighlight}
          <svg
            className="hero-highlight__underline"
            viewBox="0 0 220 14"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M3 10.5C58 4.2 152 3.2 217 8.5"
              stroke="var(--color-accent)"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.72"
            />
          </svg>
        </span>
        {PERSONAL_PROFILE.headlineSuffix}
      </p>

      <div className="hero-description space-y-3">
        <p className="body-lg">{PERSONAL_PROFILE.description}</p>
        <p className="body-md">{PERSONAL_PROFILE.secondaryDescription}</p>
      </div>

      <div className="hero-actions">
        <Button href="#projects" variant="primary">
          <span>View My Work</span>
          <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
        </Button>

        <Button
          href={PERSONAL_PROFILE.resumeUrl}
          download={PERSONAL_PROFILE.resumeFileName}
          variant="outline"
        >
          <span>Download Resume</span>
          <Download size={16} strokeWidth={2} aria-hidden="true" />
        </Button>

        <Button href="#contact" variant="outline">
          <span>Contact Me</span>
          <Mail size={16} strokeWidth={2} aria-hidden="true" />
        </Button>
      </div>

      <div className="hero-socials">
        <SocialLinks links={PERSONAL_PROFILE.socialLinks} />
      </div>
    </div>
  );
}
