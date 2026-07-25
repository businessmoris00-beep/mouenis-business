import { Mail, MessageCircle } from "lucide-react";
import { profile, languages, contact } from "../data/content";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Expertise", href: "#expertise" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Tools", href: "#tools" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const whatsappHref = contact.whatsapp ? `https://wa.me/${contact.whatsapp}` : undefined;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline px-6 md:px-12 lg:px-20 py-14">
      <div className="mx-auto max-w-content grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
        <div>
          <p className="font-display text-xl text-text-primary mb-2">{profile.name}</p>
          <p className="font-sans text-sm text-text-muted">{profile.title}</p>
          <p className="font-mono text-xs text-text-muted/70 mt-4">
            {languages.join(" · ")}
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted mb-4">
            Navigate
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-sans text-sm text-text-muted hover:text-lavender-soft transition-colors duration-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted mb-4">
            Contact
          </p>
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 font-sans text-sm text-text-muted hover:text-lavender-soft transition-colors duration-300"
            >
              <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
              {contact.email}
            </a>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm text-text-muted hover:text-lavender-soft transition-colors duration-300"
              >
                <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-content pt-8 border-t border-hairline flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-text-muted/50">
          © {year} {profile.name}. All rights reserved.
        </p>
        <p className="font-mono text-[11px] text-text-muted/50">
          No pricing. No fabricated claims. Every word on this site is real.
        </p>
      </div>
    </footer>
  );
}
