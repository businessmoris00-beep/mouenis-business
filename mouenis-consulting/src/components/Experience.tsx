import { motion } from "framer-motion";
import Section, { Eyebrow, SectionHeadline, Tag } from "./Section";
import { experience } from "../data/content";
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion";
import { ThreadHorizontal } from "./Thread";

export default function Experience() {
  return (
    <Section id="experience">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={fadeUp}
        className="mb-16 max-w-2xl"
      >
        <Eyebrow>{experience.eyebrow}</Eyebrow>
        <SectionHeadline>{experience.headline}</SectionHeadline>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="md:col-span-2"
        >
          <p className="font-display text-6xl md:text-7xl text-gradient leading-none mb-2">
            {experience.years}
          </p>
          <div className="relative w-20 h-0.5 mb-4">
            <ThreadHorizontal />
          </div>
          <p className="font-sans text-lg md:text-xl text-text-primary font-medium">
            {experience.role}
          </p>
        </motion.div>

        <div className="md:col-span-3 md:border-l md:border-hairline md:pl-10">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted mb-5">
            {experience.availableLabel}
          </p>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer(0.05)}
            className="flex flex-wrap gap-3"
          >
            {experience.modes.map((mode) => (
              <motion.div key={mode} variants={fadeUp}>
                <Tag>{mode}</Tag>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
