import { Technology } from "@/types";

export const technologiesData: Technology[] = [
  // 1. Frontend
  {
    id: 1,
    name: "HTML5",
    category: "frontend",
    group: "Frontend",
    description:
      "I use semantic HTML tags to structure web pages clearly, build forms, and make sure content is readable across browsers.",
    documentationUrl: "https://developer.mozilla.org/en-US/docs/Glossary/HTML5",
    badge: "Markup",
  },
  {
    id: 2,
    name: "CSS3",
    category: "frontend",
    group: "Frontend",
    description:
      "Used for styling page layouts with Flexbox and Grid, adjusting spacing for mobile screens, and adding subtle hover transitions.",
    documentationUrl: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    badge: "Styling",
  },
  {
    id: 3,
    name: "JavaScript",
    category: "frontend",
    group: "Frontend",
    description:
      "My core language for handling button clicks, form validation, interactive modals, and fetching data from backend APIs.",
    documentationUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    badge: "Language",
  },
  {
    id: 4,
    name: "TypeScript",
    category: "frontend",
    group: "Frontend",
    description:
      "I use TypeScript in React and Next.js projects like this portfolio to catch typos and data structure mistakes while coding.",
    documentationUrl: "https://www.typescriptlang.org",
    badge: "Typed JS",
  },
  {
    id: 5,
    name: "React",
    category: "frontend",
    group: "Frontend",
    description:
      "Used to build component-based user interfaces, manage interactive state (like search filters and tabs), and connect frontend pages to APIs.",
    documentationUrl: "https://react.dev",
    badge: "UI Library",
  },
  {
    id: 6,
    name: "Tailwind CSS",
    category: "frontend",
    group: "Frontend",
    description:
      "My go-to styling tool for building responsive layouts quickly and keeping spacing, typography, and colors consistent.",
    documentationUrl: "https://tailwindcss.com",
    badge: "Utility CSS",
  },
  {
    id: 7,
    name: "Bootstrap",
    category: "frontend",
    group: "Frontend",
    description:
      "Used in earlier web projects and school assignments to put together responsive grids, navigation bars, and form layouts.",
    documentationUrl: "https://getbootstrap.com",
    badge: "CSS Framework",
  },

  // 2. Backend
  {
    id: 8,
    name: "PHP",
    category: "backend",
    group: "Backend",
    description:
      "Used for server-side form handling, connecting web pages to MySQL databases, and building classic CRUD web applications.",
    documentationUrl: "https://www.php.net",
    badge: "Server-Side",
  },
  {
    id: 9,
    name: "Node.js",
    category: "backend",
    group: "Backend",
    description:
      "I use Node.js (often with Express or Next.js API routes) to run JavaScript on the server, handle file uploads, and query databases.",
    documentationUrl: "https://nodejs.org",
    badge: "Runtime",
  },
  {
    id: 10,
    name: "REST API",
    category: "backend",
    group: "Backend",
    description:
      "How I connect frontend React pages with backend data—sending and receiving JSON over HTTP endpoints for login, search, and CRUD tasks.",
    documentationUrl: "https://restfulapi.net",
    badge: "API Pattern",
  },

  // 3. Database
  {
    id: 11,
    name: "MySQL",
    category: "database",
    group: "Database",
    description:
      "Used with PHP and local development environments (like Laragon/XAMPP) to store relational tables for archive and student records.",
    documentationUrl: "https://www.mysql.com",
    badge: "Relational DB",
  },
  {
    id: 12,
    name: "PostgreSQL",
    category: "database",
    group: "Database",
    description:
      "Used in my PKL Digital Archive project (with Prisma ORM) and this portfolio's contact form to store structured data and relationships.",
    documentationUrl: "https://www.postgresql.org",
    badge: "Relational DB",
  },

  // 4. Tools
  {
    id: 13,
    name: "Git",
    category: "tool",
    group: "Tools",
    description:
      "I use Git daily to track code changes, create commits as I finish features, and safely roll back when an experiment doesn't work.",
    documentationUrl: "https://git-scm.com",
    badge: "Version Control",
  },
  {
    id: 14,
    name: "GitHub",
    category: "tool",
    group: "Tools",
    description:
      "Where I store my project repositories, back up my source code, and connect web projects for automatic deployment.",
    documentationUrl: "https://github.com/mhmdrzllabdn",
    badge: "Repositories",
  },
  {
    id: 15,
    name: "Visual Studio Code",
    category: "tool",
    group: "Tools",
    description:
      "My main code editor for writing HTML, TypeScript, React, and SQL, running terminal commands, and debugging applications.",
    documentationUrl: "https://code.visualstudio.com",
    badge: "Code Editor",
  },
];

export const categoryLabels: Record<string, string> = {
  frontend: "FRONTEND",
  backend: "BACKEND",
  database: "DATABASE",
  tool: "TOOLS",
};
