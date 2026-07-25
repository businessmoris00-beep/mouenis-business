import { motion } from "framer-motion";
import Section, { Eyebrow, SectionHeadline } from "./Section";
import { about, beliefs } from "../data/content";
import { fadeUp, staggerContainer, viewportOnce, EASE_SIGNATURE } from "../lib/motion";

export default function About() {
  return (
    <Section id="about">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={fadeUp}
        className="max-w-2xl mb-20"
      >
        <Eyebrow>{about.eyebrow}</Eyebrow>
        <SectionHeadline>{about.headline}</SectionHeadline>
        <p className="font-sans text-base md:text-lg text-text-muted leading-relaxed">
          {about.intro}
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={staggerContainer(0.12)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
      >
        {beliefs.map((b) => (
          <motion.div
            key={b.label}
            variants={fadeUp}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.5, ease: EASE_SIGNATURE }}
            className="group p-8 rounded-card bg-graphite-elevated transition-shadow duration-500 ease-signature hover:shadow-glow"
          >
            <div className="w-8 h-px bg-thread-h mb-5 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-lavender-soft/80 mb-3">
              {b.label}
            </p>
            <p className="font-sans text-sm md:text-base text-text-primary leading-relaxed">
              {b.text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
