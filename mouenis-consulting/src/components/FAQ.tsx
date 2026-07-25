import { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import clsx from "clsx";
import Section, { Eyebrow, SectionHeadline } from "./Section";
import { faq } from "../data/content";
import { fadeUp, viewportOnce, EASE_SIGNATURE } from "../lib/motion";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <Section id="faq">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={fadeUp}
        className="mb-16 max-w-2xl"
      >
        <Eyebrow>{faq.eyebrow}</Eyebrow>
        <SectionHeadline>{faq.headline}</SectionHeadline>
      </motion.div>

      <div className="max-w-2xl divide-y divide-hairline border-t border-b border-hairline">
        {faq.items.map((item, i) => {
          const isOpen = openIndex === i;
          const buttonId = `${baseId}-faq-button-${i}`;
          const panelId = `${baseId}-faq-panel-${i}`;

          return (
            <div key={item.question}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span className="font-sans text-base md:text-lg text-text-primary pr-6">
                    {item.question}
                  </span>
                  <Plus
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={clsx(
                      "shrink-0 text-lavender-soft transition-transform duration-500 ease-signature",
                      isOpen && "rotate-45"
                    )}
                  />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE_SIGNATURE }}
                    className="overflow-hidden"
                  >
                    <p className="font-sans text-sm md:text-base text-text-muted pb-6 max-w-xl">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
