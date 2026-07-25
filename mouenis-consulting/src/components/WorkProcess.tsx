import { motion } from "framer-motion";
import Section, { Eyebrow, SectionHeadline } from "./Section";
import { workProcess } from "../data/content";
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion";

export default function WorkProcess() {
  return (
    <Section id="process">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={fadeUp}
        className="mb-16 max-w-2xl"
      >
        <Eyebrow>{workProcess.eyebrow}</Eyebrow>
        <SectionHeadline>{workProcess.headline}</SectionHeadline>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={staggerContainer(0.1)}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-8"
      >
        {workProcess.steps.map((step) => (
          <motion.div key={step.index} variants={fadeUp} className="relative">
            <p className="font-mono text-xs text-lavender-soft/60 mb-3">
              {step.index}
            </p>
            <div className="w-8 h-px bg-thread-h mb-4 opacity-50" />
            <p className="font-sans text-lg font-medium text-text-primary mb-2">
              {step.title}
            </p>
            <p className="font-sans text-sm text-text-muted leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
