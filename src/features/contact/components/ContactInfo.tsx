"use client";

import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { PERSONAL_PROFILE } from "@/data/personal";
import { Card } from "@/components/ui/Card/Card";
import { IconBox } from "@/components/common/IconBox/IconBox";
import { Badge } from "@/components/common/Badge/Badge";

export function ContactInfo() {
  const [copied, setCopied] = useState(false);
  const github = PERSONAL_PROFILE.socialLinks.find((s) => s.name === "GitHub");
  const linkedin = PERSONAL_PROFILE.socialLinks.find((s) => s.name === "LinkedIn");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="contact-info-list">
      <Card className="space-y-4">
        <Badge>{PERSONAL_PROFILE.availability}</Badge>
        <h3>Let&apos;s Build Something Great Together.</h3>
        <p className="body-md">
          I am interested in frontend development opportunities where I can
          contribute to building responsive, maintainable and user-focused web
          applications.
        </p>
        <div className="flex items-center gap-2 text-muted body-sm">
          <MapPin size={16} strokeWidth={2} aria-hidden="true" />
          <span>{PERSONAL_PROFILE.location}</span>
        </div>
      </Card>

      <Card hoverable className="contact-channel">
        <IconBox>
          <Mail size={20} strokeWidth={2} />
        </IconBox>
        <div className="flex-1 min-w-0">
          <p className="contact-channel__label">Email</p>
          <a
            href={`mailto:${PERSONAL_PROFILE.email}`}
            className="contact-channel__value block"
          >
            {PERSONAL_PROFILE.email}
          </a>
        </div>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="btn-icon"
          aria-label="Copy email address"
          title="Copy email address"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </Card>

      <a href={PERSONAL_PROFILE.phoneHref} className="block">
        <Card hoverable className="contact-channel">
          <IconBox>
            <Phone size={20} strokeWidth={2} />
          </IconBox>
          <div>
            <p className="contact-channel__label">Phone</p>
            <p className="contact-channel__value">{PERSONAL_PROFILE.phone}</p>
          </div>
        </Card>
      </a>

      {linkedin ? (
        <a
          href={linkedin.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <Card hoverable className="contact-channel">
            <IconBox>
              <Linkedin size={20} strokeWidth={2} />
            </IconBox>
            <div>
              <p className="contact-channel__label">LinkedIn</p>
              <p className="contact-channel__value">
                linkedin.com/in/rubi-choudhary
              </p>
            </div>
          </Card>
        </a>
      ) : null}

      {github ? (
        <a
          href={github.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <Card hoverable className="contact-channel">
            <IconBox>
              <Github size={20} strokeWidth={2} />
            </IconBox>
            <div>
              <p className="contact-channel__label">GitHub</p>
              <p className="contact-channel__value">github.com/RubiChoudhary</p>
            </div>
          </Card>
        </a>
      ) : null}
    </div>
  );
}
