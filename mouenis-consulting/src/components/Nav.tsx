import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { profile } from "../data/content";
import { EASE_SIGNATURE } from "../lib/motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-graphite-elevated focus:text-text-primary focus:rounded-control"
      >
        Skip to content
      </a>
      <header
        className={clsx(
          "fixed top-0 inset-x-0 z-50 transition-colors duration-500",
          (scrolled || menuOpen) &&
            "bg-graphite-base/80 backdrop-blur-md border-b border-hairline"
        )}
      >
        <nav
          className="mx-auto max-w-content flex items-center justify-between px-6 md:px-12 lg:px-20 py-5"
          aria-label="Primary"
        >
          <a
            href="#home"
            className="font-mono text-xs tracking-[0.15em] uppercase text-text-primary"
          >
            {profile.name.split(" ")[0]}
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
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

          <a
            href="#contact"
            className="hidden md:inline-block font-sans text-sm px-4 py-2 rounded-control border border-violet/40 text-text-primary hover:shadow-glow transition-shadow duration-500 ease-signature"
          >
            Request a Consultation
          </a>

          <button
            type="button"
            className="md:hidden text-text-primary p-2 -mr-2"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-panel"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={22} strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: EASE_SIGNATURE }}
              className="md:hidden overflow-hidden border-b border-hairline bg-graphite-base/95 backdrop-blur-md"
            >
              <ul className="px-6 py-6 flex flex-col gap-5">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-sans text-base text-text-primary"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="inline-block mt-2 font-sans text-sm px-4 py-2.5 rounded-control border border-violet/40 text-text-primary"
                  >
                    Request a Consultation
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
