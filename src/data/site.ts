/**
 * Single source of truth for all portfolio content.
 * Anything marked `placeholder: true` (or containing "PLACEHOLDER") is
 * information that is not yet known — replace it before publishing.
 */

export const site = {
  name: "Jitesh Silhi",
  title: "Software Engineer",
  role: "C++ backend engineer",
  company: "Amadeus Labs",
  location: "Bengaluru, India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jiteshsilhi.github.io",
  description:
    "Jitesh Silhi is a C++ backend software engineer at Amadeus Labs, building and optimising high-throughput production systems in C++, SQL and Python on Linux and Azure.",
  tagline:
    "I make high-throughput production systems faster, steadier and easier to run — and I care about the details most people never see.",
  email: "silhi811@gmail.com",
  resume: "/Jitesh_Silhi_Resume.pdf",
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

export const metrics = [
  { value: "14h → 3h", label: "Batch runtime, PDR history processing" },
  { value: "4", label: "Production apps migrated, C++14 → C++17" },
  { value: "60–80K", label: "TPS on cloud systems kept stable through it" },
  { value: "30%", label: "Faster incident resolution" },
] as const;

export const about = {
  title: "Engineering with an eye for the details.",
  paragraphs: [
    "I'm a software engineer at Amadeus Labs in Bengaluru, working on the backend systems behind airline reservations. Most of my day is C++, SQL and production — the layer where hours, milliseconds and edge cases genuinely matter.",
    "I like inheriting a slow or tangled system, finding out where the time actually goes, and making it measurably better. That has meant taking a batch run from 14 hours down to 3, moving production applications to C++17, and owning a customer-requested tool from first idea to a new revenue stream.",
    "Outside work I build small web products — this site and Daily Filmi Games among them — and I'm picking up Go. It keeps my sense of design and craft sharp.",
  ],
  principles: [
    {
      title: "Investigate first",
      body: "Understand the system and measure where the time goes before changing anything.",
    },
    {
      title: "Production is the product",
      body: "Monitoring, release validation and documentation are part of the work, not an afterthought.",
    },
    {
      title: "Own it end to end",
      body: "From requirements and roadmap through to deployment and support.",
    },
  ],
  education: {
    school: "Thapar Institute of Engineering & Technology",
    degree: "B.E. Computer Engineering",
    period: "2019 – 2023",
    detail: "GPA 8.78 · Patiala, India",
  },
  recognition: [
    {
      title: "High Flyer Award",
      detail: "Exceptional Q1 2025 performance, Reservation Dept.",
      year: "2025",
    },
    {
      title: "Best Internship Project",
      detail: "Top project among 12 interns, Reservation Dept.",
      year: "2023",
    },
    {
      title: "Merit Scholarship",
      detail: "₹1,17,000 for first-year academic excellence",
      year: "2019",
    },
  ],
} as const;

export type Role = {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  headline: string;
  bullets: { text: string; emphasis?: string }[];
};

export const experience: Role[] = [
  {
    title: "Software Engineer II",
    company: "Amadeus Labs",
    location: "Bengaluru, India",
    start: "Apr 2026",
    end: "Present",
    current: true,
    headline: "New revenue stream",
    bullets: [
      {
        text: "Owned and delivered a production-grade, customer-requested tool end to end — from inception through a phased roadmap to deployment — which generated a new revenue stream.",
        emphasis: "new revenue stream",
      },
      {
        text: "Worked with senior engineers and product owners to define roadmaps and drive implementation phases towards full production integration.",
      },
    ],
  },
  {
    title: "Software Engineer I",
    company: "Amadeus Labs",
    location: "Bengaluru, India",
    start: "Jul 2023",
    end: "Mar 2026",
    headline: "14h → 3h",
    bullets: [
      {
        text: "Led a multi-phase optimisation of the PDR History Processing flow, taking batch runtime from 14h to 3h (~79%) by parallelising PREP/FEED jobs and adding targeted indexing — saving 11h of recovery time per failure.",
        emphasis: "14h to 3h (~79%)",
      },
      {
        text: "Migrated 4 production-grade applications from C++14 to C++17 and upgraded middleware to meet compliance and security standards, keeping cloud-hosted systems handling 60,000–80,000 TPS stable.",
        emphasis: "4 production-grade applications",
      },
      {
        text: "Contributed to the Azure cloud migration by implementing cost forecasting through internal APIs, supporting data-driven infrastructure planning.",
      },
      {
        text: "Owned the operational health of several team-owned services: routine upgrades, bug fixes and release validation across test and production.",
      },
      {
        text: "Reduced incident resolution time by 30% through better documentation, alert tuning and active production monitoring.",
        emphasis: "30%",
      },
    ],
  },
  {
    title: "Software Development Intern",
    company: "Amadeus Labs",
    location: "Bengaluru, India",
    start: "Feb 2023",
    end: "Jun 2023",
    headline: "Best of 12",
    bullets: [
      {
        text: "Built a C++/SQL backend feature that automates patching of expired PNRs in a legacy reservation system through shell scripts; authored the design document and made it production-ready.",
      },
      {
        text: "Used SonarQube to find and remove code smells, improving quality and maintainability.",
      },
      {
        text: "Aligned the implementation with client expectations across Reservation teams. Selected as Best Internship Project among 12 interns.",
        emphasis: "Best Internship Project among 12 interns",
      },
    ],
  },
];

export type Project = {
  index: string;
  name: string;
  status: string;
  year: string;
  summary: string;
  figures: { value: string; label: string }[];
  highlights: { title: string; body: string }[];
  stack: string[];
  links: { label: string; href: string; placeholder?: boolean }[];
};

export const projects: Project[] = [
  {
    index: "01",
    name: "Daily Filmi Games",
    status: "Live",
    year: "2026",
    summary:
      "Free daily pop-culture puzzles for India. Guess the film from emojis, or the celebrity from five graded hints — one puzzle set a day, the same for everyone, resetting at midnight IST.",
    figures: [
      { value: "1,000+", label: "Films in the puzzle pool" },
      { value: "500+", label: "Celebrities, 5 hints each" },
      { value: "0", label: "Databases, 0 runtime dependencies" },
    ],
    highlights: [
      {
        title: "Answers never reach the browser",
        body: "Guesses are checked at the edge and an answer is only revealed once a puzzle ends, so there is nothing to find in DevTools.",
      },
      {
        title: "Stateless by design",
        body: "Progress lives in an HMAC-signed cookie instead of a database, keeping the whole product on a free tier.",
      },
      {
        title: "Deterministic, secret daily rotation",
        body: "A seeded shuffle schedules each day's puzzles; typo-tolerant matching uses normalised Levenshtein distance.",
      },
      {
        title: "Quiet, considered interface",
        body: "Editorial type, automatic light/dark, haptics and sound toggles, reduced-motion support — all under a strict CSP.",
      },
    ],
    stack: ["Cloudflare Workers", "JavaScript", "Web Crypto API", "HTML & CSS"],
    links: [
      { label: "Play it live", href: "https://daily.playguess.workers.dev" },
      // PLACEHOLDER: add the repository URL when it is published.
      { label: "Source code", href: "#", placeholder: true },
    ],
  },
];

export type StackGroup = {
  label: string;
  items: { name: string; primary?: boolean; note?: string }[];
};

export const stack: StackGroup[] = [
  {
    label: "Languages",
    items: [
      { name: "C++", primary: true, note: "14 / 17" },
      { name: "SQL" },
      { name: "Python" },
      { name: "Shell" },
    ],
  },
  {
    label: "Foundations",
    items: [
      { name: "Object-oriented design" },
      { name: "Multithreading" },
      { name: "Memory management" },
      { name: "Performance optimisation", primary: true },
    ],
  },
  {
    label: "Platforms & data",
    items: [{ name: "Linux" }, { name: "Azure" }, { name: "Oracle" }],
  },
  {
    label: "Tooling",
    items: [{ name: "Git" }, { name: "Jenkins" }, { name: "Splunk" }, { name: "SonarQube" }],
  },
  {
    label: "Ways of working",
    items: [
      { name: "SAFe Agile" },
      { name: "Release validation" },
      { name: "Production monitoring" },
      { name: "Incident response" },
    ],
  },
  {
    label: "Building on the side",
    items: [
      { name: "TypeScript" },
      { name: "Next.js" },
      { name: "Cloudflare Workers" },
      { name: "Go", note: "learning" },
    ],
  },
];

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  placeholder?: boolean;
  download?: boolean;
};

export const contact = {
  title: "Have a system that needs to be faster, or a problem worth solving?",
  links: [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/jiteshsilhi",
      href: "https://www.linkedin.com/in/jiteshsilhi/",
    },
    {
      label: "GitHub",
      value: "github.com/jiteshsilhi",
      href: "https://github.com/jiteshsilhi",
    },
    { label: "Résumé", value: "Download PDF", href: site.resume, download: true },
  ] as ContactLink[],
};
