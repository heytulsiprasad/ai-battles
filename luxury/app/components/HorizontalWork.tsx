"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";

const projects = [
  {
    id: 1,
    title: "Vogue Italia",
    category: "Editorial",
    year: "2024",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop",
    description: "A celebration of Italian craftsmanship through the lens of contemporary fashion.",
  },
  {
    id: 2,
    title: "Maison Lumière",
    category: "Brand Identity",
    year: "2024",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1932&auto=format&fit=crop",
    description: "Complete visual identity for a Parisian haute couture house.",
  },
  {
    id: 3,
    title: "The Archive",
    category: "Art Direction",
    year: "2023",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1962&auto=format&fit=crop",
    description: "Documenting the intersection of fashion and fine art.",
  },
  {
    id: 4,
    title: "Noir Collection",
    category: "Campaign",
    year: "2023",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=2073&auto=format&fit=crop",
    description: "Seasonal campaign exploring the poetry of darkness.",
  },
  {
    id: 5,
    title: "Form & Shadow",
    category: "Exhibition",
    year: "2023",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1974&auto=format&fit=crop",
    description: "An immersive installation at the Guggenheim.",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={cardRef}
      className="horizontal-scroll-item relative flex-shrink-0"
      style={{ width: "clamp(300px, 40vw, 600px)" }}
      data-cursor-view
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
        transition={{
          duration: 0.8,
          delay: index * 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group"
      >
        {/* Project Number */}
        <div className="mb-4 flex items-center gap-4">
          <span
            className="text-6xl font-light opacity-20"
            style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div
            className="h-px flex-1"
            style={{ backgroundColor: "var(--color-ink)", opacity: 0.1 }}
          />
        </div>

        {/* Image Container */}
        <div className="editorial-image aspect-editorial overflow-hidden">
          <motion.div
            initial={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
            animate={
              isInView
                ? { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }
                : { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }
            }
            transition={{
              duration: 1.2,
              delay: index * 0.1 + 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full w-full"
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ filter: "grayscale(20%) contrast(1.02)" }}
            />
          </motion.div>
        </div>

        {/* Project Info */}
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between">
            <span
              className="caption"
              style={{ color: "var(--color-burgundy)" }}
            >
              {project.category}
            </span>
            <span className="caption">{project.year}</span>
          </div>

          <h3
            className="headline"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {project.title}
          </h3>

          <p
            className="max-w-xs text-sm leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
          >
            {project.description}
          </p>
        </div>

        {/* Hover line */}
        <motion.div
          className="mt-4 h-px origin-left"
          style={{ backgroundColor: "var(--color-ink)" }}
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function HorizontalWork() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section
      ref={containerRef}
      id="work"
      className="relative"
      style={{
        height: "400vh",
        backgroundColor: "var(--color-cream)",
      }}
    >
      {/* Sticky Container */}
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        {/* Section Header */}
        <div
          ref={titleRef}
          className="flex items-end justify-between px-8 pt-24 md:px-16 lg:px-24"
        >
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8 }}
              className="subhead mb-4"
              style={{ color: "var(--color-burgundy)" }}
            >
              Selected Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="display-large"
            >
              Portfolio
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isTitleInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden items-center gap-4 md:flex"
          >
            <span
              className="text-sm"
              style={{ color: "var(--color-ink-light)" }}
            >
              Drag or scroll to explore
            </span>
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "var(--color-ink-light)" }}
              />
            </motion.svg>
          </motion.div>
        </div>

        {/* Horizontal Scroll Track */}
        <div
          className="flex flex-1 items-center overflow-hidden"
          data-cursor-drag
        >
          <motion.div
            className="flex gap-12 px-8 md:px-16 lg:px-24"
            style={{ x }}
          >
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}

            {/* Final CTA */}
            <div
              className="flex flex-shrink-0 items-center justify-center"
              style={{ width: "clamp(300px, 30vw, 500px)" }}
            >
              <motion.a
                href="#contact"
                className="group flex flex-col items-center gap-4 text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                data-cursor-view
              >
                <span
                  className="display-medium transition-colors duration-300"
                  style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
                >
                  View All
                </span>
                <div
                  className="h-px w-24 origin-center transition-all duration-300 group-hover:w-32"
                  style={{ backgroundColor: "var(--color-ink)" }}
                />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Progress Indicator */}
        <div className="px-8 pb-8 md:px-16 lg:px-24">
          <div className="flex items-center gap-4">
            <span
              className="text-sm tabular-nums"
              style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
            >
              01
            </span>
            <div
              className="h-px flex-1"
              style={{ backgroundColor: "var(--color-ink)", opacity: 0.1 }}
            >
              <motion.div
                className="h-full origin-left"
                style={{
                  backgroundColor: "var(--color-burgundy)",
                  scaleX: scrollYProgress,
                }}
              />
            </div>
            <span
              className="text-sm tabular-nums"
              style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
            >
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
