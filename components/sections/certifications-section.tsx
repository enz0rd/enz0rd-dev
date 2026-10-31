"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { Reveal } from "@/components/reveal";

export function CertificationsSection() {
  const { t } = useLanguage();

  return (
    <section id="certifications" className="portfolio-section">
      <h2 className="section-heading">{t.certifications.title}</h2>
      <ul className="certification-list">
        {t.certifications.items.map((cert, index) => (
          <li key={cert.name}>
            <Reveal delay={index * 55} className="certification-item">
              <h3>{cert.name}</h3>
              <span>{cert.issuer}</span>
              <time>{t.certifications.issuedLabel} {cert.date}</time>
              {cert.note && <p>{cert.note}</p>}
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
