import { Container } from "@/components/layout/Container/Container";
import { HeroContent } from "@/features/hero/components/HeroContent";
import { HeroVisual } from "@/features/hero/components/HeroVisual";
import { HeroStats } from "@/features/hero/components/HeroStats";
import "./hero.css";

export function Hero() {
  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      {/* Soft cream geometric wave accents in background */}
      <div className="hero-bg-waves" aria-hidden="true">
        <svg viewBox="0 0 1440 720" fill="none" preserveAspectRatio="none">
          <path
            d="M980 0C1080 140 1280 180 1440 110V0H980Z"
            fill="var(--color-hero-wave)"
          />
          <path
            d="M520 720C740 620 960 660 1190 540C1320 472 1390 420 1440 370V720H520Z"
            fill="var(--color-hero-wave)"
          />
        </svg>
      </div>

      <Container className="hero-container">
        <div className="hero-grid">
          <HeroContent />
          <HeroVisual />
        </div>
        <HeroStats />
      </Container>
    </section>
  );
}
