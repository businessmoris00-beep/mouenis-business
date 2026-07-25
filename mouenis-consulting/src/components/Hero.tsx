import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import { hero, contact } from "../data/content";
import { EASE_SIGNATURE } from "../lib/motion";
import { ThreadVertical } from "./Thread";

const iconMap = { Mail, MessageCircle };
const whatsappHref = contact.whatsapp ? `https://wa.me/${contact.whatsapp}` : undefined;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-20 overflow-hidden noise"
    >
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute -top-1/4 right-[-10%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full bg-royal-purple/20 blur-[120px] animate-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-violet/10 blur-[100px]"
        aria-hidden="true"
      />

      {/* Thread signature line */}
      <ThreadVertical
        className="left-4 md:left-10 top-0 h-full w-1 hidden sm:block"
        trigger="animate"
        duration={1.3}
        delay={0.2}
      />

      <div className="relative mx-auto max-w-content w-full sm:pl-12">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_SIGNATURE, delay: 0.15 }}
          className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-lavender-soft/70 mb-6"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_SIGNATURE, delay: 0.3 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-6"
        >
          <span className="text-gradient">{hero.name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_SIGNATURE, delay: 0.5 }}
          className="font-sans text-xl md:text-2xl font-medium text-text-primary mb-5 max-w-2xl"
        >
          {hero.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_SIGNATURE, delay: 0.65 }}
          className="font-sans text-base md:text-lg text-text-muted max-w-xl mb-10"
        >
          {hero.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE_SIGNATURE, delay: 0.8 }}
          className="flex flex-wrap items-center gap-4 mb-10"
        >
          <a
            href={hero.primaryCta.href}
            className="group relative px-6 py-3 rounded-control font-sans text-sm font-medium text-text-primary border border-transparent bg-gradient-to-r from-royal-purple/40 to-violet/40 hover:shadow-glow transition-shadow duration-500 ease-signature"
            style={{ borderImage: "linear-gradient(90deg, #5B2EBF, #8B5CF6) 1" }}
          >
            {hero.primaryCta.label}
          </a>
          <a
            href={hero.secondaryCta.href}
            className="px-4 py-3 font-sans text-sm text-text-muted hover:text-lavender-soft transition-colors duration-300"
          >
            {hero.secondaryCta.label}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_SIGNATURE, delay: 0.95 }}
          className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full backdrop-blur-md bg-white/5 border border-white/10"
        >
          {hero.socials.map((s) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap];
            const href = s.icon === "MessageCircle" ? whatsappHref : s.href;

            if (!href) {
              return (
                <span
                  key={s.label}
                  aria-label={`${s.label} (not yet configured)`}
                  aria-disabled="true"
                  className="text-text-muted/40 cursor-not-allowed"
                >
                  <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                </span>
              );
            }

            return (
              <a
                key={s.label}
                href={href}
                target={s.icon === "MessageCircle" ? "_blank" : undefined}
                rel={s.icon === "MessageCircle" ? "noreferrer" : undefined}
                aria-label={s.label}
                className="text-text-muted hover:text-lavender-soft transition-colors duration-300"
              >
                <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
