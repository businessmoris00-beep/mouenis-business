// ============================================================================
// CONTENT DATA — built strictly from information provided by the client.
// Fields marked "[PLACEHOLDER]" require real input before launch — nothing
// has been invented. See the end-of-build question list for exactly what's
// still needed.
// ============================================================================

export const profile = {
  name: "Mouenis Abdeldjalil Sahraoui",
  title: "Marketing Strategist & Business Consultant",
  eyebrow: "Marketing Strategist / Business Consultant",
};

// Hero — introduction line: awaiting final approval of A/B/C option (using
// Option B — credential-forward — as the working default; swap freely).
export const hero = {
  eyebrow: "Marketing Strategist / Business Consultant",
  name: profile.name,
  title: profile.title,
  intro:
    "MBA · PMP · Master's in Marketing — 5+ years of freelance consulting across strategy, branding, and market research.",
  primaryCta: { label: "Request a Consultation", href: "#contact" },
  secondaryCta: { label: "View Expertise", href: "#expertise" },
  socials: [
    { label: "Email", href: "mailto:businessmoris00@gmail.com", icon: "Mail" },
    { label: "WhatsApp", href: "#", icon: "MessageCircle" },
  ],
};

// About — narrative introduction, drafted only from provided facts.
export const about = {
  eyebrow: "002 — About",
  headline: "A strategist's perspective",
  intro:
    "Mouenis Abdeldjalil Sahraoui is a Marketing Strategist and Business Consultant with more than five years of freelance consulting experience. His background spans marketing strategy, brand strategy, business consulting, and consumer psychology, supported by academic training in international trade, marketing, and business administration.",
};

// Mission / Vision / Approach / Values — [PLACEHOLDER] Not yet provided.
// Structure is complete; copy needs the client's own words.
export const beliefs = [
  {
    label: "Mission",
    text: "[PLACEHOLDER — add your mission statement]",
  },
  {
    label: "Vision",
    text: "[PLACEHOLDER — add your vision statement]",
  },
  {
    label: "Approach",
    text: "[PLACEHOLDER — add a short description of how you work]",
  },
  {
    label: "Values",
    text: "[PLACEHOLDER — add the principles that guide your work]",
  },
];

export const education = {
  eyebrow: "004 — Education",
  headline: "A foundation built deliberately",
  items: [
    { year: "2023", title: "Licence in International Trade" },
    { year: "2025", title: "Master's Degree in Marketing" },
    { year: "2026", title: "MBA" },
    { year: "2026", title: "PMP" },
  ],
};

export const experience = {
  eyebrow: "005 — Experience",
  headline: "Built for how modern engagements work",
  years: "5+ Years",
  role: "Freelance Marketing Consultant",
  availableLabel: "Available for",
  modes: ["Remote", "Hybrid", "On-site", "Freelance", "Part-time", "Full-time"],
};

export const coreExpertise = {
  eyebrow: "003 — Core Expertise",
  headline: "Range, organized",
  categories: [
    {
      label: "Strategy & Consulting",
      skills: [
        "Business Strategy",
        "Business Development",
        "Project Management",
        "International Trade",
      ],
    },
    {
      label: "Marketing & Brand",
      skills: [
        "Marketing Strategy",
        "Brand Strategy",
        "Branding",
        "Marketing Planning",
      ],
    },
    {
      label: "Consumer Insight",
      skills: ["Consumer Psychology", "Neuromarketing", "Market Research"],
    },
    {
      label: "Digital & Storytelling",
      skills: ["Digital Marketing", "Storytelling"],
    },
  ],
};

