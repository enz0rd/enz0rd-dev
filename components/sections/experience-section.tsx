"use client";

import { ExternalLink } from "lucide-react";

import { useLanguage } from "@/components/providers/language-provider";
import { Reveal } from "@/components/reveal";

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="portfolio-section">
      <h2 className="section-heading">{t.experience.title}</h2>
      <ol className="experience-list">
        {t.experience.items.map((item, index) => (
          <li key={`${item.company}-${item.role}-${index}`}>
            <Reveal delay={index * 55} className="experience-item">
              <h3>{item.role}</h3>
              <time>{item.period}</time>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.company}
                  <ExternalLink className="ml-1 inline size-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span>{item.company}</span>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
