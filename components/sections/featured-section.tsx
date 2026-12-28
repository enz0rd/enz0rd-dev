"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";

import { useLanguage } from "@/components/providers/language-provider";
import { MesaPulseVisual } from "@/components/sections/mesapulse-visual";
import type { FeaturedKey, FeaturedProject } from "@/lib/content";

/** Drives `--p` (0 to 1) on every `.feature` from how far its sticky stage has travelled. */
function useChapterProgress(ref: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const chapters = Array.from(root.querySelectorAll<HTMLElement>(".feature"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (still.matches) {
      chapters.forEach((c) => c.style.setProperty("--p", "1"));
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const c of chapters) {
        const r = c.getBoundingClientRect();
        if (r.bottom < -vh || r.top > 2 * vh) continue;
        const travel = Math.max(r.height - vh, 1);
        const p = Math.min(1, Math.max(0, -r.top / travel));
        c.style.setProperty("--p", p.toFixed(4));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}

/* MoniTrip: routes leave Florianopolis and are traced by the scroll. No prices, by brand rule. */
const ROUTES = [
  "M168 196 C 150 120, 215 78, 262 92",
  "M168 196 C 230 170, 300 150, 336 168",
  "M168 196 C 120 150, 78 150, 62 118",
  "M168 196 C 190 240, 250 262, 292 238",
];
const ROUTE_ENDS: [number, number][] = [
  [262, 92],
  [336, 168],
  [62, 118],
  [292, 238],
];

function MonitripVisual({ labels }: { labels: string[] }) {
  return (
    <svg viewBox="0 0 400 300" className="viz viz-trip" role="presentation">
      <circle className="viz-trip__globe" cx="200" cy="150" r="128" />
      <ellipse className="viz-trip__line" cx="200" cy="150" rx="128" ry="46" />
      <ellipse className="viz-trip__line" cx="200" cy="150" rx="60" ry="128" />
      <line className="viz-trip__line" x1="72" y1="150" x2="328" y2="150" />
      {ROUTES.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          className="viz-trip__route"
          style={{ "--s": 0.08 + i * 0.17 } as React.CSSProperties}
        />
      ))}
      {ROUTE_ENDS.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="4"
          className="viz-trip__end"
          style={{ "--s": 0.2 + i * 0.17 } as React.CSSProperties}
        />
      ))}
      <circle className="viz-trip__origin" cx="168" cy="196" r="5" />
      <text className="viz-trip__label" x="178" y="214">
        {labels[0]}
      </text>
      <text className="viz-trip__label viz-trip__label--open" x="200" y="286" textAnchor="middle">
        {labels[1]}
      </text>
    </svg>
  );
}

/* cskills: a scan line walks the files and the score meter fills as signals are flagged. */
function CskillsVisual({ labels }: { labels: string[] }) {
  const rows = [0.5, 0.82, 0.36, 0.66, 0.9, 0.44, 0.74];
  const flagged = new Set([1, 4, 5]);
  return (
    <div className="viz viz-skills" role="presentation">
      <div className="viz-skills__head">
        <span>{labels[1]}</span>
        <span className="viz-skills__meter">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} style={{ "--s": 0.12 + i * 0.16 } as React.CSSProperties} />
          ))}
        </span>
      </div>
      <div className="viz-skills__rows">
        {rows.map((w, i) => (
          <div
            key={i}
            className="viz-skills__row"
            data-flag={flagged.has(i) || undefined}
            style={{ "--at": (i + 0.5) / rows.length, "--w": w } as React.CSSProperties}
          >
            <b />
            <u />
          </div>
        ))}
        <div className="viz-skills__scan" />
      </div>
      <span className="viz-skills__caption">{labels[0]}</span>
    </div>
  );
}

