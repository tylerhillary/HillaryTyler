export type PortfolioProject = {
  slug: string;
  title: string;
  period?: string;
  summary: string;
  highlights?: string[];
  stack: string[];
  href: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "delivery-watch",
    title: "Delivery Watch - Waybilling & Tracking Platform",
    period: "Mar 2026",
    summary:
      "Built an enterprise-focused logistics dashboard for shipment creation, lifecycle management, and public waybill tracking with a typed operational model.",
    highlights: [
      "Implemented full shipment flow from creation to delivery with exception handling and tracking timeline events.",
      "Used schema-validated forms and persisted shipment state to keep operations, reporting, and customer tracking aligned."
    ],
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Zod", "React Hook Form"],
    href: "https://github.com/tylerhillary/deliveryWatch"
  },
  {
    slug: "ecommerce-mvp",
    title: "Ecommerce MVP - React Storefront",
    period: "Mar 2026",
    summary:
      "Developed a production-ready ecommerce storefront with route-based pages, typed state management, and persistent shopping cart behavior.",
    highlights: [
      "Implemented cart logic with localStorage persistence, computed totals, and quantity controls using React Context.",
      "Structured a scalable multi-page storefront experience with product, checkout, cart, and content routes."
    ],
    stack: ["React 18", "TypeScript", "Vite", "React Router", "Tailwind CSS"],
    href: "https://github.com/tylerhillary/Ecommerce"
  },
  {
    slug: "joona-technologies",
    title: "Joona Technologies - Full Stack Delivery",
    period: "Nov 2023 - Aug 2024",
    summary:
      "Developed and optimized software systems, strengthened security, and improved UX across contract workflows.",
    highlights: [
      "Enhanced encryption protocols to bolster data security.",
      "Mentored team members and collaborated with UX designers."
    ],
    stack: ["Full Stack", "Security", "UX Collaboration", "Optimization"],
    href: "/projects/joona-technologies"
  },
  {
    slug: "start-innovation-hub",
    title: "Start Innovation Hub - Product Engineering",
    period: "Sep 2019 - Nov 2023",
    summary:
      "Built robust software solutions, led agile execution, and improved reliability through strict code review culture.",
    highlights: [
      "Reduced recurring issues with disciplined debugging workflows.",
      "Led software engineering projects and product improvements."
    ],
    stack: ["React", "JavaScript", "Python", "Agile", "Code Review"],
    href: "/projects/start-innovation-hub"
  },
  {
    slug: "nimc-identity-operations",
    title: "NIMC - Identity Data Operations",
    period: "Duration Not Specified",
    summary:
      "Maintained and corrected critical identity records while resolving missing and suspended NIN cases.",
    highlights: [
      "Tracked identity data for high-integrity record quality.",
      "Resolved sensitive discrepancy and recovery cases."
    ],
    stack: ["IT Support", "Data Integrity", "Issue Resolution"],
    href: "/projects/nimc-identity-operations"
  },
  {
    slug: "freelance-tutor",
    title: "Freelance Software Engineering Tutor",
    period: "Freelance",
    summary:
      "Mentored aspiring engineers on fundamentals, software management, and practical problem-solving.",
    highlights: [
      "Built learner confidence through practical code-first coaching.",
      "Guided software management and engineering best practices."
    ],
    stack: ["Mentoring", "Curriculum", "Engineering Fundamentals"],
    href: "/projects/freelance-tutor"
  }
];

export const coreSkills = ["Javascript", "Python", "NextJs", "React", "Flutter", "Java", "TypeScript"];
