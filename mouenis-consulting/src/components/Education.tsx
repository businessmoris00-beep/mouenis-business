import { motion } from "framer-motion";
import Section, { Eyebrow, SectionHeadline } from "./Section";
import { education } from "../data/content";
import { fadeUp, viewportOnce } from "../lib/motion";
import { ThreadVertical } from "./Thread";

export default function Education() {
  return (
    <Section id="education">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={fadeUp}
        className="mb-16 max-w-2xl"
      >
        <Eyebrow>{education.eyebrow}</Eyebrow>
        <SectionHeadline>{education.headline}</SectionHeadline>
      </motion.div>

      <div className="relative pl-10 md:pl-14 max-w-2xl">
        <ThreadVertical className="left-0 top-0 h-full w-1" />

        <div className="flex flex-col gap-16 md:gap-20">
          {education.items.map((item, i) => (
            <motion.div
              key={item.title}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              transition={{ delay: i * 0.08 }}
              variants={fadeUp}
              className="relative"
            >
              <span
                className="absolute -left-10 md:-left-14 top-1.5 w-2.5 h-2.5 rounded-full bg-lavender-soft"
                style={{ boxShadow: "0 0 12px 2px rgba(217,210,255,0.5)" }}
                aria-hidden="true"
              />
              <p className="font-mono text-xs text-text-muted mb-1.5">
                {item.year}
              </p>
              <p className="font-sans text-xl md:text-2xl font-medium text-text-primary">
                {item.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