/* Notchly: the notch opens from the top edge and the waveform moves with the scroll. */
function NotchlyVisual({ labels }: { labels: string[] }) {
  return (
    <div className="viz viz-notch" role="presentation">
      <div className="viz-notch__screen">
        <div className="viz-notch__pill">
          <span className="viz-notch__dot" />
          <span className="viz-notch__wave">
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </span>
          <span className="viz-notch__text">{labels[0]}</span>
        </div>
      </div>
    </div>
  );
}

/* Project Ars: shapes are drawn on an artboard wider than the frame, panned by the scroll. */
function ArsVisual({ labels }: { labels: string[] }) {
  return (
    <div className="viz viz-ars" role="presentation">
      <div className="viz-ars__frame">
        <svg viewBox="0 0 640 300" className="viz-ars__board">
          <rect className="viz-ars__shape" x="40" y="60" width="150" height="150" rx="14" pathLength={1} style={{ "--s": 0.05 } as React.CSSProperties} />
          <circle className="viz-ars__shape" cx="300" cy="135" r="72" pathLength={1} style={{ "--s": 0.25 } as React.CSSProperties} />
          <path className="viz-ars__shape viz-ars__shape--accent" d="M400 210 C 440 40, 520 40, 560 150 S 600 230, 610 120" pathLength={1} style={{ "--s": 0.45 } as React.CSSProperties} />
          <g className="viz-ars__select" style={{ "--s": 0.7 } as React.CSSProperties}>
            <rect x="228" y="63" width="144" height="144" />
            {[
              [228, 63],
              [372, 63],
              [228, 207],
              [372, 207],
            ].map(([x, y]) => (
              <rect key={`${x}${y}`} className="viz-ars__handle" x={x - 4} y={y - 4} width="8" height="8" />
            ))}
          </g>
        </svg>
      </div>
      <div className="viz-ars__chips">
        {labels.map((l, i) => (
          <span key={l} style={{ "--s": 0.3 + i * 0.25 } as React.CSSProperties}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

/* quickurl: the long link is swallowed from the right while the short one takes its place. */
function QuickurlVisual({ labels }: { labels: string[] }) {
  return (
    <div className="viz viz-url" role="presentation">
      <div className="viz-url__long">
        <span>{labels[0]}</span>
      </div>
      <div className="viz-url__short">
        <span>{labels[1]}</span>
      </div>
    </div>
  );
}

function Visual({ item }: { item: FeaturedProject }) {
  const map: Record<FeaturedKey, React.ReactNode> = {
    mesapulse: <MesaPulseVisual labels={item.visual} />,
    monitrip: <MonitripVisual labels={item.visual} />,
    cskills: <CskillsVisual labels={item.visual} />,
    notchly: <NotchlyVisual labels={item.visual} />,
    ars: <ArsVisual labels={item.visual} />,
    quickurl: <QuickurlVisual labels={item.visual} />,
  };
  return map[item.key];
}

export function FeaturedSection() {
  const { t } = useLanguage();
  const ref = React.useRef<HTMLElement>(null);
  useChapterProgress(ref);

  return (
    <section id="featured" ref={ref} className="portfolio-section featured-section">
      <div className="featured-section__intro page-gutter">
        <h2 className="section-heading">{t.featured.title}</h2>
        <p className="projects-section__note">{t.featured.note}</p>
      </div>
      {t.featured.items.map((item, index) => (
        <article
          key={item.key}
          className="feature"
          data-key={item.key}
          data-side={index % 2 === 0 ? "left" : "right"}
        >
          <div className="feature__stage page-gutter">
            <div className="feature__copy">
              <h3>{item.name}</h3>
              <p className="feature__lead">{item.headline}</p>
              <p className="feature__text">{item.description}</p>
              <div className="feature__tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a className="feature__link" href={item.href} target="_blank" rel="noopener noreferrer">
                {t.featured.visitLabel}
                <span className="sr-only"> {item.name}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <div className="feature__visual" aria-hidden="true">
              <Visual item={item} />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
