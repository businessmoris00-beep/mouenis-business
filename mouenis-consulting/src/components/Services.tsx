import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Section, { Eyebrow, SectionHeadline, Tag } from "./Section";
import { services } from "../data/content";
import { fadeUp, staggerContainer, viewportOnce, EASE_SIGNATURE } from "../lib/motion";

export default function Services() {
  return (
    <Section id="services">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={fadeUp}
        className="mb-16 max-w-2xl"
      >
        <Eyebrow>{services.eyebrow}</Eyebrow>
        <SectionHeadline>{services.headline}</SectionHeadline>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={staggerContainer(0.1)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10"
      >
        {services.pillars.map((pillar) => (
          <motion.div
            key={pillar.index}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.5, ease: EASE_SIGNATURE }}
            className="group relative p-8 md:p-10 rounded-card bg-graphite-elevated border border-transparent transition-[box-shadow,border-color] duration-500 ease-signature hover:shadow-glow-lg hover:border-violet/30"
          >
            <p className="font-mono text-xs text-lavender-soft/50 group-hover:text-lavender-soft transition-colors duration-500 mb-4">
              {pillar.index}
            </p>
            <h3 className="font-display text-2xl md:text-3xl text-text-primary mb-4">
              {pillar.title}
            </h3>
            <p className="font-sans text-sm md:text-base text-text-muted leading-relaxed mb-6">
              {pillar.description}
            </p>
            <div className="flex flex-wrap gap-2.5 mb-8">
              {pillar.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-sans text-sm text-lavender-soft"
            >
              {services.ctaLabel}
              <ArrowRight
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
