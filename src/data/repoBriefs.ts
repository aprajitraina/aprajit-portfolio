/**
 * Rich “brief” copy when a visitor opens a personal repo card.
 * Keys are GitHub repo names (lowercase). Add more entries as you ship READMEs.
 *
 * BuildSaathi copy is aligned with your monorepo README (local path for your reference):
 * `d:\Docs\Res\AprajitShandilya\proj\BuildSaathi\BuildSaathi\README.md`
 *
 * LMS / LearnSphere copy is aligned with:
 * `d:\Docs\Res\AprajitShandilya\proj\LMS\LearningManagementSystem\LMS\README.md`
 *
 * This portfolio site README (same repo):
 * `README.md` (project root)
 */
export type RepoBrief = {
  title: string;
  subtitle?: string;
  /** Short pill, e.g. work in progress */
  statusLabel: string;
  /** Honest scope line */
  scopeNote: string;
  /** What you experimented with vs a typical single-stack app */
  triedDifferent: string;
  /** Product / problem bullets */
  summary: string[];
  /** Rows inspired by your README tech table */
  techStack: { layer: string; tech: string }[];
  /** How the system fits together in practice */
  working: string;
};

const lmsBrief: RepoBrief = {
  title: "LMS (LearnSphere)",
  subtitle: "Learning Management System prototype — ASP.NET Core + SQLite + React",
  statusLabel: "In progress",
  scopeNote:
    "Active prototype: core LMS flows work end-to-end, but this is not production-hardened. More features are in flight (richer dashboards, workflow polish, and whatever the next teaching scenario needs). The README also notes replacing EnsureCreated with EF Core migrations and tightening JWT config before any real deployment.",
  triedDifferent:
    "Shipped a split surface—LearnSphere (Vite + React + Tailwind) as the primary UI while keeping a legacy static Frontend/ folder for quick demos—backed by one .NET 8 Web API with JWT and role claims. SQLite removes MySQL install friction: the API creates lms.db on first run and seeds demo users, which trades enterprise-DB ceremony for faster local onboarding.",
  summary: [
    "Role-based product for Admin, Teacher, and Student (register creates students only).",
    "Courses, enrollments, assignments, submissions and grading, attendance, and dashboard stats.",
    "Admin user CRUD, role changes, and student activity log (logins, registrations, enrollments, submissions).",
    "Optional test-all-apis.ps1 script to exercise auth, courses, enrollments, and assignments against a running API.",
    "Adding more features and UX depth is ongoing—this brief will evolve with the repo.",
  ],
  techStack: [
    { layer: "Server-side", tech: "ASP.NET Core (.NET 8), EF Core, SQLite, JWT, REST controllers & services" },
    { layer: "Frontend (LearnSphere)", tech: "Vite, React, Tailwind — RaghavEduCloud folder; API via VITE_API_BASE" },
    { layer: "Legacy UI", tech: "Static HTML/CSS/JS in Frontend/ (limited; use port 5173 for the full app)" },
    { layer: "Data", tech: "SQLite file Backend/Lms.Api/Data/lms.db (gitignored; delete after schema pulls per README)" },
    { layer: "Tooling", tech: "Swagger in Development; start-dev.cmd / PowerShell scripts for Windows dev UX" },
  ],
  working:
    "Run Lms.Api (dotnet run, HTTP on 5157). The API EnsureCreates the schema and seeds demo accounts (admin / teacher / student). Start LearnSphere in RaghavEduCloud with npm run dev on 5173 so the SPA calls http://localhost:5157/api. CORS is relaxed in Development. After pulling new tables, delete lms.db once and restart—the documented loop while features are still landing.",
};

const portfolioBrief: RepoBrief = {
  title: "Portfolio site",
  subtitle: "Aprajit Shandilya — public engineer profile (Vite + React)",
  statusLabel: "In progress",
  scopeNote:
    "Shipped as a fast static SPA you can host anywhere (GitHub Pages, Azure Static Web Apps, etc.). Copy and project briefs live in src/data so the site improves without a CMS—still iterating on content, Lighthouse tuning, and optional OG image once the final domain is fixed.",
  triedDifferent:
    "Paired recruiter-focused sections (hero, architecture playground, timeline) with a static-site GitHub flow: personal repos load from the public API at runtime, while richer brief modals come from typed entries in repoBriefs.ts—so the portfolio stays truthful and updatable from git alone.",
  summary: [
    "Single-page layout: sticky glass nav, smooth sections, light/dark theme, motion that respects prefers-reduced-motion.",
    "Recruiter-first layout: hero, platform architecture, engineering case studies with filters, and contact tuned for hiring conversations.",
    "README-driven setup: npm scripts, resume PDF under public/, customize site.ts and repoBriefs.ts.",
    "Stack per README: React 19, Vite 8, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React.",
    "More polish (extra briefs, OG tags, deploy notes) as this repository evolves.",
  ],
  techStack: [
    { layer: "App", tech: "React 19, TypeScript, Vite 8" },
    { layer: "Styling", tech: "Tailwind CSS v4 (@tailwindcss/vite)" },
    { layer: "Motion & icons", tech: "Framer Motion, Lucide React" },
    { layer: "Content & data", tech: "site.ts, repoBriefs.ts, personalRepos.manual.ts; optional GitHub REST fetch" },
    { layer: "Scripts", tech: "npm run dev | build | preview (see README)" },
  ],
  working:
    "Clone the repo, npm install, npm run dev. Edit src/data/site.ts for profile copy and links; extend src/data/repoBriefs.ts for repo modal text; add public/Aprajit_Shandilya_Software_Engineer_Resume.pdf or change resumePath. Production: tsc && vite build outputs static files to dist/.",
};

