import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative px-6 md:px-12 lg:px-20 py-24 md:py-36 ${className}`}
    >
      <div className="mx-auto max-w-content">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-[0.2em] uppercase text-lavender-soft/70 mb-4">
      {children}
    </p>
  );
}

export function SectionHeadline({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-3xl md:text-5xl text-text-primary mb-6">
      {children}
    </h2>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block font-mono text-xs px-3 py-1.5 rounded-full border border-lavender-soft/30 text-lavender-soft/90 bg-transparent transition-colors duration-300 hover:border-lavender-soft/70 hover:text-lavender-soft">
      {children}
    </span>
  );
}
