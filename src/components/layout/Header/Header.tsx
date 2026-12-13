"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { NAVIGATION_ITEMS } from "@/data/navigation";
import { PERSONAL_PROFILE } from "@/data/personal";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container/Container";
import { Logo } from "@/components/common/Logo/Logo";
import { Button } from "@/components/common/Button/Button";
import { ThemeToggle } from "@/components/common/ThemeToggle/ThemeToggle";
import "./header.css";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useActiveSection("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);
  const resolveHref = (hashHref: string) => (isHome ? hashHref : `/${hashHref}`);

  return (
    <header
      className={cn("site-header", isScrolled && "site-header--scrolled")}
    >
      <Container className="site-header__inner">
        <a
          href={resolveHref("#home")}
          className="site-header__brand"
          onClick={closeMenu}
        >
          <Logo />
          <span>{PERSONAL_PROFILE.name}</span>
        </a>

        <nav className="site-header__nav" aria-label="Primary navigation">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive =
              (isHome && activeSection === item.id) ||
              (!isHome && pathname.startsWith("/projects") && item.id === "projects");
            return (
              <a
                key={item.id}
                href={resolveHref(item.href)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "site-header__link",
                  isActive && "site-header__link--active"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />

          <Button
            href={PERSONAL_PROFILE.resumeUrl}
            download={PERSONAL_PROFILE.resumeFileName}
            variant="dark"
            className="site-header__resume-desktop"
          >
            <span>Download Resume</span>
            <Download size={16} strokeWidth={2.2} aria-hidden="true" />
          </Button>

          <button
            type="button"
            className="btn-icon site-header__menu-btn"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {mobileMenuOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="site-header__mobile-panel"
        >
          <nav aria-label="Mobile navigation">
            <ul className="site-header__mobile-list">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive =
                  (isHome && activeSection === item.id) ||
                  (!isHome && pathname.startsWith("/projects") && item.id === "projects");
                return (
                  <li key={item.id}>
                    <a
                      href={resolveHref(item.href)}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "site-header__mobile-link",
                        isActive && "site-header__mobile-link--active"
                      )}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="site-header__mobile-cta">
              <Button
                href={PERSONAL_PROFILE.resumeUrl}
                download={PERSONAL_PROFILE.resumeFileName}
                variant="dark"
                className="w-full"
                onClick={closeMenu}
              >
                <span>Download Resume</span>
                <Download size={16} strokeWidth={2.2} aria-hidden="true" />
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
