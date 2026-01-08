"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";

const awards = [
  { year: "2024", title: "D&AD Yellow Pencil", category: "Art Direction" },
  { year: "2024", title: "Cannes Lions Gold", category: "Fashion Campaign" },
  { year: "2023", title: "TDC Certificate", category: "Typography" },
  { year: "2023", title: "ADC Gold Cube", category: "Editorial Design" },
  { year: "2022", title: "One Show Gold", category: "Integrated Campaign" },
];

const clients = [
  "Vogue",
  "Hermès",
  "Dior",
  "The New York Times",
  "Architectural Digest",
  "Chanel",
  "Louis Vuitton",
  "Harper's Bazaar",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pullQuoteRef = useRef<HTMLDivElement>(null);
  const isPullQuoteInView = useInView(pullQuoteRef, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{ backgroundColor: "var(--color-cream)" }}
    >
      {/* Pull Quote Section */}
      <div className="px-8 py-32 md:px-16 md:py-48 lg:px-24">
        <div ref={pullQuoteRef} className="mx-auto max-w-5xl">
          <motion.blockquote
            initial={{ opacity: 0, y: 60 }}
            animate={isPullQuoteInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="pull-quote"
          >
            Design is not just what it looks like. Design is the silent language between the object and its observer.
          </motion.blockquote>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isPullQuoteInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex items-center gap-4"
          >
            <div
              className="h-px w-12"
              style={{ backgroundColor: "var(--color-burgundy)" }}
            />
            <span
              className="text-sm"
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                color: "var(--color-ink-muted)",
              }}
            >
              — Elena Vasquez
            </span>
          </motion.div>
        </div>
      </div>

      {/* Split Section - Bio */}
      <div className="split-layout-asymmetric min-h-screen">
        {/* Text Column */}
        <div className="flex flex-col justify-center px-8 py-24 md:px-16 lg:px-24">
          <div className="sticky-label max-w-lg">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="subhead mb-8"
              style={{ color: "var(--color-burgundy)" }}
            >
              About
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="display-medium mb-12"
            >
              Crafting visual
              <br />
              narratives since
              <br />
              <span style={{ color: "var(--color-burgundy)" }}>2012</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p
                className="body-large"
                style={{ color: "var(--color-ink-muted)" }}
              >
                I believe in the transformative power of visual storytelling.
                With over a decade of experience in editorial design and art direction,
                I've had the privilege of shaping brand identities for some of the
                world's most distinguished fashion houses and publications.
              </p>
              <p
                className="body-large"
                style={{ color: "var(--color-ink-muted)" }}
              >
                My approach combines classical design principles with contemporary
                sensibilities, creating work that resonates across generations while
                pushing creative boundaries.
              </p>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="editorial-line my-12 w-full origin-left"
            />

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <p
                className="caption mb-4"
                style={{ color: "var(--color-ink-light)" }}
              >
                Currently
              </p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem" }}>
                Creative Director at Studio Noir
              </p>
              <p
                className="mt-1 text-sm"
                style={{ color: "var(--color-ink-muted)" }}
              >
                New York City
              </p>
            </motion.div>
          </div>
        </div>

        {/* Image Column */}
        <div className="relative overflow-hidden">
          <motion.div
            className="absolute inset-0"
            style={{ y: imageY }}
          >
            <motion.div
              initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
              whileInView={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full grain"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
                alt="Elena Vasquez portrait"
                className="h-full w-full object-cover"
                style={{ filter: "grayscale(30%) contrast(1.05)" }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Awards Section */}
      <div className="px-8 py-32 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 flex items-end justify-between">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="subhead mb-4"
                style={{ color: "var(--color-burgundy)" }}
              >
                Recognition
              </motion.p>
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="display-medium"
              >
                Awards
              </motion.h3>
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="hidden text-6xl opacity-10 md:block"
              style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
            >
              {String(awards.length).padStart(2, "0")}
            </motion.span>
          </div>

          <div className="space-y-0">
            {awards.map((award, index) => (
              <motion.div
                key={`${award.year}-${award.title}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group border-t py-6"
                style={{ borderColor: "rgba(10, 10, 10, 0.1)" }}
                data-cursor-hover
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-8">
                    <span
                      className="text-sm tabular-nums"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontStyle: "italic",
                        color: "var(--color-ink-light)",
                      }}
                    >
                      {award.year}
                    </span>
                    <h4
                      className="text-lg transition-colors duration-300 group-hover:text-[var(--color-burgundy)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {award.title}
                    </h4>
                  </div>
                  <span
                    className="caption hidden md:block"
                    style={{ color: "var(--color-ink-light)" }}
                  >
                    {award.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Clients Marquee */}
      <div
        className="overflow-hidden py-16"
        style={{ borderTop: "1px solid rgba(10, 10, 10, 0.1)" }}
      >
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="caption mb-8 text-center"
          style={{ color: "var(--color-ink-light)" }}
        >
          Select Clients
        </motion.p>

        <div className="relative">
          <motion.div
            className="flex gap-16 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {[...clients, ...clients].map((client, index) => (
              <span
                key={index}
                className="text-3xl md:text-5xl"
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  color: "var(--color-ink-light)",
                }}
              >
                {client}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
