"use client";

import { useEffect, useState } from "react";
import { SECTION_IDS } from "@/lib/constants";
import type { SectionId } from "@/types";

export function useActiveSection(defaultSection: SectionId = "home"): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(defaultSection);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      let current: SectionId = "home";
      for (const section of sections) {
        if (section.offsetTop <= scrollPosition) {
          current = section.id as SectionId;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return activeSection;
}