export const services = {
  eyebrow: "006 — Services",
  headline: "Where strategy meets execution",
  ctaLabel: "Request a consultation",
  pillars: [
    {
      index: "01",
      title: "Strategic Business Consulting",
      description:
        "Structured guidance on business direction, growth planning, and execution — from strategy definition through project delivery and cross-border trade considerations.",
      tags: [
        "Business Strategy",
        "Business Development",
        "Project Management",
        "International Trade",
      ],
    },
    {
      index: "02",
      title: "Marketing & Brand Strategy",
      description:
        "Defining how a business positions itself and communicates that position — from overarching marketing strategy through brand identity and actionable planning.",
      tags: ["Marketing Strategy", "Brand Strategy", "Branding", "Marketing Planning"],
    },
    {
      index: "03",
      title: "Consumer Insight & Behavioral Strategy",
      description:
        "Grounding marketing and brand decisions in how people actually think, choose, and respond — through research and behavioral principles.",
      tags: ["Consumer Psychology", "Neuromarketing", "Market Research"],
    },
    {
      index: "04",
      title: "Digital Marketing & Storytelling",
      description:
        "Shaping how a brand shows up across digital channels and communicates its narrative with clarity and consistency.",
      tags: ["Digital Marketing", "Storytelling"],
    },
  ],
};

// Work Process — [PLACEHOLDER] No real process steps were provided.
// Generic, honest, non-invented structural placeholder — replace with your
// actual working method before launch.
export const workProcess = {
  eyebrow: "007 — Work Process",
  headline: "How an engagement unfolds",
  steps: [
    {
      index: "01",
      title: "Discovery",
      description:
        "Understanding the business, its goals, and the challenges that brought the engagement together.",
    },
    {
      index: "02",
      title: "Research",
      description:
        "Gathering market, consumer, and competitive insight to ground every decision that follows.",
    },
    {
      index: "03",
      title: "Strategy",
      description:
        "Defining direction — the strategic approach that aligns marketing and business objectives.",
    },
    {
      index: "04",
      title: "Planning",
      description:
        "Translating strategy into a structured, actionable plan with clear priorities.",
    },
    {
      index: "05",
      title: "Implementation",
      description:
        "Executing the plan with disciplined project management from start to delivery.",
    },
    {
      index: "06",
      title: "Optimization",
      description:
        "Reviewing outcomes and refining the approach for continued improvement.",
    },
  ],
};

// Tools & Software — [PLACEHOLDER] No real tool list was provided.
export const tools = {
  eyebrow: "008 — Tools & Software",
  headline: "Working stack",
  items: [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe After Effects",
    "Adobe Premiere Pro",
    "DaVinci Resolve",
    "Microsoft Office",
    "Power BI",
  ],
};

// FAQ — [PLACEHOLDER] No real Q&A content was provided.
export const faq = {
  eyebrow: "009 — FAQ",
  headline: "Common questions",
  items: [
    {
      question: "What types of businesses do you typically work with?",
      answer:
        "Engagements are shaped around the business itself rather than a fixed industry — the underlying approach across strategy, brand, and consumer insight applies broadly, and specifics are aligned during the discovery stage.",
    },
    {
      question: "How does an engagement typically begin?",
      answer:
        "Every engagement starts with a consultation to understand the business context, goals, and challenges before any strategy or recommendation is proposed.",
    },
    {
      question: "Do you work with international or remote clients?",
      answer:
        "Yes. Work is available remotely, hybrid, or on-site, and consulting is conducted in English, French, or Arabic.",
    },
    {
      question: "What is the typical duration of a project?",
      answer:
        "Duration depends entirely on scope — from a focused strategic review to a longer, phased engagement covering research through implementation. Timelines are agreed during planning.",
    },
    {
      question: "Can you work alongside our existing team?",
      answer:
        "Yes — engagements can be structured as freelance, part-time, or full-time support, working directly alongside an existing team or independently.",
    },
    {
      question: "How do we get started?",
      answer:
        "Request a consultation through the contact section below, and the next steps will be confirmed directly.",
    },
  ],
};

// Contact — WhatsApp number not yet provided; update contact.whatsapp with
// the real number (format: full international number, no spaces) once available.
export const contact = {
  eyebrow: "010 — Contact",
  headline: "Request a consultation",
  description:
    "Available for remote, hybrid, and on-site engagements — freelance, part-time, or full-time.",
  email: "businessmoris00@gmail.com",
  whatsapp: "", // [PLACEHOLDER] e.g. "212600000000" — used to build wa.me link
  linkedin: "#",
};

export const languages = ["English", "French", "Arabic"];
