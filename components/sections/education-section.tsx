"use client";

import { ExternalLink } from "lucide-react";

import { useLanguage } from "@/components/providers/language-provider";
import { Reveal } from "@/components/reveal";

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section id="education" className="portfolio-section">
      <h2 className="section-heading">{t.education.title}</h2>
      <ol className="education-list">
        {t.education.items.map((item, index) => (
          <li key={`${item.institution}-${item.degree}-${index}`}>
            <Reveal delay={index * 55} className="education-item">
              <h3>{item.degree}</h3>
              <time>{item.period}</time>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.institution}
                  <ExternalLink className="ml-1 inline size-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span>{item.institution}</span>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