export const REPO_BRIEFS: Record<string, RepoBrief> = {
  buildsaathi: {
    title: "BuildSaathi",
    subtitle: "NirmaanOS — AI-powered contractor operating system (India)",
    statusLabel: "In progress",
    scopeNote:
      "Not production-complete: Phase 0 is done; Phase 1 (auth, dashboard, tender discovery, AI summary, BOQ) is actively in progress. Later phases cover billing, materials, and deeper AI/RAG.",
    triedDifferent:
      "Instead of a single-framework MVP, I structured a polyglot monorepo—Next.js for the product surface, ASP.NET Core (.NET 8) with Clean Architecture for transactional APIs, and Python FastAPI microservices for AI—wired with Docker Compose and CI so contractor workflows can scale across UX, domain logic, and ML without painting ourselves into a corner.",
    summary: [
      "Help contractors discover relevant government and private tenders by trade and location.",
      "Use AI to summarize dense tender documents so teams can decide faster.",
      "Ground cost thinking in DSR (Delhi Schedule of Rates) style data for defensible estimates.",
      "Lay the path for project tracking, materials, billing, and compliance in later phases.",
    ],
    techStack: [
      {
        layer: "Frontend",
        tech: "Next.js 14 (App Router), TypeScript, Tailwind, ShadCN, React Query, Zustand",
      },
      {
        layer: "Server-side",
        tech: "ASP.NET Core .NET 8, Clean Architecture, CQRS, MediatR, EF Core, MySQL",
      },
      {
        layer: "AI services",
        tech: "Python 3.11, FastAPI, LangChain, OpenAI SDK, ChromaDB",
      },
      { layer: "Data", tech: "MySQL 8.0" },
      { layer: "DevOps", tech: "Docker, docker-compose, GitHub Actions" },
    ],
    working:
      "The monorepo splits concerns: the Next.js app owns UX and client state; the .NET API owns domain rules, persistence, and integration boundaries; FastAPI services own LLM/RAG-style workloads. Local development spins up via Docker Compose; EF Core migrations apply against MySQL; you iterate on API contracts (Swagger) while the frontend consumes typed boundaries—closer to how a real SaaS team ships than a demo-only CRUD app.",
  },
  "forage-midas": {
    title: "forage-midas",
    subtitle: "JPMorgan Chase — Advanced Software Engineering (Forage)",
    statusLabel: "Learning / fork",
    scopeNote:
      "Coursework repository (fork): focused on prescribed scenarios and program structure—not a standalone product.",
    triedDifferent:
      "Used the Forage brief as a disciplined walkthrough of enterprise-style Java patterns and tooling rather than improvising scope—good practice for reading unfamiliar codebases under time pressure.",
    summary: [
      "Hands-on tasks aligned with the JPMC Advanced Software Engineering virtual experience.",
      "Reinforces professional workflows inside a constrained, well-specified codebase.",
    ],
    techStack: [{ layer: "Program stack", tech: "Java (per upstream Forage repository)" }],
    working:
      "You clone the upstream template, complete tasks in order, and submit through the Forage platform. The coursework fork lives at https://github.com/aprajitraina/forage-midas as a certificate-adjacent artifact; portfolio emphasis is on BuildSaathi for original architecture work.",
  },
  portfolio: portfolioBrief,
  "aprajit-portfolio": portfolioBrief,
  lms: lmsBrief,
  learningmanagementsystem: lmsBrief,
  learnsphere: lmsBrief,
  // If your GitHub repo uses another name, add: `your-repo-name: lmsBrief,` or `...: portfolioBrief,`
};

export function getRepoBrief(repoName: string): RepoBrief | null {
  return REPO_BRIEFS[repoName.toLowerCase()] ?? null;
}
