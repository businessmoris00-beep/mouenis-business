import { motion } from "framer-motion";
import { drawLine, viewportOnce, EASE_SIGNATURE } from "../lib/motion";

interface ThreadProps {
  className?: string;
  /** Use "animate" for load-in sequences (e.g. Hero), "whileInView" for scroll reveals. */
  trigger?: "animate" | "whileInView";
  delay?: number;
  duration?: number;
}

let idCounter = 0;

/** Vertical signature gradient line (Royal Purple -> Violet -> Soft Lavender). */
export function ThreadVertical({
  className = "",
  trigger = "whileInView",
  delay = 0,
  duration = 1.1,
}: ThreadProps) {
  const gradientId = `thread-v-${idCounter++}`;

  return (
    <svg
      width="2"
      height="100%"
      viewBox="0 0 2 400"
      preserveAspectRatio="none"
      className={`absolute ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5B2EBF" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#D9D2FF" />
        </linearGradient>
      </defs>
      <motion.line
        x1="1"
        y1="0"
        x2="1"
        y2="400"
        stroke={`url(#${gradientId})`}
        strokeWidth="1"
        variants={drawLine}
        initial="hidden"
        {...(trigger === "animate"
          ? { animate: "show" }
          : { whileInView: "show", viewport: viewportOnce })}
        transition={{ duration, ease: EASE_SIGNATURE, delay }}
      />
    </svg>
  );
}

/** Horizontal signature gradient line — used as a short accent under labels. */
export function ThreadHorizontal({
  className = "",
  trigger = "whileInView",
  delay = 0,
  duration = 1.1,
}: ThreadProps) {
  const gradientId = `thread-h-${idCounter++}`;

  return (
    <svg
      width="100%"
      height="2"
      viewBox="0 0 400 2"
      preserveAspectRatio="none"
      className={`absolute ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5B2EBF" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#D9D2FF" />
        </linearGradient>
      </defs>
      <motion.line
        x1="0"
        y1="1"
        x2="400"
        y2="1"
        stroke={`url(#${gradientId})`}
        strokeWidth="1"
        variants={drawLine}
        initial="hidden"
        {...(trigger === "animate"
          ? { animate: "show" }
          : { whileInView: "show", viewport: viewportOnce })}
        transition={{ duration, ease: EASE_SIGNATURE, delay }}
      />
    </svg>
  );
}
