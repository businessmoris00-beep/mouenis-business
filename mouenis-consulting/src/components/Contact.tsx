import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, ArrowRight } from "lucide-react";
import Section, { Eyebrow, SectionHeadline } from "./Section";
import { contact } from "../data/content";
import { fadeUp, viewportOnce } from "../lib/motion";

const whatsappHref = contact.whatsapp
  ? `https://wa.me/${contact.whatsapp}`
  : undefined;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // No form backend is configured yet — wire this to an email service
    // (e.g. Formspree, Resend) once one is chosen.
    setSubmitted(true);
  }

  return (
    <Section id="contact">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <SectionHeadline>{contact.headline}</SectionHeadline>
          <p className="font-sans text-base text-text-muted leading-relaxed mb-8 max-w-md">
            {contact.description}
          </p>

          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-3 font-sans text-sm text-text-primary hover:text-lavender-soft transition-colors duration-300"
            >
              <Mail size={17} strokeWidth={1.5} aria-hidden="true" />
              {contact.email}
            </a>
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 font-sans text-sm text-text-primary hover:text-lavender-soft transition-colors duration-300"
              >
                <MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" />
                WhatsApp
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-3 font-sans text-sm text-text-muted/50 cursor-not-allowed"
                aria-disabled="true"
                title="WhatsApp number not yet configured"
              >
                <MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" />
                WhatsApp
              </span>
            )}
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          {submitted ? (
            <div className="p-8 rounded-card bg-graphite-elevated" role="status">
              <p className="font-sans text-text-primary">
                Thank you — your message has been noted. A response will follow shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div>
                <label
                  htmlFor="name"
                  className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted block mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="w-full bg-transparent border-b border-hairline focus-visible:border-violet py-2.5 font-sans text-text-primary outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted block mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full bg-transparent border-b border-hairline focus-visible:border-violet py-2.5 font-sans text-text-primary outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted block mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full bg-transparent border-b border-hairline focus-visible:border-violet py-2.5 font-sans text-text-primary outline-none transition-colors duration-300 resize-none"
                />
              </div>
              <button
                type="submit"
                className="group mt-2 inline-flex items-center gap-2 self-start px-6 py-3 rounded-control font-sans text-sm font-medium text-text-primary border border-violet/40 hover:shadow-glow transition-shadow duration-500 ease-signature"
              >
                Request a Consultation
                <ArrowRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </Section>
  );
}
