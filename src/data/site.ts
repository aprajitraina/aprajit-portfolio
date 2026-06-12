export const SITE = {
  name: "Aprajit Shandilya",
  handle: "APRAJIT_SHANDILYA",
  role: "Software Engineer | .NET Full Stack Developer",
  location: "Noida, India",
  experienceYears: "3+",
  headline:
    "Building scalable APIs, clean architectures, and business-critical software used at enterprise scale.",
  summary:
    "Backend-focused Software Engineer with 3+ years of experience building ASP.NET Core applications, insurer integrations, CRM platforms, and scalable backend systems using C#, MySQL, Redis, and React.",
  stats: [
    { label: "Years Experience", value: "3+" },
    { label: "Insurance Products Delivered", value: "29+" },
    { label: "Production Enhancements", value: "350+" },
    { label: "API Latency Reduction", value: "30%" },
  ],
  social: {
    email: "aprajitraina@gmail.com",
    linkedin: "https://www.linkedin.com/in/aprajit18",
    github: "https://github.com/aprajitraina",
  },
  resumePath: "/Aprajit_Shandilya_Resume_Dotnet.pdf",
  calendlyOrDiscussMail:
    "mailto:aprajitraina@gmail.com?subject=Technical%20discussion%20%E2%80%94%20Aprajit%20Shandilya",
} as const;

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "architecture", label: "Architecture" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof NAV_SECTIONS)[number]["id"];

export const ARCHITECTURE_TABS = [
  {
    id: "clean",
    title: "Clean Architecture",
    subtitle: "Dependency rule and layer boundaries that keep domain logic isolated from frameworks.",
    layers: [
      "Presentation Layer",
      "Application Layer",
      "Domain Layer",
      "Infrastructure Layer",
    ],
    notes: [
      "UI and API adapters depend inward on application contracts.",
      "Domain stays pure: entities, value objects, domain services.",
      "Infrastructure implements repositories, caching, and external integrations.",
    ],
  },
  {
    id: "lifecycle",
    title: "API Request Lifecycle",
    subtitle: "How a request flows through ASP.NET Core from edge to persistence.",
    layers: ["Client", "Controller", "Service", "Repository", "Database"],
    notes: [
      "Controllers stay thin: validation, mapping, HTTP concerns only.",
      "Services orchestrate business rules and transactions.",
      "Repositories encapsulate EF Core queries and ADO.NET where needed.",
    ],
  },
  {
    id: "redis",
    title: "Redis Cache Flow",
    subtitle: "Read-through caching pattern for hot paths and stable SLAs.",
    layers: [
      "Client Request",
      "Cache Check",
      "Database Query",
      "Cache Update",
      "Response",
    ],
    notes: [
      "Cache-aside: miss triggers DB read, then populate Redis with TTL.",
      "Consistent keys and serialization keep invalidation predictable.",
      "Graceful degradation if cache is unavailable.",
    ],
  },
  {
    id: "crm",
    title: "CRM Modernization",
    subtitle: "Strangling legacy PHP modules into modular .NET services and a React surface.",
    layers: ["Legacy PHP", "Modular Services", ".NET 8 APIs", "React Frontend"],
    notes: [
      "Incremental extraction of bounded contexts behind stable contracts.",
      "Shared authentication and telemetry across old and new paths.",
      "Feature flags and parallel runs to de-risk cutover.",
    ],
  },
] as const;

export const PROJECTS = [
  {
    title: "Insurance API Integration Platform",
    description:
      "Designed and developed a centralized API integration platform that standardized insurer connectivity using reusable backend services and common frameworks.",
    highlights: [
      "ASP.NET Core",
      "MySQL",
      "Redis",
      "REST APIs",
      "Validation Framework",
      "Logging Framework",
      "Exception Handling",
      "API Orchestration",
    ],
    impact: [
      "Reduced integration complexity across insurer portfolios.",
      "Improved maintainability with shared pipelines and contracts.",
      "Standardized insurer communication and operational visibility.",
    ],
  },
  {
    title: "CRM Modernization Platform",
    description:
      "Migrating legacy PHP CRM systems into modern .NET 8 and React architecture using Clean Architecture principles.",
    highlights: [
      ".NET 8",
      "React.js",
      "Clean Architecture",
      "Dependency Injection",
      "Modular Services",
    ],
    impact: [
      "Improved maintainability through clear layer boundaries.",
      "Scalable architecture ready for new business workflows.",
      "Better developer productivity with typed APIs and components.",
    ],
  },
  {
    title: "Internal QA Automation Platform",
    description:
      "Independently designed and developed a QA automation platform that automated testing workflows and reporting processes.",
    highlights: ["Python", "FastAPI", "Selenium", "Pytest"],
    impact: [
      "Reduced manual testing effort on recurring regression suites.",
      "Improved QA efficiency with automated reporting and screenshots.",
      "Repeatable pipelines for notifications and artifact capture.",
    ],
  },
] as const;

export const EXPERIENCE = {
  company: "Ebix Technologies Ltd.",
  role: "Program Analyst – Software Engineer",
  duration: "Sep 2022 – Present",
  location: "Noida, India",
  achievements: [
    "Delivered and maintained 29+ insurance products",
    "Built high-throughput ASP.NET Core APIs",
    "Reduced API latency by 30%",
    "Developed reusable React components",
    "Enhanced POS CRM systems",
    "Improved OCR workflows",
    "Implemented workflow automation",
    "Delivered 350+ production enhancements",
    "Worked on insurer integrations",
    "Applied SOLID principles and Clean Architecture",
  ],
} as const;

export const SKILL_GROUPS = [
  {
    title: "Backend Engineering",
    items: [
      "C#",
      "ASP.NET Core",
      ".NET 6",
      ".NET 8",
      "Entity Framework Core",
      "REST APIs",
    ],
  },
  {
    title: "Frontend Engineering",
    items: ["React.js", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Database",
    items: ["MySQL", "Redis"],
  },
  {
    title: "Architecture",
    items: ["OOP", "SOLID", "Clean Architecture", "Dependency Injection", "Design Patterns"],
  },
  {
    title: "Cloud",
    items: ["Azure", "Docker"],
  },
  {
    title: "Tools",
    items: ["Git", "Swagger", "Postman", "Cursor AI", "GitHub Copilot"],
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: "JPMorgan Chase",
    subtitle: "Advanced Software Engineering",
    meta: "Forage",
  },
  {
    title: "AWS Academy",
    subtitle: "Cloud Foundations",
    meta: "Graduate",
  },
  {
    title: "Generative AI",
    subtitle: "Foundations",
    meta: "upGrad",
  },
] as const;
