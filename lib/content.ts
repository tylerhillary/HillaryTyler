/**
 * Single source of truth for every piece of copy on the site.
 *
 * Pages and sections are pure presentation over this module: nothing renders a
 * hard-coded string that a future edit would have to hunt down in JSX. Types are
 * exported so a typo in a slug or a missing field fails at build time.
 */

export type ProjectKind = "product" | "engagement";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Fact = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Short name used in dense UI (cards, command palette, breadcrumbs). */
  shortTitle: string;
  kind: ProjectKind;
  category: string;
  period: string;
  /** One-line hook shown under the card title. */
  tagline: string;
  summary: string;
  /** Case-study narrative. */
  context: string;
  approach: string[];
  outcome: string[];
  facts: Fact[];
  stack: string[];
  links: ProjectLink[];
  featured: boolean;
  /** Two-stop gradient used for the card's signature glow. */
  accent: [string, string];
};

export type ExperienceEntry = {
  period: string;
  role: string;
  org: string;
  summary: string;
  bullets: string[];
  tags: string[];
};

export type SkillGroup = {
  title: string;
  caption: string;
  skills: { name: string; level: number }[];
};

export type EducationEntry = {
  kind: string;
  title: string;
  org: string;
  period: string;
  detail: string;
};

/* -------------------------------------------------------------------------- */
/* Site                                                                        */
/* -------------------------------------------------------------------------- */

export const site = {
  name: "Hillary Tyler",
  initials: "HT",
  role: "Software Engineer",
  title: "Hillary Tyler — Software Engineer",
  description:
    "Full-stack software engineer building production systems with a focus on reliability, performance, and interface craft. Next.js, React, TypeScript, Python and Flutter.",
  heroLine: "Software that ships fast and",
  heroAccent: "stays understandable.",
  intro:
    "Full-stack engineer with five years across product delivery, performance work, and security-minded implementation. I design the architecture, write the code, and sweat the interface details that make software feel considered.",
  availability: "Available for full-stack roles & collaboration",
  email: "tylerhillary03@gmail.com",
  phone: "08128204201",
  phoneHref: "tel:+2348128204201",
  resumeHref: "#contact",
  socials: [
    { label: "GitHub", href: "https://github.com/tylerhillary", handle: "@tylerhillary" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "Hillary Tyler" },
    { label: "Email", href: "mailto:tylerhillary03@gmail.com", handle: "tylerhillary03@gmail.com" }
  ]
} as const;

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" }
] as const;

export const stats: Fact[] = [
  { label: "Years building", value: "5+" },
  { label: "Projects delivered", value: "50" },
  { label: "Clients served", value: "20" },
  { label: "Technologies", value: "15" }
];

