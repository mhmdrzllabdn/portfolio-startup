import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: 1,
    title: "PKL Digital Archive Platform",
    slug: "pkl-digital-archive",
    category: "WEB APPLICATION & ARCHIVE SYSTEM",
    year: "2026",
    summary:
      "A web-based digital archive system I built to organize student internship (PKL) reports, incoming letters, and evaluation documents in one searchable place.",
    description:
      "The PKL Digital Archive Platform is a web application designed to replace manual paper filing for student internship (Praktik Kerja Lapangan) records. It connects students, supervising teachers, and school administrators through a structured document submission, review, and archiving workflow.",
    problem:
      "When internship letters, student reports, and evaluation sheets are stored in physical binders or scattered across different folders, keeping track of who has submitted what becomes frustrating. Finding an old report or checking whether a supervisor has approved a document takes far too much manual effort.",
    solution:
      "I built a web platform that centralizes internship documents into a relational database. Students can upload their PDF reports and track approval statuses, supervising teachers can review submissions and leave feedback, and administrators can search or filter records by category, department, class, or registration ID.",
    role: "Web Developer — Designed the database schema, built the backend API and authentication guards, and created the frontend pages for document management.",
    architectureDetails: [
      "Document Classification & Upload — Structured forms for uploading internship letters, final reports, and certificates with PDF validation.",
      "Role-Based Access Control (RBAC) — Separate permissions and views for Administrators, Supervising Teachers, Active Students, and Alumni.",
      "Review & Approval Workflow — Status transitions (Pending, Approved, Rejected/Revision) with supervisor notes and timestamps.",
      "Fast Search & Filtering — Filter archive records by registration code, document title, department, class, or verification status.",
      "Relational Data Model — 8 database entities (Users, Reports, Departments, Classes, FileMetadata, Comments, DownloadHistory, AuditLogs) managed with Prisma ORM and PostgreSQL/MySQL.",
      "Activity & Audit Logging — Tracks document downloads and status changes so administrators have a clear history of updates.",
    ],
    keyAchievements: [
      "Learned how to design a multi-table relational database schema that reflects real school internship workflows.",
      "Gained hands-on experience connecting a React frontend to a Node.js/Express REST API with JWT authentication.",
      "Built practical file upload handling and status tracking from submission through supervisor approval.",
      "Created an interface that makes searching and filtering archive records straightforward on both desktop and mobile.",
    ],
    coverImage: "/images/arsip-beranda.png",
    liveUrl: "",
    repoUrl: "https://github.com/mhmdrzllabdn",
    status: "completed",
    isFeatured: true,
    sortOrder: 1,
    startDate: "2025-10-01",
    endDate: "2026-03-15",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MySQL",
      "Prisma ORM",
      "Tailwind CSS",
      "REST API",
    ],
  },
  {
    id: 2,
    title: "Personal Developer Portfolio",
    slug: "personal-portfolio",
    category: "PERSONAL WEBSITE",
    year: "2026",
    summary:
      "My personal portfolio website built to share the projects I've worked on, how I approach web development, and an interactive preview of my archive system.",
    description:
      "I built this portfolio from scratch using Next.js, TypeScript, and Tailwind CSS. Beyond displaying static information, it includes an interactive simulation of my PKL Digital Archive Platform and a working contact API connected to PostgreSQL.",
    problem:
      "I wanted a personal space on the web to document my projects and learning progress honestly—something that shows actual screenshots, code structure, and working interfaces rather than just a list of skills on a page.",
    solution:
      "I designed an editorial-style layout with an interactive project preview modal, a searchable technology directory, and a backend contact endpoint with server-side input validation, rate limiting, and PostgreSQL storage.",
    role: "Web Developer — Designed the layout, wrote the frontend components, and implemented the contact API and database integration.",
    architectureDetails: [
      "Next.js App Router — Server and client components organized by layout, sections, modals, and reusable UI elements.",
      "Interactive Project Preview — Built-in simulation modal allowing visitors to explore the PKL archive interface and folder structure.",
      "Contact API & Validation — Custom POST endpoint (/api/contact) with input validation, honeypot spam protection, rate limiting, and PostgreSQL persistence.",
      "Responsive Editorial Layout — Clean typography and grid structure adapted for mobile phones, tablets, and desktop screens.",
    ],
    keyAchievements: [
      "Practiced structuring a complete Next.js and TypeScript codebase with clean separation between UI components and data.",
      "Implemented server-side security headers (CSP, HSTS, X-Frame-Options) and input validation.",
      "Deployed the live website on Vercel with automated database table initialization.",
    ],
    coverImage: "/images/pkl-structure-frontend.png",
    liveUrl: "https://mhmdrzllabdn.vercel.app",
    repoUrl: "https://github.com/mhmdrzllabdn/portfolio-startup",
    status: "completed",
    isFeatured: true,
    sortOrder: 2,
    startDate: "2026-01-15",
    endDate: "2026-11-01",
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Node.js",
      "Git",
      "GitHub",
    ],
  },
];
