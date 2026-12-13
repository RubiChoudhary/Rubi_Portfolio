import { NAVIGATION_ITEMS } from "@/data/navigation";
import { PERSONAL_PROFILE } from "@/data/personal";
import { SITE_CONFIG } from "@/lib/constants";
import { Container } from "@/components/layout/Container/Container";
import { Logo } from "@/components/common/Logo/Logo";
import { SocialLinks } from "@/components/common/SocialLinks/SocialLinks";
import "./footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__top">
          <div className="space-y-2">
            <a href="/#home" className="site-footer__brand">
              <Logo />
              <span>{PERSONAL_PROFILE.name}</span>
            </a>
            <p className="body-sm text-muted">
              {PERSONAL_PROFILE.role} · {PERSONAL_PROFILE.location}
            </p>
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            {NAVIGATION_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`/${item.href}`}
                className="site-footer__link"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <SocialLinks links={PERSONAL_PROFILE.socialLinks} />
        </div>

        <div className="site-footer__bottom">
          <p className="body-sm text-muted">
            &copy; {SITE_CONFIG.copyrightYear} {PERSONAL_PROFILE.name}. All rights reserved.
          </p>
          <p className="body-sm text-muted">
            Frontend Developer · React.js, Next.js, TypeScript &amp; WordPress
          </p>
        </div>
      </Container>
    </footer>
  );
}
