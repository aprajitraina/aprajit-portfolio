/** LifeOS — flagship personal project / product vision (modal content + module metadata) */

export const LIFEOS_MODULES = [
  {
    title: "Productivity Hub",
    items: ["Task management", "Goals", "Projects", "Habits"],
  },
  {
    title: "Health Hub",
    items: ["Diet tracking", "Fruit intake tracking", "Workout tracking", "Sleep tracking"],
  },
  {
    title: "Finance Hub",
    items: ["Expense tracking", "Savings goals", "Investments"],
  },
  {
    title: "Career Hub",
    items: ["Interview preparation", "Learning roadmap", "Skill tracking", "Job applications"],
  },
  {
    title: "Learning Hub",
    items: ["Books", "Courses", "Notes", "Knowledge graph"],
  },
  {
    title: "AI Assistant Hub",
    items: ["Personal AI advisor", "Recommendations", "Insights", "Daily summaries"],
  },
  {
    title: "Journal Hub",
    items: ["Daily reflections", "Mood tracking", "Progress logs"],
  },
  {
    title: "Life Dashboard",
    items: ["Unified overview of all domains"],
  },
] as const;

export const LIFEOS_ARCHITECTURE = [
  { title: "Frontend", lines: ["React", "TypeScript"] },
  { title: "API Layer", lines: ["ASP.NET Core"] },
  {
    title: "Core Services",
    lines: [
      "Productivity Service",
      "Finance Service",
      "Health Service",
      "Learning Service",
      "Career Service",
    ],
  },
  { title: "Infrastructure", lines: ["MySQL", "Redis"] },
  {
    title: "AI Layer",
    lines: ["OpenAI", "Prompt Orchestration", "Recommendation Engine"],
  },
  { title: "Cloud", lines: ["Azure", "Docker Containers"] },
] as const;

export const LIFEOS_DESIGN_PATTERNS = [
  "Repository Pattern",
  "Unit of Work",
  "Factory Pattern",
  "Strategy Pattern",
  "Mediator Pattern",
  "Dependency Injection",
  "Clean Architecture",
  "SOLID Principles",
  "CQRS (future)",
  "Event Driven Architecture (future)",
] as const;

export const LIFEOS_ROADMAP = [
  { phase: "Phase 1", items: ["Productivity", "Career", "Learning"] },
  { phase: "Phase 2", items: ["Finance", "Health"] },
  { phase: "Phase 3", items: ["AI Recommendations"] },
  { phase: "Phase 4", items: ["Automation Engine"] },
  { phase: "Phase 5", items: ["Mobile Applications"] },
] as const;

export const LIFEOS_FOUNDER_NOTE =
  "I wanted a single platform that could help me manage goals, learning, health, finances, productivity, and career growth without relying on multiple disconnected applications.\n\nLifeOS is my attempt to build that platform while applying modern software architecture, AI engineering, and product thinking.";
