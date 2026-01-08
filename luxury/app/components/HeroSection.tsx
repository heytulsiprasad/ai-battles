"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(titleRef, { once: true });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "var(--color-cream)" }}
    >
      {/* Editorial Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 mix-blend-difference"
      >
        <div className="flex items-center gap-4">
          <span
            className="issue-number"
            style={{ color: "var(--color-cream)" }}
          >
            No. 01
          </span>
          <div
            className="h-px w-12"
            style={{ backgroundColor: "var(--color-cream)", opacity: 0.4 }}
          />
        </div>

        <nav className="hidden md:flex items-center gap-12">
          {["Work", "About", "Contact"].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="link-underline text-sm uppercase tracking-widest"
              style={{ color: "var(--color-cream)" }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 + i * 0.1 }}
            >
              {item}
            </motion.a>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-sm uppercase tracking-widest"
          style={{ color: "var(--color-cream)" }}
        >
          2024
        </motion.div>
      </motion.header>

      {/* Hero Image */}
      <motion.div
        className="absolute inset-0"
        style={{ y: imageY, scale: imageScale }}
      >
        <div className="absolute inset-0 grain">
          <motion.div
            initial={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="absolute inset-0"
          >
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop"
              alt="Editorial fashion portrait"
              className="h-full w-full object-cover"
              style={{ filter: "grayscale(20%) contrast(1.05)" }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to bottom, transparent 40%, var(--color-cream) 100%)",
              }}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Main Title */}
      <motion.div
        className="relative z-10 flex min-h-screen flex-col justify-end px-8 pb-32 md:px-16 lg:px-24"
        style={{ y: textY, opacity }}
      >
        <div className="max-w-[90vw]">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="subhead mb-6"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Creative Director & Visual Storyteller
          </motion.p>

          <h1 ref={titleRef} className="display-giant overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: "100%" }}
              animate={isInView ? { y: 0 } : { y: "100%" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
            >
              Elena
            </motion.span>
            <motion.span
              className="block"
              initial={{ y: "100%" }}
              animate={isInView ? { y: 0 } : { y: "100%" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.95 }}
              style={{ color: "var(--color-burgundy)" }}
            >
              Vasquez
            </motion.span>
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1.5 }}
            className="editorial-line mt-12 w-48 origin-left"
          />
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="absolute bottom-8 right-8 flex flex-col items-center gap-4"
        >
          <span
            className="vertical-text text-xs uppercase tracking-widest"
            style={{ color: "var(--color-ink-light)" }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-12 w-px"
            style={{ backgroundColor: "var(--color-ink-light)" }}
          />
        </motion.div>
      </motion.div>

      {/* Corner Details */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-8 left-8 hidden lg:block"
      >
        <p
          className="text-xs uppercase tracking-widest"
          style={{ color: "var(--color-ink-light)" }}
        >
          Based in
        </p>
        <p
          className="mt-1 text-sm"
          style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
        >
          New York City
        </p>
      </motion.div>
    </section>
  );
}
