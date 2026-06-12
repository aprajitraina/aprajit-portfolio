/**
 * Rich “brief” copy when a visitor opens a personal repo card.
 * Keys are GitHub repo names (lowercase). Add more entries as you ship READMEs.
 *
 * BuildSaathi copy is aligned with your monorepo README (local path for your reference):
 * `d:\Docs\Res\AprajitShandilya\proj\BuildSaathi\BuildSaathi\README.md`
 *
 * LMS / LearnSphere copy is aligned with:
 * `d:\Docs\Res\AprajitShandilya\proj\LMS\LearningManagementSystem\LMS\README.md`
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
        layer: "Backend",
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
      "You clone the upstream template, complete tasks in order, and submit through the Forage platform. The fork stays public as a certificate-adjacent artifact; portfolio emphasis is on BuildSaathi for original architecture work.",
  },
};

export function getRepoBrief(repoName: string): RepoBrief | null {
  return REPO_BRIEFS[repoName.toLowerCase()] ?? null;
}
