import { motion } from "framer-motion";
import Section, { Eyebrow, SectionHeadline, Tag } from "./Section";
import { tools } from "../data/content";
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion";

export default function Tools() {
  return (
    <Section id="tools">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={fadeUp}
        className="mb-12 max-w-2xl"
      >
        <Eyebrow>{tools.eyebrow}</Eyebrow>
        <SectionHeadline>{tools.headline}</SectionHeadline>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={staggerContainer(0.05)}
        className="flex flex-wrap gap-3"
      >
        {tools.items.map((tool) => (
          <motion.div key={tool} variants={fadeUp}>
            <Tag>{tool}</Tag>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
