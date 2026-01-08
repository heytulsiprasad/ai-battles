"use client";

import { useEffect, useState, useRef, ReactNode } from "react";

// ═══════════════════════════════════════════════════════════════════════════
// READING PROGRESS INDICATOR
// ═══════════════════════════════════════════════════════════════════════════

function ProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(scrollProgress);
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return <div className="progress-bar" style={{ width: `${progress}%` }} />;
}

// ═══════════════════════════════════════════════════════════════════════════
// CHARACTER-BY-CHARACTER REVEAL
// ═══════════════════════════════════════════════════════════════════════════

function CharReveal({
  children,
  className = "",
  delay = 0
}: {
  children: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const chars = children.split("");

  return (
    <span ref={ref} className={`char-reveal ${className}`}>
      {chars.map((char, i) => (
        <span
          key={i}
          className="char"
          style={{
            animationDelay: isVisible ? `${delay + i * 0.025}s` : "0s",
            animationPlayState: isVisible ? "running" : "paused",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// LINE REVEAL (for paragraphs)
// ═══════════════════════════════════════════════════════════════════════════

function LineReveal({
  children,
  className = "",
  delay = 0
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`line-reveal ${className}`}
      style={{
        animationDelay: `${delay}s`,
        animationPlayState: isVisible ? "running" : "paused",
      }}
    >
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION NUMBER
// ═══════════════════════════════════════════════════════════════════════════

function SectionNumber({ number }: { number: string }) {
  return <span className="section-number">{number}</span>;
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════════════════════════

export default function Home() {
  return (
    <>
      <ProgressBar />

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 01 — HERO
          ───────────────────────────────────────────────────────────────────── */}
      <section className="section">
        <SectionNumber number="01" />
        <div className="grid-container">
          <div className="col-span-full">
            <h1 className="text-hero">
              <CharReveal>TYPE</CharReveal>
              <br />
              <CharReveal delay={0.3}>IS</CharReveal>
              <br />
              <CharReveal delay={0.5}>FORM</CharReveal>
            </h1>
          </div>
          <div className="col-span-4 col-start-7 mt-xl">
            <LineReveal delay={1}>
              <p className="text-body">
                The written word is both message and medium. In the Swiss
                tradition, typography is not decoration—it is the architecture
                of thought made visible.
              </p>
            </LineReveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 02 — MANIFESTO
          ───────────────────────────────────────────────────────────────────── */}
      <section className="section section--inverted">
        <SectionNumber number="02" />
        <div className="grid-container">
          <div className="col-span-8">
            <LineReveal>
              <p className="text-caption mb-md">Manifesto</p>
            </LineReveal>
            <h2 className="text-display">
              <CharReveal>Content precedes design.</CharReveal>
            </h2>
            <LineReveal delay={0.8}>
              <h2 className="text-display weight-200 mt-sm">
                Design without content is not design, it is decoration.
              </h2>
            </LineReveal>
          </div>
        </div>
        <div className="grid-container mt-xl">
          <div className="col-span-full">
            <div className="rule rule--heavy" />
          </div>
        </div>
        <div className="grid-container mt-lg">
          <div className="col-span-3">
            <LineReveal delay={0.2}>
              <p className="text-micro mb-xs">Principle I</p>
              <p className="text-body weight-400">Clarity over complexity</p>
            </LineReveal>
          </div>
          <div className="col-span-3">
            <LineReveal delay={0.4}>
              <p className="text-micro mb-xs">Principle II</p>
              <p className="text-body weight-400">Function determines form</p>
            </LineReveal>
          </div>
          <div className="col-span-3">
            <LineReveal delay={0.6}>
              <p className="text-micro mb-xs">Principle III</p>
              <p className="text-body weight-400">Less, but better</p>
            </LineReveal>
          </div>
          <div className="col-span-3">
            <LineReveal delay={0.8}>
              <p className="text-micro mb-xs">Principle IV</p>
              <p className="text-body weight-400">Grid as skeleton</p>
            </LineReveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 03 — DATA AS DISPLAY
          ───────────────────────────────────────────────────────────────────── */}
      <section className="section">
        <SectionNumber number="03" />
        <div className="grid-container">
          <div className="col-span-full mb-lg">
            <LineReveal>
              <p className="text-caption">By the numbers</p>
            </LineReveal>
          </div>
          <div className="col-span-full">
            <div className="rule" />
          </div>
          <div className="col-span-3 mt-lg">
            <LineReveal delay={0.1}>
              <div className="data-block">
                <span className="data-number">
                  <CharReveal delay={0.2}>1957</CharReveal>
                </span>
                <span className="data-label">Year of Helvetica</span>
              </div>
            </LineReveal>
          </div>
          <div className="col-span-3 mt-lg">
            <LineReveal delay={0.3}>
              <div className="data-block">
                <span className="data-number">
                  <CharReveal delay={0.4}>12</CharReveal>
                </span>
                <span className="data-label">Column grid</span>
              </div>
            </LineReveal>
          </div>
          <div className="col-span-3 mt-lg">
            <LineReveal delay={0.5}>
              <div className="data-block">
                <span className="data-number">
                  <CharReveal delay={0.6}>∞</CharReveal>
                </span>
                <span className="data-label">Possibilities</span>
              </div>
            </LineReveal>
          </div>
          <div className="col-span-3 mt-lg">
            <LineReveal delay={0.7}>
              <div className="data-block">
                <span className="data-number">
                  <CharReveal delay={0.8}>0</CharReveal>
                </span>
                <span className="data-label">Decoration</span>
              </div>
            </LineReveal>
          </div>
          <div className="col-span-full mt-lg">
            <div className="rule" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 04 — WEIGHT STUDY
          ───────────────────────────────────────────────────────────────────── */}
      <section className="section section--inverted">
        <SectionNumber number="04" />
        <div className="grid-container">
          <div className="col-span-6">
            <LineReveal>
              <p className="text-caption mb-lg">Weight as hierarchy</p>
            </LineReveal>
            <div className="text-headline weight-100 hover-invert mb-sm">
              <CharReveal>Thin — 100</CharReveal>
            </div>
            <div className="text-headline weight-200 hover-invert mb-sm">
              <CharReveal delay={0.1}>ExtraLight — 200</CharReveal>
            </div>
            <div className="text-headline weight-300 hover-invert mb-sm">
              <CharReveal delay={0.2}>Light — 300</CharReveal>
            </div>
            <div className="text-headline weight-400 hover-invert mb-sm">
              <CharReveal delay={0.3}>Regular — 400</CharReveal>
            </div>
            <div className="text-headline weight-500 hover-invert mb-sm">
              <CharReveal delay={0.4}>Medium — 500</CharReveal>
            </div>
            <div className="text-headline weight-600 hover-invert mb-sm">
              <CharReveal delay={0.5}>SemiBold — 600</CharReveal>
            </div>
            <div className="text-headline weight-700 hover-invert mb-sm">
              <CharReveal delay={0.6}>Bold — 700</CharReveal>
            </div>
            <div className="text-headline weight-800 hover-invert">
              <CharReveal delay={0.7}>ExtraBold — 800</CharReveal>
            </div>
          </div>
          <div className="col-span-4 col-start-9">
            <LineReveal delay={0.5}>
              <p className="text-body mt-lg">
                A single typeface family, wielded across its full weight
                spectrum, creates visual hierarchy without introducing
                typographic chaos. The variation is subtle, yet the
                differentiation is absolute.
              </p>
            </LineReveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 05 — SCALE
          ───────────────────────────────────────────────────────────────────── */}
      <section className="section">
        <SectionNumber number="05" />
        <div className="grid-container">
          <div className="col-span-full">
            <LineReveal>
              <p className="text-caption mb-md">Typographic scale</p>
            </LineReveal>
          </div>
          <div className="col-span-full mb-md">
            <div className="rule rule--heavy" />
          </div>
          <div className="col-span-full">
            <LineReveal delay={0.1}>
              <p className="text-hero">DISPLAY</p>
            </LineReveal>
          </div>
          <div className="col-span-full">
            <div className="rule" />
          </div>
          <div className="col-span-full">
            <LineReveal delay={0.2}>
              <p className="text-display">Headline</p>
            </LineReveal>
          </div>
          <div className="col-span-full">
            <div className="rule" />
          </div>
          <div className="col-span-full">
            <LineReveal delay={0.3}>
              <p className="text-headline">Subheadline</p>
            </LineReveal>
          </div>
          <div className="col-span-full">
            <div className="rule" />
          </div>
          <div className="col-span-full">
            <LineReveal delay={0.4}>
              <p className="text-subhead">Section title</p>
            </LineReveal>
          </div>
          <div className="col-span-full">
            <div className="rule" />
          </div>
          <div className="col-span-full">
            <LineReveal delay={0.5}>
              <p className="text-body">Body text for extended reading. The rhythm of prose.</p>
            </LineReveal>
          </div>
          <div className="col-span-full">
            <div className="rule" />
          </div>
          <div className="col-span-full">
            <LineReveal delay={0.6}>
              <p className="text-caption">Caption — supplementary information</p>
            </LineReveal>
          </div>
          <div className="col-span-full">
            <div className="rule" />
          </div>
          <div className="col-span-full">
            <LineReveal delay={0.7}>
              <p className="text-micro">MICRO — METADATA AND LABELS</p>
            </LineReveal>
          </div>
          <div className="col-span-full">
            <div className="rule rule--heavy" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 06 — THE GRID
          ───────────────────────────────────────────────────────────────────── */}
      <section className="section section--inverted">
        <SectionNumber number="06" />
        <div className="grid-container">
          <div className="col-span-full mb-lg">
            <LineReveal>
              <p className="text-caption">The invisible structure</p>
            </LineReveal>
          </div>
          <div className="col-span-8">
            <h2 className="text-display">
              <CharReveal>The grid is the skeleton upon which all elements rest.</CharReveal>
            </h2>
          </div>
        </div>
        <div className="grid-container mt-xl">
          <div className="col-span-4">
            <LineReveal delay={0.3}>
              <p className="text-body">
                In Swiss design, the grid is not a constraint but a liberator.
                It provides the mathematical foundation that allows content to
                breathe, to align, to create relationships across the page.
              </p>
            </LineReveal>
          </div>
          <div className="col-span-4">
            <LineReveal delay={0.5}>
              <p className="text-body">
                Each element finds its place not by chance but by calculation.
                The white space between columns is as considered as the type
                that fills them.
              </p>
            </LineReveal>
          </div>
          <div className="col-span-4">
            <LineReveal delay={0.7}>
              <p className="text-body">
                This is the twelve-column grid: a system refined over decades,
                flexible enough for any content, rigid enough to maintain order
                in complexity.
              </p>
            </LineReveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 07 — WHITESPACE
          ───────────────────────────────────────────────────────────────────── */}
      <section className="section">
        <SectionNumber number="07" />
        <div className="grid-container">
          <div className="col-span-6 col-start-7">
            <LineReveal>
              <p className="text-caption mb-md">The eloquence of nothing</p>
            </LineReveal>
            <h2 className="text-display">
              <CharReveal>White space is not empty space.</CharReveal>
            </h2>
            <LineReveal delay={0.6}>
              <p className="text-body mt-lg">
                It is the counterpoint to the printed word, the silence that
                gives meaning to sound. In Swiss typography, white space is
                designed with the same intention as the blackest letter.
              </p>
            </LineReveal>
            <LineReveal delay={0.8}>
              <p className="text-body mt-md">
                It directs the eye, creates emphasis, and provides rest.
                The untrained eye sees nothing; the educated eye sees
                architecture.
              </p>
            </LineReveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 08 — QUOTE
          ───────────────────────────────────────────────────────────────────── */}
      <section className="section section--inverted">
        <SectionNumber number="08" />
        <div className="grid-container">
          <div className="col-span-full">
            <div className="rule rule--heavy mb-xl" />
          </div>
          <div className="col-span-10 col-start-2">
            <blockquote className="text-display weight-300">
              <CharReveal>
                "Typography has one plain duty before it and that is to convey
                information in writing. No argument or consideration can absolve
                typography from this duty."
              </CharReveal>
            </blockquote>
            <LineReveal delay={1.5}>
              <cite className="text-caption mt-lg" style={{ display: "block", fontStyle: "normal" }}>
                — Emil Ruder, 1967
              </cite>
            </LineReveal>
          </div>
          <div className="col-span-full mt-xl">
            <div className="rule rule--heavy" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 09 — CLOSING
          ───────────────────────────────────────────────────────────────────── */}
      <section className="section">
        <SectionNumber number="09" />
        <div className="grid-container">
          <div className="col-span-full">
            <h2 className="text-hero">
              <CharReveal>LESS</CharReveal>
              <br />
              <CharReveal delay={0.3}>BUT</CharReveal>
              <br />
              <CharReveal delay={0.5}>BETTER</CharReveal>
            </h2>
          </div>
          <div className="col-span-4 col-start-9 mt-xl">
            <LineReveal delay={1}>
              <p className="text-body">
                The Swiss tradition endures because it serves the reader, not
                the designer. Every decision is in service of communication.
                Every flourish eliminated is a barrier removed between the
                message and its recipient.
              </p>
            </LineReveal>
            <LineReveal delay={1.2}>
              <p className="text-body mt-md">
                This is typography in its purest form: invisible yet
                indispensable, rigorous yet beautiful.
              </p>
            </LineReveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 10 — COLOPHON
          ───────────────────────────────────────────────────────────────────── */}
      <section className="section section--inverted">
        <SectionNumber number="10" />
        <div className="grid-container">
          <div className="col-span-full mb-lg">
            <div className="rule" />
          </div>
          <div className="col-span-3">
            <LineReveal>
              <p className="text-micro mb-xs">Typeface</p>
              <p className="text-subhead weight-400">Sora</p>
              <p className="text-caption mt-xs" style={{ opacity: 0.5, textTransform: "none" }}>
                Designed by Jonathan Barnbrook & Julián Moncada
              </p>
            </LineReveal>
          </div>
          <div className="col-span-3">
            <LineReveal delay={0.2}>
              <p className="text-micro mb-xs">Grid</p>
              <p className="text-subhead weight-400">12 Columns</p>
              <p className="text-caption mt-xs" style={{ opacity: 0.5, textTransform: "none" }}>
                Swiss International Style
              </p>
            </LineReveal>
          </div>
          <div className="col-span-3">
            <LineReveal delay={0.4}>
              <p className="text-micro mb-xs">Palette</p>
              <p className="text-subhead weight-400">Black + White</p>
              <p className="text-caption mt-xs" style={{ opacity: 0.5, textTransform: "none" }}>
                Absolute contrast
              </p>
            </LineReveal>
          </div>
          <div className="col-span-3">
            <LineReveal delay={0.6}>
              <p className="text-micro mb-xs">Philosophy</p>
              <p className="text-subhead weight-400">Content First</p>
              <p className="text-caption mt-xs" style={{ opacity: 0.5, textTransform: "none" }}>
                Typography as architecture
              </p>
            </LineReveal>
          </div>
          <div className="col-span-full mt-xl">
            <div className="rule" />
          </div>
          <div className="col-span-full mt-lg">
            <LineReveal delay={0.8}>
              <p className="text-micro" style={{ opacity: 0.4 }}>
                A study in pure typographic form — MMXXV
              </p>
            </LineReveal>
          </div>
        </div>
      </section>
    </>
  );
}