/* -------------------------------------------------------------------------- */
/* Work                                                                        */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    slug: "delivery-watch",
    title: "Delivery Watch — Waybilling & Tracking Platform",
    shortTitle: "Delivery Watch",
    kind: "product",
    category: "Logistics Platform",
    period: "Mar 2026",
    tagline: "Enterprise shipment lifecycle, from waybill creation to public tracking.",
    summary:
      "An enterprise-focused logistics dashboard for shipment creation, lifecycle management, and public waybill tracking, built on a typed operational model.",
    context:
      "Operations teams and customers need the same shipment truth from opposite ends: staff need to create, correct and escalate waybills, while recipients need a public tracking view that never exposes internal state. Delivery Watch models both from one typed source.",
    approach: [
      "Modelled the shipment lifecycle as an explicit, typed state machine so every transition — creation, in-transit, exception, delivery — is a value the UI can render rather than an implicit flag.",
      "Built schema-validated forms with Zod and React Hook Form, so invalid waybills are rejected at the edge instead of corrupting downstream reporting.",
      "Persisted shipment state so operations, reporting, and the public tracking page always resolve to the same record.",
      "Designed a tracking timeline that renders exception handling as first-class events, not error strings."
    ],
    outcome: [
      "One operational model serves the internal dashboard and the public waybill lookup without duplicated logic.",
      "Exception cases are visible and actionable in the timeline rather than buried in support threads."
    ],
    facts: [
      { label: "Role", value: "Design & Engineering" },
      { label: "Type", value: "Enterprise dashboard" },
      { label: "Year", value: "2026" }
    ],
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Zod", "React Hook Form"],
    links: [{ label: "View source", href: "https://github.com/tylerhillary/deliveryWatch" }],
    featured: true,
    accent: ["#7C5CFF", "#22D3EE"]
  },
  {
    slug: "ecommerce-mvp",
    title: "Ecommerce MVP — React Storefront",
    shortTitle: "Ecommerce MVP",
    kind: "product",
    category: "Commerce",
    period: "Mar 2026",
    tagline: "A production-shaped storefront with typed state and a cart that survives reloads.",
    summary:
      "A production-ready ecommerce storefront with route-based pages, typed state management, and persistent shopping cart behaviour.",
    context:
      "Most storefront MVPs fall apart at the cart: state lives in a component, a refresh wipes it, and totals drift from line items. This build treats the cart as the core domain object and everything else as views onto it.",
    approach: [
      "Centralised cart state in React Context with a typed reducer, so quantity controls and computed totals derive from one authority.",
      "Persisted the cart to localStorage with a hydration path that survives reloads without flashing an empty state.",
      "Structured product, cart, checkout and content routes with React Router for a scalable multi-page experience.",
      "Kept the build lean on Vite so iteration stays instant as the catalogue grows."
    ],
    outcome: [
      "Totals, quantities and line items can never disagree — they are computed from a single typed store.",
      "The route structure leaves room for real payments and a catalogue API without a rewrite."
    ],
    facts: [
      { label: "Role", value: "Frontend Architecture" },
      { label: "Type", value: "Storefront MVP" },
      { label: "Year", value: "2026" }
    ],
    stack: ["React 18", "TypeScript", "Vite", "React Router", "Tailwind CSS"],
    links: [{ label: "View source", href: "https://github.com/tylerhillary/Ecommerce" }],
    featured: true,
    accent: ["#F59E0B", "#F472B6"]
  },
  {
    slug: "joona-technologies",
    title: "Joona Technologies — Full Stack Delivery",
    shortTitle: "Joona Technologies",
    kind: "engagement",
    category: "Full Stack Engineering",
    period: "Nov 2023 — Aug 2024",
    tagline: "Operations software, hardened encryption, and a contract flow people finished.",
    summary:
      "Developed and optimised internal software systems, strengthened encryption, and reworked the contract experience alongside the design team.",
    context:
      "Joona ran its operations on internal software that had grown faster than its structure. The work spanned improving the systems teams depended on daily and raising the security bar on the data moving through them.",
    approach: [
      "Developed software solutions that removed manual steps from day-to-day company operations.",
      "Enhanced encryption protocols to bolster data security across the platform.",
      "Optimised contract page functionality so the flow users abandoned became one they completed.",
      "Collaborated with UX designers to keep implementation coherent with the design direction."
    ],
    outcome: [
      "A measurably smoother contract experience and a stronger security posture on sensitive data.",
      "Mentored teammates, spreading review habits and implementation patterns beyond my own commits."
    ],
    facts: [
      { label: "Role", value: "Full Stack Developer" },
      { label: "Focus", value: "Operations & Security" },
      { label: "Duration", value: "10 months" }
    ],
    stack: ["Full Stack", "Encryption", "UX Collaboration", "Performance", "Mentoring"],
    links: [],
    featured: false,
    accent: ["#22D3EE", "#34D399"]
  },
  {
    slug: "start-innovation-hub",
    title: "Start Innovation Hub — Product Engineering",
    shortTitle: "Start Innovation Hub",
    kind: "engagement",
    category: "Product Engineering",
    period: "Sep 2019 — Nov 2023",
    tagline: "Four years of shipping, and a review culture that made regressions rare.",
    summary:
      "Built full-stack applications, led agile delivery, and drove reliability through a disciplined code review culture.",
    context:
      "Four years inside a product team where I moved from writing features to setting how features got written — the review protocols, the debugging workflow, and the communication channels that keep a project moving.",
    approach: [
      "Built robust full-stack applications against real organisational needs rather than speculative requirements.",
      "Instituted rigorous code review protocols that measurably reduced recurring software issues.",
      "Optimised performance through strategic enhancements instead of scattered micro-fixes.",
      "Led engineering projects with agile methodologies and established clear communication channels across the team."
    ],
    outcome: [
      "Fewer repeat defects: bugs were caught in review rather than in production.",
      "Projects progressed predictably because status and blockers were visible by default."
    ],
    facts: [
      { label: "Role", value: "Full Stack Developer" },
      { label: "Focus", value: "Delivery & Reliability" },
      { label: "Duration", value: "4 years" }
    ],
    stack: ["React", "JavaScript", "Python", "Agile", "Code Review", "Debugging"],
    links: [],
    featured: false,
    accent: ["#7C5CFF", "#A78BFA"]
  },
  {
    slug: "nimc-identity-operations",
    title: "NIMC — Identity Data Operations",
    shortTitle: "NIMC",
    kind: "engagement",
    category: "Data Integrity",
    period: "Duration not specified",
    tagline: "High-integrity work on records where a wrong row is a person's problem.",
    summary:
      "Maintained and corrected critical identity records, resolving missing and suspended NIN cases in the national database.",
    context:
      "Identity data has no tolerance for approximation. Every record traced back to a citizen whose access to services depended on it being right.",
    approach: [
      "Tracked citizen identity data to ensure accuracy and integrity across the database.",
      "Investigated and resolved cases of missing or suspended National Identification Numbers.",
      "Rectified data discrepancies without collateral damage to adjacent records."
    ],
    outcome: [
      "Sensitive discrepancy and recovery cases closed with the record restored, not merely flagged.",
      "A working habit of treating data quality as a correctness problem, not a cleanup chore."
    ],
    facts: [
      { label: "Role", value: "IT Support Staff" },
      { label: "Focus", value: "Record Integrity" },
      { label: "Domain", value: "National Identity" }
    ],
    stack: ["IT Support", "Data Integrity", "Case Resolution", "Database Correction"],
    links: [],
    featured: false,
    accent: ["#34D399", "#22D3EE"]
  },
  {
    slug: "freelance-tutor",
    title: "Software Engineering Tutor — Freelance",
    shortTitle: "Engineering Tutor",
    kind: "engagement",
    category: "Mentorship",
    period: "Ongoing",
    tagline: "Teaching the fundamentals that make the frameworks obvious.",
    summary:
      "Mentoring aspiring engineers on fundamentals, software management principles, and practical problem-solving.",
    context:
      "Newer engineers rarely struggle with syntax — they struggle with decomposition, naming, and knowing which problem to solve first. That is what the sessions target.",
    approach: [
      "Coached code-first: every concept lands in something the learner runs and breaks themselves.",
      "Guided software management principles and engineering best practices alongside the technical work.",
      "Built confidence by making problem-solving a repeatable process rather than an act of inspiration."
    ],
    outcome: [
      "Learners who can read unfamiliar code and reason about it without hand-holding.",
      "A sharper instinct in my own work for what is genuinely simple versus merely familiar."
    ],
    facts: [
      { label: "Role", value: "Tutor & Mentor" },
      { label: "Focus", value: "Fundamentals" },
      { label: "Format", value: "One-to-one" }
    ],
    stack: ["Mentoring", "Curriculum", "Problem Solving", "Best Practices"],
    links: [],
    featured: false,
    accent: ["#F472B6", "#7C5CFF"]
  }
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/* -------------------------------------------------------------------------- */
/* Experience                                                                  */
/* -------------------------------------------------------------------------- */

