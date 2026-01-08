"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "motion/react";

type CursorState = "default" | "hover" | "view" | "drag" | "hidden";

export default function CustomCursor() {
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [cursorText, setCursorText] = useState("");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (target.closest("[data-cursor-view]")) {
        setCursorState("view");
        setCursorText("View");
      } else if (target.closest("[data-cursor-drag]")) {
        setCursorState("drag");
        setCursorText("Drag");
      } else if (target.closest("[data-cursor-explore]")) {
        setCursorState("view");
        setCursorText("Explore");
      } else if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[data-cursor-hover]")
      ) {
        setCursorState("hover");
        setCursorText("");
      } else {
        setCursorState("default");
        setCursorText("");
      }
    };

    const handleMouseLeave = () => {
      setCursorState("hidden");
    };

    const handleMouseEnter = () => {
      setCursorState("default");
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleMouseOver);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    document.body.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleMouseOver);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY]);

  const getCursorSize = () => {
    switch (cursorState) {
      case "view":
      case "drag":
        return 100;
      case "hover":
        return 60;
      case "hidden":
        return 0;
      default:
        return 16;
    }
  };

  const cursorSize = getCursorSize();

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="custom-cursor pointer-events-none fixed z-[9999]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: cursorSize,
            height: cursorSize,
            opacity: cursorState === "hidden" ? 0 : 1,
          }}
          transition={{
            type: "spring",
            damping: 20,
            stiffness: 300,
          }}
          className="relative flex items-center justify-center rounded-full"
          style={{
            backgroundColor: cursorState === "view" || cursorState === "drag"
              ? "#fafaf8"
              : "#0a0a0a",
            mixBlendMode: "difference",
          }}
        >
          {cursorText && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-xs font-medium uppercase tracking-widest"
              style={{
                color: "#0a0a0a",
                fontFamily: "var(--font-body)",
              }}
            >
              {cursorText}
            </motion.span>
          )}
        </motion.div>
      </motion.div>

      {/* Trailing cursor ring */}
      <motion.div
        className="custom-cursor pointer-events-none fixed z-[9998]"
        style={{
          x: useSpring(cursorX, { damping: 35, stiffness: 200 }),
          y: useSpring(cursorY, { damping: 35, stiffness: 200 }),
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: cursorState === "default" ? 40 : 0,
            height: cursorState === "default" ? 40 : 0,
            opacity: cursorState === "default" ? 0.3 : 0,
          }}
          transition={{
            type: "spring",
            damping: 25,
            stiffness: 300,
          }}
          className="rounded-full border"
          style={{
            borderColor: "#0a0a0a",
            mixBlendMode: "difference",
          }}
        />
      </motion.div>
    </>
  );
}
