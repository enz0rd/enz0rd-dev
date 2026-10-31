"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { useLanguage } from "@/components/providers/language-provider";
import { Reveal } from "@/components/reveal";

export function ProjectsSection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = t.projects.items[activeIndex];

  return (
    <section id="projects" className="portfolio-section projects-section page-gutter">
      <div className="projects-section__intro">
        <h2 className="section-heading">{t.projects.title}</h2>
        <p className="projects-section__note">{t.projects.note}</p>
      </div>
      <div className="projects-explorer">
        <div className="project-list" role="group" aria-label={t.projects.title}>
          {t.projects.items.map((project, index) => (
            <Reveal key={project.name} delay={index * 45}>
              <button
                type="button"
                className="project-choice"
                aria-pressed={activeIndex === index}
                onPointerEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <span>{project.name}</span>
                <ArrowDownRight className="project-choice__arrow size-5" aria-hidden="true" />
              </button>
            </Reveal>
          ))}
        </div>
        <article className="project-detail" aria-live="polite">
          <div className="project-detail__content" key={activeProject.name}>
            <span className="text-sm text-muted-foreground">{t.projects.selectedLabel}</span>
            <h3>{activeProject.name}</h3>
            <p>{activeProject.description}</p>
            {activeProject.tags.length > 0 && (
              <div className="project-detail__tags">
                {activeProject.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            )}
          </div>
          <div className="project-detail__footer">
            <a href={activeProject.href} target="_blank" rel="noopener noreferrer">
              {t.projects.visitLabel}
              <span className="sr-only">{activeProject.name}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
