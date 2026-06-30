export type Project = {
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
  featured: boolean;
  category: string;
};

export const projects: Project[] = [
  {
    name: "Kodeye",
    slug: "kodeye",
    description:
      "An AI-powered code review platform that scans your code for security risks, logic issues, and maintainability problems. Tracks bugs, exports PDF reports, and pushes findings directly to GitHub issues.",
    longDescription:
      "Kodeye turns a simple code review flow into a tracked, accountable review pipeline. Paste code or import a GitHub file, run the scanner, view structured feedback, track issues with severity labels, export a shareable PDF report, and create a GitHub issue from any finding. Built with a FastAPI backend, JWT authentication, and SQLite storage.",
    tech: ["React", "TypeScript", "FastAPI", "SQLAlchemy", "JWT", "SQLite", "jsPDF"],
    githubUrl: "https://github.com/deba12-tech/kodeye-ai-code-reviewer",
    demoUrl: "https://kodeye-ai-code-reviewer.vercel.app",
    featured: true,
    category: "AI Tool",
  },
  {
    name: "LifeLink",
    slug: "lifelink",
    description:
      "A privacy-first Chrome extension that replaces your new tab with a calm, glassmorphic attention dashboard. Tracks where your focus goes throughout the day. Everything stays on your device.",
    longDescription:
      "LifeLink runs entirely in the browser sandbox using Chrome storage APIs. No cloud, no accounts, no data leaving your machine. It tracks active tab time, calculates a focus score, shows hourly attention flow charts, generates a printable Internet Receipt of your day, and detects duplicate tabs. Built with React, TypeScript, Vite, and Tailwind.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Chrome APIs", "Recharts"],
    githubUrl: "https://github.com/deba12-tech/LifeLink--extensiion",
    featured: true,
    category: "Browser Extension",
  },
  {
    name: "Elisaa",
    slug: "elisaa",
    description:
      "A polished TypeScript web application with a live production deployment. Clean architecture and modern design patterns.",
    longDescription:
      "Built with TypeScript and modern frontend tooling, Elisaa demonstrates clean component architecture and production-ready deployment patterns.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS"],
    githubUrl: "https://github.com/deba12-tech/Elisaa",
    demoUrl: "https://elisaa-tau.vercel.app",
    featured: true,
    category: "Web App",
  },
  {
    name: "Rock Inn Cafe",
    slug: "rock-inn-cafe",
    description:
      "A modern cafe experience website with a sharp, atmospheric design. Full TypeScript codebase with live production deployment.",
    longDescription:
      "Rock Inn Cafe showcases frontend design craft, atmospheric visuals, and clean TypeScript architecture for a hospitality brand.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS"],
    githubUrl: "https://github.com/deba12-tech/Rock-Inn-Cafe",
    demoUrl: "https://rock-inn-cafe.vercel.app",
    featured: true,
    category: "Web Design",
  },
  {
    name: "Cafe Pal",
    slug: "cafe-pal",
    description:
      "A cafe companion app. Clean UI, practical functionality, and a live deployed frontend that shows the full product.",
    longDescription:
      "Cafe Pal is a TypeScript web app for cafe management or discovery, deployed live with a clean, functional interface.",
    tech: ["TypeScript", "React", "Tailwind CSS"],
    githubUrl: "https://github.com/deba12-tech/cafe-pal",
    demoUrl: "https://cafe-pal.vercel.app",
    featured: false,
    category: "Web App",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
