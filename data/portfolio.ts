/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT
 * ─────────────────────────────────────────────────────────────
 *  Everything personal lives in this one file.
 *  Leave a field as "" or [] to hide it. Sections with no
 *  content disappear automatically (including their nav link).
 * ─────────────────────────────────────────────────────────────
 */

/* ───────────────────────── Types ───────────────────────── */

export type Profile = {
  name: string;
  title: string;
  tagline: string;
  bio: string[];
  location: string;
  email: string;
  /** Shown as text, e.g. "0953 400 5267". */
  phone: string;
  /** Dial link, e.g. "tel:+639534005267". */
  phoneHref: string;
  facebook: string;
  github: string;
  linkedin: string;
  photo: string;
  cv: string;
  availability: string;
};

export type SkillGroup = {
  title: string;
  description?: string;
  skills: string[];
};

export type TimelineEntry = {
  title: string;
  organization: string;
  location?: string;
  start?: string;
  end?: string;
  summary?: string;
  points?: string[];
  tags?: string[];
};

export type Project = {
  slug: string;
  name: string;
  summary?: string;
  description?: string;
  /** Context line, e.g. "Final Project · 4th Year, First Semester". */
  context?: string;
  role?: string;
  year?: string;
  /** Short category tags, e.g. ["IoT", "Academic Project"]. */
  tags?: string[];
  tech: string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
  highlights?: string[];
};

export type Certificate = {
  title: string;
  /** e.g. "Certificate of Attendance" */
  type?: string;
  issuer?: string;
  /** e.g. "Sept 12, 2026" */
  date?: string;
  /** e.g. "3 hours" */
  hours?: string;
  /** e.g. "Google Meet" */
  mode?: string;
  /** Credential / certificate code. */
  code?: string;
  /** Image in public/, e.g. "/certificates/cpp.jpg". */
  image?: string;
};

/* ───────────────────────── Profile ───────────────────────── */

export const profile: Profile = {
  name: "Diana Rose C. Gabaran",
  title: "BSIT Student | Aspiring Web Developer",
  tagline: "Learning, building, and growing through technology.",
  bio: [
    "I am a fourth-year BS Information Technology student at Northern Bukidnon State College with an interest in web development, UI/UX design, and database management. I value teamwork, attention to detail, and continuous learning, and I am looking for opportunities to apply my skills to real-world projects.",
  ],
  location: "Impasug-ong, Bukidnon, Philippines",
  email: "diagabaran@gmail.com",
  phone: "0953 400 5267",
  phoneHref: "tel:+639534005267",
  facebook: "https://www.facebook.com/share/1Jmxxm83R4/",
  github: "https://github.com/diagabaran",
  linkedin: "https://www.linkedin.com/in/dia-gabaran-0a3090447/",
  photo: "/profile.jpg",
  cv: "/cv.pdf",
  availability: "",
};

/* ───────────────────────── Skills ───────────────────────── */

export const skillGroups: SkillGroup[] = [
  {
    title: "Development",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Basic Programming",
      "MySQL",
      "Git",
      "GitHub",
    ],
  },
  {
    title: "Design & Systems",
    skills: ["UI/UX Design", "System Analysis and Design", "Software Testing"],
  },
  {
    title: "IT & Productivity",
    skills: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"],
  },
  {
    title: "Personal",
    skills: [
      "Communication",
      "Time Management",
      "Problem-Solving",
      "Teamwork",
      "Adaptability",
      "Willingness to Learn",
      "Attention to Detail",
      "Responsibility",
      "Critical Thinking",
    ],
  },
];

/* ───────────────────────── Education ───────────────────────── */

export const education: TimelineEntry[] = [
  {
    title: "BS Information Technology",
    organization: "Northern Bukidnon State College",
    tags: ["Fourth Year"],
  },
];

/* ──────────────── Work experience / OJT ──────────────── */

/** No work experience or OJT yet. Add entries here later and the section appears. */
export const experience: TimelineEntry[] = [];

/* ───────────────────────── Projects ───────────────────────── */

export const projects: Project[] = [
  {
    slug: "lpg-gas-leak-monitoring",
    name: "IoT-Based LPG Gas Leak Monitoring System",
    context: "Final Project · 4th Year, First Semester",
    summary: "An IoT-based system designed to monitor for LPG gas leaks.",
    tags: ["IoT"],
    tech: [],
    image: "/projects/lpg.jpg",
  },
  {
    slug: "devquest",
    name: "DevQuest",
    context: "Final Project · 3rd Year",
    summary: "A game built as a third-year final project.",
    tags: ["Academic Project"],
    tech: [],
    image: "/projects/devquest.jpg",
  },
  {
    slug: "bantayayuda",
    name: "BantayAyuda",
    context: "Capstone Project Documentation",
    tech: [],
    image: "/projects/capstone.jpg",
  },

  // Add more projects like this (uncomment and edit):
  // {
  //   slug: "my-project",
  //   name: "My Project",
  //   summary: "One or two lines about the project.",
  //   description: "Longer description shown in the Details modal.",
  //   context: "Final Project · 4th Year",
  //   tags: ["Academic Project"],
  //   role: "Frontend developer",
  //   year: "2026",
  //   tech: ["Next.js", "MySQL"],
  //   image: "/projects/my-project.png",
  //   liveUrl: "https://...",
  //   repoUrl: "https://github.com/...",
  //   highlights: ["Feature one", "Feature two"],
  // },
];

/* ───────────────────────── Certificates ───────────────────────── */

export const certificates: Certificate[] = [
  {
    title: "C++ Programming Part 2",
    type: "Certificate of Attendance",
    issuer: "Project Tuklas Teknolohiya",
    date: "Sept 12, 2026",
    hours: "3 hours",
    mode: "Google Meet",
    code: "PTTC06-025",
    image: "/certificates/cpp.jpg",
  },
  {
    title: "API: Interface Connecting The Modern Web",
    type: "Certificate of Participation",
    issuer: "Ethel Programming Computer Programming Services",
    date: "Sept 16, 2026",
    hours: "1 hour",
    mode: "Google Meet",
    image: "/certificates/api.jpg",
  },
  {
    title: "Code-Lab Hands-On Program: Lead, Build, Connect",
    type: "Certificate of Participation",
    issuer: "Ethel Programming Computer Programming Services",
    date: "Sept 29, 2026",
    hours: "1 hour",
    mode: "Google Meet",
    image: "/certificates/codelab.jpg",
  },
];

/* ───────────────────────── Contact ───────────────────────── */

export const contact = {
  /** OpenStreetMap embed for Impasug-ong town. Replace via openstreetmap.org → Share → HTML. */
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=125.00%2C8.25%2C125.10%2C8.35&layer=mapnik&marker=8.30%2C125.05",
};

/* ───────────────────────── SEO ───────────────────────── */

export const site = {
  /** Your deployed URL, e.g. "https://dianagabaran.vercel.app". Used for SEO tags. */
  url: "",
  /** Optional social preview image (1200×630), e.g. "/og.png". */
  ogImage: "",
};
