import { motion } from "framer-motion";
import Section, { Eyebrow, SectionHeadline, Tag } from "./Section";
import { coreExpertise } from "../data/content";
import { fadeUp, staggerContainer, viewportOnce, EASE_SIGNATURE } from "../lib/motion";

export default function CoreExpertise() {
  return (
    <Section id="expertise">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={fadeUp}
        className="mb-16 max-w-2xl"
      >
        <Eyebrow>{coreExpertise.eyebrow}</Eyebrow>
        <SectionHeadline>{coreExpertise.headline}</SectionHeadline>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={staggerContainer(0.1)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
      >
        {coreExpertise.categories.map((cat) => (
          <motion.div
            key={cat.label}
            variants={fadeUp}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.5, ease: EASE_SIGNATURE }}
            className="group p-8 rounded-card bg-graphite-elevated transition-shadow duration-500 ease-signature hover:shadow-glow"
          >
            <p className="font-sans text-lg font-medium text-text-primary mb-4">
              {cat.label}
            </p>
            <div className="w-9 h-px bg-thread-h mb-5 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex flex-wrap gap-2.5">
              {cat.skills.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
