"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { ContactButton } from "@/components/contact-button";

const SECTIONS = [
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "education", key: "education" },
  { id: "skills", key: "skills" },
] as const;

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="site-header page-gutter">
      <div className="site-header__inner">
        <a href="#home" className="site-mark">
          enz0rd
        </a>
        <nav className="site-nav" aria-label={t.nav.label}>
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
            >
              {t.nav[section.key]}
            </a>
          ))}
        </nav>
        <div className="site-header__actions">
          <LanguageToggle />
          <ThemeToggle />
          <ContactButton />
        </div>
      </div>
    </header>
  );
}
