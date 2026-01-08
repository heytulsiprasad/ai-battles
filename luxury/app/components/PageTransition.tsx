"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function PageTransition() {
  const [isLoading, setIsLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 400);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ backgroundColor: "var(--color-ink)" }}
        >
          {/* Logo/Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span
              className="text-5xl md:text-7xl"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "var(--color-cream)",
                letterSpacing: "-0.02em",
              }}
            >
              Elena Vasquez
            </span>
          </motion.div>

          {/* Loading Bar */}
          <div className="w-48 md:w-64">
            <div className="flex items-center justify-between mb-4">
              <span
                className="text-xs uppercase tracking-widest"
                style={{ color: "rgba(250, 250, 248, 0.4)" }}
              >
                Loading
              </span>
              <span
                className="text-sm tabular-nums"
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  color: "var(--color-cream)",
                }}
              >
                {count}%
              </span>
            </div>
            <div
              className="h-px w-full overflow-hidden"
              style={{ backgroundColor: "rgba(250, 250, 248, 0.1)" }}
            >
              <motion.div
                className="h-full origin-left"
                style={{ backgroundColor: "var(--color-burgundy)" }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: count / 100 }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>

          {/* Decorative Year */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-8 right-8 text-xs uppercase tracking-widest"
            style={{ color: "rgba(250, 250, 248, 0.2)" }}
          >
            Est. 2012
          </motion.span>

          {/* Exit Animation Overlay Bars */}
          <motion.div
            className="absolute inset-0 flex"
            initial={{ opacity: 0 }}
            exit={{ opacity: 1 }}
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="flex-1"
                initial={{ scaleY: 1 }}
                exit={{ scaleY: 0 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  backgroundColor: "var(--color-ink)",
                  transformOrigin: "top",
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
