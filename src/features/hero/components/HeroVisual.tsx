import Image from "next/image";
import { UserRound } from "lucide-react";
import { PERSONAL_PROFILE } from "@/data/personal";
import { TechFloatingIcons } from "@/features/hero/components/TechFloatingIcons";

export function HeroVisual() {
  const { portraitPlaceholder, name } = PERSONAL_PROFILE;
  const hasPortraitImage = Boolean(portraitPlaceholder.imageSrc);

  return (
    <div className="hero-visual">
      <div className="hero-visual__stage">
        {hasPortraitImage && portraitPlaceholder.imageSrc ? (
          <div className="hero-portrait-artwork">
            <Image
              src={portraitPlaceholder.imageSrc}
              alt={`${name} — ${PERSONAL_PROFILE.role}`}
              fill
              priority
              sizes="(max-width: 768px) 90vw, 480px"
              className="hero-portrait-artwork__img"
            />
          </div>
        ) : (
          <>
            {/* Golden organic backdrop shape for placeholder state */}
            <div className="hero-visual__blob" aria-hidden="true">
              <svg viewBox="0 0 380 410" fill="none">
                <path
                  d="M72 86C136 22 252 4 316 58C380 112 378 242 330 326C282 410 158 418 78 368C-2 318 -14 174 72 86Z"
                  fill="var(--color-hero-blob)"
                />
              </svg>
            </div>

            {/* Small golden decorative accent strokes */}
            <svg
              className="hero-visual__strokes"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 34L6 20M25 27L21 10M35 33L42 22"
                stroke="var(--color-accent)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="hero-portrait-frame">
              <div className="hero-portrait-placeholder">
                <div
                  className="hero-portrait-placeholder__avatar"
                  aria-hidden="true"
                >
                  <UserRound size={48} strokeWidth={1.6} />
                </div>
                <div className="hero-portrait-placeholder__meta">
                  <span className="badge">{portraitPlaceholder.initials}</span>
                  <p className="hero-portrait-placeholder__title">
                    {portraitPlaceholder.label}
                  </p>
                  <p className="hero-portrait-placeholder__hint">
                    {portraitPlaceholder.helperText}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Floating technology cards along curved arc */}
        <TechFloatingIcons />
      </div>
    </div>
  );
}