export const experience: ExperienceEntry[] = [
  {
    period: "Nov 2023 — Aug 2024",
    role: "Full Stack Developer",
    org: "Joona Technologies",
    summary: "Improved operations software, hardened encryption, and reworked the contract flow.",
    bullets: [
      "Developed software solutions to improve company operations",
      "Enhanced encryption protocols to bolster data security",
      "Optimised contract page functionality to enhance user experience",
      "Mentored team members, providing guidance and support",
      "Collaborated with UX design teams to ensure coherent design alignment"
    ],
    tags: ["Full Stack", "Security", "UX"]
  },
  {
    period: "Sep 2019 — Nov 2023",
    role: "Full Stack Software Developer",
    org: "Start Innovation Hub",
    summary: "Shipped full-stack products and set the review culture that kept them stable.",
    bullets: [
      "Built robust software solutions to meet organisational needs",
      "Reduced software issues by implementing rigorous code review protocols",
      "Optimised software performance through strategic enhancements",
      "Troubleshot and resolved bugs, enhancing product functionality",
      "Led software engineering projects with agile methodologies"
    ],
    tags: ["React", "Python", "Agile"]
  },
  {
    period: "Nov 2021 — Jul 2025",
    role: "B.Sc. Software Engineering",
    org: "Topfaith University, Mkpatak",
    summary: "Formal foundation running in parallel with professional delivery.",
    bullets: [
      "Combined academic computer science grounding with live product execution",
      "Applied coursework directly to shipped client and organisational software"
    ],
    tags: ["Education"]
  },
  {
    period: "Ongoing",
    role: "Software Engineering Tutor",
    org: "Freelance",
    summary: "Mentoring upcoming engineers on fundamentals and problem-solving.",
    bullets: [
      "Mentored aspiring software engineers, fostering a passion for problem-solving",
      "Provided guidance on software management principles and best practices"
    ],
    tags: ["Mentoring"]
  }
];

