"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { ContactButton } from "@/components/contact-button";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="home" className="hero-section page-gutter">
      <h1 className="hero-name">enz0rd</h1>
      <div className="hero-meta">
        <p className="hero-role">Enzo Rossi Daltoé · {t.hero.role}</p>
        <div className="hero-location flex items-center gap-2">
          <span>{t.hero.location}</span>
        </div>
      </div>
      <div className="hero-lower">
        <p className="hero-bio">{t.hero.bio}</p>
        <div className="hero-actions">
          <a className="hero-project-link" href="#projects">
            {t.hero.ctaProjects}
          </a>
          <ContactButton />
        </div>
      </div>
    </section>
  );
}
