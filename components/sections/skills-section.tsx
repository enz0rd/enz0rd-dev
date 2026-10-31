"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { Reveal } from "@/components/reveal";
import { SKILLS } from "@/lib/content";

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="portfolio-section">
      <h2 className="section-heading">{t.skills.title}</h2>
      <ul className="skills-list">
        {SKILLS.map((skill, index) => (
          <li key={skill.name}>
            <Reveal delay={index * 35}>
              <span className="skill-name">{skill.name}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