/* -------------------------------------------------------------------------- */
/* Skills                                                                      */
/* -------------------------------------------------------------------------- */

export const skillGroups: SkillGroup[] = [
  {
    title: "Engineering",
    caption: "Where most of the hours go",
    skills: [
      { name: "Software Development", level: 95 },
      { name: "JavaScript", level: 94 },
      { name: "React", level: 93 },
      { name: "Python", level: 92 },
      { name: "Software Architecture", level: 90 }
    ]
  },
  {
    title: "Product & Craft",
    caption: "Turning systems into interfaces",
    skills: [
      { name: "UI / UX Design", level: 88 },
      { name: "Mobile App Programming", level: 85 },
      { name: "Performance Optimisation", level: 88 },
      { name: "Testing & Code Review", level: 91 },
      { name: "Project Management", level: 86 }
    ]
  }
];

export const toolbelt = [
  "TypeScript",
  "React",
  "Next.js",
  "Python",
  "Java",
  "Flutter",
  "Tailwind CSS",
  "Firebase",
  "Node.js",
  "Zod",
  "Vite",
  "Git",
  "REST APIs",
  "Figma",
  "Agile"
];

export const principles = [
  {
    title: "Types are documentation",
    body: "A model that makes invalid states unrepresentable saves more time than any test suite written after the fact."
  },
  {
    title: "Review is the product",
    body: "Rigorous code review is the cheapest reliability work available. It is where recurring issues stop recurring."
  },
  {
    title: "Interfaces are engineering",
    body: "Motion, hierarchy and spacing are not decoration — they are how a user understands the system underneath."
  }
];

/* -------------------------------------------------------------------------- */
/* Education                                                                   */
/* -------------------------------------------------------------------------- */

export const education: EducationEntry[] = [
  {
    kind: "Degree",
    title: "B.Sc. Software Engineering",
    org: "Topfaith University, Mkpatak",
    period: "Nov 2021 — Jul 2025",
    detail: "Software engineering foundation completed alongside professional delivery work."
  },
  {
    kind: "Certification",
    title: "Microsoft Excel",
    org: "Professional certification",
    period: "Completed",
    detail: "Data handling and reporting fundamentals for operational contexts."
  },
  {
    kind: "Language",
    title: "English — Advanced",
    org: "Professional working proficiency",
    period: "Fluent",
    detail: "Comfortable leading reviews, documentation and client-facing communication."
  }
];
