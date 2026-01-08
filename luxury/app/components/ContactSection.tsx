"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const overlayOpacity = useTransform(scrollYProgress, [0.5, 1], [0, 0.95]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen"
      style={{ backgroundColor: "var(--color-ink)" }}
    >
      {/* Cinema fade overlay - creates the fade-through-black effect */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          backgroundColor: "var(--color-ink)",
          opacity: overlayOpacity,
        }}
      />

      {/* Main Content */}
      <motion.div
        className="relative z-50 flex min-h-screen flex-col justify-between px-8 py-24 md:px-16 lg:px-24"
        style={{ scale }}
      >
        {/* Top Section */}
        <div className="flex items-start justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="subhead"
            style={{ color: "var(--color-burgundy)" }}
          >
            Get in Touch
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden text-right md:block"
          >
            <p
              className="caption mb-2"
              style={{ color: "rgba(250, 250, 248, 0.4)" }}
            >
              Availability
            </p>
            <p style={{ color: "var(--color-cream)" }}>
              Open for select projects
            </p>
            <p
              className="text-sm"
              style={{ color: "rgba(250, 250, 248, 0.6)" }}
            >
              Q1 2025
            </p>
          </motion.div>
        </div>

        {/* Center - Big CTA */}
        <div ref={titleRef} className="my-auto py-24">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <p
              className="mb-8"
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "clamp(1rem, 2vw, 1.5rem)",
                color: "rgba(250, 250, 248, 0.6)",
              }}
            >
              Let's create something extraordinary
            </p>

            <a
              href="mailto:hello@elenavasquez.com"
              className="group inline-block"
              data-cursor-view
            >
              <motion.span
                className="block transition-colors duration-500 group-hover:text-[var(--color-burgundy)]"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(3rem, 10vw, 12rem)",
                  fontWeight: 300,
                  fontStyle: "italic",
                  lineHeight: 0.9,
                  letterSpacing: "-0.03em",
                  color: "var(--color-cream)",
                }}
              >
                Say Hello
              </motion.span>

              <motion.div
                className="mx-auto mt-8 h-px origin-left"
                style={{ backgroundColor: "var(--color-cream)", width: "40%" }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 flex justify-center gap-12"
          >
            {[
              { label: "Email", value: "hello@elenavasquez.com" },
              { label: "Instagram", value: "@elenavasquez" },
              { label: "LinkedIn", value: "/in/elenavasquez" },
            ].map((contact, index) => (
              <a
                key={contact.label}
                href="#"
                className="group text-center"
                data-cursor-hover
              >
                <span
                  className="caption block mb-2"
                  style={{ color: "rgba(250, 250, 248, 0.4)" }}
                >
                  {contact.label}
                </span>
                <span
                  className="link-underline text-sm transition-colors duration-300 group-hover:text-[var(--color-burgundy)]"
                  style={{ color: "var(--color-cream)" }}
                >
                  {contact.value}
                </span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="text-4xl md:text-5xl"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "var(--color-cream)",
              }}
            >
              Elena
              <br />
              Vasquez
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-4 md:items-end"
          >
            <nav className="flex gap-8">
              {["Work", "About", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="link-underline text-sm uppercase tracking-widest transition-colors duration-300 hover:text-[var(--color-burgundy)]"
                  style={{ color: "rgba(250, 250, 248, 0.6)" }}
                  data-cursor-hover
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <span
                className="text-xs"
                style={{ color: "rgba(250, 250, 248, 0.3)" }}
              >
                © 2024 All rights reserved
              </span>
              <div
                className="h-px w-8"
                style={{ backgroundColor: "rgba(250, 250, 248, 0.2)" }}
              />
              <span
                className="text-xs"
                style={{ color: "rgba(250, 250, 248, 0.3)" }}
              >
                New York City
              </span>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-4 self-end"
            data-cursor-hover
          >
            <span
              className="text-xs uppercase tracking-widest"
              style={{ color: "rgba(250, 250, 248, 0.4)" }}
            >
              Back to top
            </span>
            <motion.div
              className="flex h-12 w-12 items-center justify-center rounded-full border transition-colors duration-300 group-hover:border-[var(--color-burgundy)]"
              style={{ borderColor: "rgba(250, 250, 248, 0.2)" }}
              whileHover={{ y: -4 }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="transition-colors duration-300 group-hover:text-[var(--color-burgundy)]"
                style={{ color: "var(--color-cream)" }}
              >
                <path
                  d="M12 19V5M12 5L5 12M12 5L19 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </motion.button>
        </footer>
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.03 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <span
          className="absolute -right-[10%] top-1/2 -translate-y-1/2 text-[40vw] leading-none"
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            color: "var(--color-cream)",
          }}
        >
          E
        </span>
      </motion.div>
    </section>
  );
}
