export const SITE = {
  name: "Aprajit Shandilya",
  /** Monospace handle — optional; not used in primary nav brand lockup */
  handle: "APRAJIT_SHANDILYA",
  /** Navbar + hero — primary professional label */
  brandTagline: "Software Engineer | .NET Full Stack Developer",
  role: "Full-stack InsurTech · 25+ carrier integrations · ASP.NET Core & React.js",
  location: "Noida, India",
  phone: "+91-9596622745",
  experienceYears: "4",
  headline: "Building Scalable Full-Stack Applications for Enterprise Insurance Platforms",
  summary:
    "Software Engineer with 4 years of experience building scalable full-stack applications using C#, ASP.NET Core, React.js, MySQL, and Redis. Skilled in designing high-performance APIs, building modern React.js front ends, integrating 25+ insurance providers, and applying Clean Architecture and SOLID principles. Experienced in modernizing legacy applications, optimizing backend performance, and translating business requirements into scalable technical solutions.",
  stats: [
    { label: "Years experience", value: "4" },
    { label: "Insurance providers", value: "25+" },
    { label: "API latency reduction", value: "30%" },
    { label: "Faster partner onboarding", value: "~25%" },
  ],
  social: {
    email: "aprajitraina@gmail.com",
    linkedin: "https://www.linkedin.com/in/aprajit18",
    github: "https://github.com/aprajitraina",
    pinterest: "https://in.pinterest.com/aprajitr/tech/",
    substack: "https://substack.com/@aprajitraina",
  },
  portfolioUrl: "https://aprajit-portfolio.vercel.app",
  resumePath: "/Aprajit_Shandilya_Software_Engineer_Resume.pdf",
  /** Primary hiring CTA — recruiter-focused subject line */
  opportunityMail:
    "mailto:aprajitraina@gmail.com?subject=Opportunity%20%E2%80%94%20Software%20Engineer%20%2F%20.NET%20Full%20Stack%20%28Aprajit%20Shandilya%29",
  /** Hero column — professional headshot (replaces logo + tagline lockup) */
  heroPortraitSrc: "/profile/aprajit.png",
} as const;

/** Full-fidelity raster for OG / sharing only — UI uses inline SVG (`BrandMark*`) */
export const BRAND_IDENTITY_PNG = "/brand/mark-512.png" as const;
/** Legacy path — kept if external links reference it */
export const BRAND_LOGO = BRAND_IDENTITY_PNG;

/** Contact section — trust row (numeric portion animates on scroll) */
export const CONTACT_TRUST_METRICS = [
  { label: "Years Experience", end: 4, suffix: "+" },
  { label: "Insurance Providers", end: 25, suffix: "+" },
  { label: "API Latency Reduction", end: 30, suffix: "%" },
  { label: "Faster Partner Onboarding", end: 25, suffix: "%" },
] as const;

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "architecture", label: "Architecture" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "now", label: "Now" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof NAV_SECTIONS)[number]["id"];

/** Production work at Ebix — compact cards + modal detail */
export type ProfessionalProject = {
  readonly id: string;
  readonly name: string;
  readonly duration?: string;
  readonly description: string;
  readonly techStack: readonly string[];
  /** Short label for badge (e.g. "Layered APIs") */
  readonly architectureBadge: string;
  readonly detail: {
    readonly overview: string;
    readonly architecture: string;
    readonly contributions: readonly string[];
    readonly impact: readonly string[];
  };
};

export const PROFESSIONAL_PROJECTS: readonly ProfessionalProject[] = [
  {
    id: "insurance-api-integration",
    name: "Ebix Insurance Portal",
    duration: "Dec 2024 – Present",
    description:
      "Centralized ASP.NET Core and React full-stack portal standardizing connectivity across insurance partners with reusable frameworks and shared API components.",
    techStack: ["ASP.NET Core", "C#", "React.js", "MySQL", "Redis", "REST APIs", "Azure DevOps", "Docker"],
    architectureBadge: "Insurance Portal · Full-stack",
    detail: {
      overview:
        "Designed and developed scalable full-stack solutions using ASP.NET Core, C# and React to standardize connectivity across multiple insurance partners, eliminating redundant point-to-point integrations.",
      architecture:
        "Reusable insurer integration frameworks and shared API components with SOLID principles, Dependency Injection, and modular architecture. Redis caching and tuned MySQL queries on high-throughput REST endpoints. CI/CD via Azure DevOps and Docker.",
      contributions: [
        "Designed and developed scalable full-stack solutions using ASP.NET Core, C# and React to standardize connectivity across multiple insurance partners, eliminating redundant point-to-point integrations.",
        "Built reusable insurer integration frameworks and shared API components, cutting onboarding time for new insurance partners by approximately 25%.",
        "Reduced API latency by 30% by optimizing high-throughput REST endpoints, introducing Redis caching, and tuning MySQL queries for faster response times under load.",
        "Designed reusable backend services applying SOLID principles, Dependency Injection, and modular architecture patterns to keep the codebase maintainable and extensible.",
        "Collaborated with insurer partners and internal stakeholders to gather integration requirements, define API contracts, and validate quote and proposal data accuracy.",
        "Set up CI/CD pipelines using Azure DevOps and Docker to streamline deployment, reduce manual release effort, and improve delivery reliability.",
      ],
      impact: [
        "Cut onboarding time for new insurance partners by approximately 25%.",
        "Reduced API latency by 30% through caching, query tuning, and endpoint optimization.",
        "Improved maintainability with modular, extensible backend services.",
      ],
    },
  },
  {
    id: "crm-modernization",
    name: "CRM Modernization Platform",
    duration: "Sep 2023 – Nov 2024",
    description:
      "Migration of legacy PHP-based CRM to .NET 8 and React.js with Clean Architecture and modular, testable services.",
    techStack: ["ASP.NET Core", ".NET 8", "React.js", "MySQL", "REST APIs"],
    architectureBadge: "Clean Architecture · Strangler",
    detail: {
      overview:
        "Contributed to migrating a legacy PHP-based CRM to .NET 8 and React.js, analyzing existing business logic and re-implementing it using modern, maintainable design patterns.",
      architecture:
        "Monolithic business modules refactored into service-oriented, independently deployable modules with clear separation of concerns. ASP.NET Core REST APIs connect the React.js front end to backend services during the migration.",
      contributions: [
        "Contributed to migrating a legacy PHP-based CRM to .NET 8 and React.js, analyzing existing business logic and re-implementing it using modern, maintainable design patterns.",
        "Refactored monolithic business modules into service-oriented, independently deployable modules with clear separation of concerns, following Clean Architecture principles.",
        "Developed reusable React.js components, operational dashboards, and workflow modules to support day-to-day CRM operations and improve user productivity.",
        "Designed and exposed REST APIs in ASP.NET Core to connect the new React.js front end with backend services, ensuring smooth data flow during the migration.",
      ],
      impact: [
        "Improved user productivity through modern CRM dashboards and workflows.",
        "Reduced migration risk with clearer service boundaries and testable modules.",
        "Smoother data flow between React.js UI and .NET backend during cutover.",
      ],
    },
  },
  {
    id: "pos-crm-operations",
    name: "POS CRM and Insurance Operations Platform",
    duration: "Mar 2023 – Aug 2023",
    description:
      "Backend modules for POS CRM and Operations CRM supporting insurance sales workflows, plus OCR-based document processing.",
    techStack: ["ASP.NET Core", "MySQL", "REST APIs"],
    architectureBadge: "CRM · OCR pipelines",
    detail: {
      overview:
        "Developed and enhanced backend modules for POS CRM and Operations CRM using ASP.NET Core and MySQL, supporting day-to-day insurance sales and operations workflows.",
      architecture:
        "ASP.NET Core services with MySQL persistence, OCR-based document processing for policy and customer data extraction, and optimized queries and stored procedures for reporting and transactional consistency.",
      contributions: [
        "Built and maintained OCR-based document processing modules.",
        "Enhanced POS CRM and Operations CRM backend capabilities.",
        "Optimized MySQL queries and stored procedures for reporting and validation.",
      ],
      impact: [
        "Automated extraction of policy and customer data from documents.",
        "Supported reliable day-to-day insurance sales and operations workflows.",
        "Improved reporting and transactional consistency on operational data paths.",
      ],
    },
  },
  {
    id: "insurer-integration-modules",
    name: "Backend API Development and Insurer Integration Modules",
    duration: "Sep 2022 – Feb 2023",
    description:
      "REST APIs for HDFC, Bajaj, and Tata AIG motor insurance quote and proposal workflows with MySQL persistence.",
    techStack: ["ASP.NET Core", "C#", "MySQL", "REST APIs", "SQL"],
    architectureBadge: "Motor integrations · OLTP",
    detail: {
      overview:
        "Developed and integrated REST APIs for HDFC, Bajaj, and Tata AIG motor insurance quote and proposal workflows, implementing core logic for premium calculation, policy validation, and proposal generation.",
      architecture:
        "ASP.NET Core REST APIs with MySQL for data persistence, retrieval, and reporting via optimized SQL queries and stored procedures for insurer integration modules.",
      contributions: [
        "Implemented premium calculation, policy validation, and proposal generation logic.",
        "Integrated motor insurance quote and proposal workflows for three major carriers.",
        "Wrote and optimized SQL queries and stored procedures in MySQL.",
      ],
      impact: [
        "Enabled production motor quote and proposal flows for HDFC, Bajaj, and Tata AIG.",
        "Established foundational integration patterns reused across later carrier work.",
        "Reliable data persistence and retrieval for insurer-facing modules.",
      ],
    },
  },
  {
    id: "qa-automation-platform",
    name: "Internal QA Automation Platform",
    description:
      "Independently designed QA automation platform using Python, FastAPI, Selenium, and Pytest for test execution and reporting.",
    techStack: ["Python", "FastAPI", "Selenium", "Pytest"],
    architectureBadge: "Test automation · Internal tool",
    detail: {
      overview:
        "Independently designed and developed a QA automation platform using Python, FastAPI, Selenium, and Pytest to automate test execution, reporting, and notifications.",
      architecture:
        "FastAPI backend orchestrating Selenium-based test runs with Pytest, automated reporting, screenshot capture, and notification workflows to reduce manual testing effort.",
      contributions: [
        "Designed and built the platform end-to-end as an independent initiative.",
        "Automated test execution, reporting, screenshot capture, and notifications.",
      ],
      impact: [
        "Reduced manual testing effort across QA workflows.",
        "Improved visibility into test results through automated reporting.",
        "Accelerated feedback loops for production-bound releases.",
      ],
    },
  },
];

/** Side projects — not on resume; shown under “Other Projects” */
export type PersonalProject = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly techStack: readonly string[];
  readonly githubUrl: string;
  readonly liveDemoUrl?: string;
  /** Product-style flagship — “Know More” opens LifeOS modal, no outbound GitHub CTA */
  readonly flagship?: boolean;
  readonly flagshipTag?: string;
  /** One line per cell (e.g. “10+ Planned modules”) */
  readonly cardMetrics?: readonly string[];
};

export const OTHER_PROJECTS: readonly PersonalProject[] = [
  {
    id: "lifeos",
    name: "LifeOS",
    description:
      "An AI-powered Personal Operating System designed to unify productivity, finance, health, learning, career growth, and life management into a single intelligent platform.",
    techStack: [
      "ASP.NET Core",
      "React",
      "MySQL",
      "Redis",
      "Docker",
      "Azure",
      "OpenAI",
      "REST APIs",
    ],
    githubUrl: "https://github.com/aprajitraina",
    flagship: true,
    flagshipTag: "Side project",
    cardMetrics: ["10+ Planned modules", "AI Powered", "Full stack", "Platform architecture"],
  },
  {
    id: "buildsaathi",
    name: "BuildSaathi",
    description: "AI-powered SaaS platform for contractors.",
    techStack: ["Next.js", "ASP.NET Core", "FastAPI", "MySQL"],
    githubUrl: "https://github.com/aprajitraina/buildsaathi",
    liveDemoUrl: undefined,
  },
  {
    id: "learnsphere",
    name: "LearnSphere",
    description: "Learning Management System.",
    techStack: ["React", "ASP.NET Core", "SQLite", "JWT"],
    githubUrl: "https://github.com/aprajitraina/LearnSphere",
    liveDemoUrl: undefined,
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Interactive engineering portfolio.",
    techStack: ["React", "TypeScript", "Tailwind", "Vite"],
    githubUrl: "https://github.com/aprajitraina/aprajit-portfolio",
    liveDemoUrl: SITE.portfolioUrl,
  },
];

/** @deprecated Use OTHER_PROJECTS — kept for imports during transition */
export const PERSONAL_PROJECTS = OTHER_PROJECTS;

export type ExperienceEngagement = {
  readonly title: string;
  readonly duration: string;
  readonly technologies: readonly string[];
  readonly bullets: readonly string[];
};

export const EXPERIENCE = {
  company: "Ebix Technologies Ltd.",
  role: "Program Analyst",
  duration: "Sep 2022 – Present",
  location: "Noida, India",
  engagements: [
    {
      title: "Ebix Insurance Portal",
      duration: "Dec 2024 – Present",
      technologies: ["ASP.NET Core", "C#", "React.js", "MySQL", "Redis", "Azure DevOps", "Docker"],
      bullets: [
        "Designed and developed scalable full-stack solutions using ASP.NET Core, C# and React to standardize connectivity across multiple insurance partners, eliminating redundant point-to-point integrations.",
        "Built reusable insurer integration frameworks and shared API components, cutting onboarding time for new insurance partners by approximately 25%.",
        "Reduced API latency by 30% by optimizing high-throughput REST endpoints, introducing Redis caching, and tuning MySQL queries for faster response times under load.",
        "Designed reusable backend services applying SOLID principles, Dependency Injection, and modular architecture patterns to keep the codebase maintainable and extensible.",
        "Collaborated with insurer partners and internal stakeholders to gather integration requirements, define API contracts, and validate quote and proposal data accuracy.",
        "Set up CI/CD pipelines using Azure DevOps and Docker to streamline deployment, reduce manual release effort, and improve delivery reliability.",
      ],
    },
    {
      title: "CRM Modernization Platform",
      duration: "Sep 2023 – Nov 2024",
      technologies: ["ASP.NET Core", ".NET 8", "React.js", "MySQL", "REST APIs"],
      bullets: [
        "Contributed to migrating a legacy PHP-based CRM to .NET 8 and React.js, analyzing existing business logic and re-implementing it using modern, maintainable design patterns.",
        "Refactored monolithic business modules into service-oriented, independently deployable modules with clear separation of concerns, following Clean Architecture principles.",
        "Developed reusable React.js components, operational dashboards, and workflow modules to support day-to-day CRM operations and improve user productivity.",
        "Designed and exposed REST APIs in ASP.NET Core to connect the new React.js front end with backend services, ensuring smooth data flow during the migration.",
      ],
    },
    {
      title: "POS CRM and Insurance Operations Platform",
      duration: "Mar 2023 – Aug 2023",
      technologies: ["ASP.NET Core", "MySQL", "REST APIs"],
      bullets: [
        "Developed and enhanced backend modules for POS CRM and Operations CRM using ASP.NET Core and MySQL, supporting day-to-day insurance sales and operations workflows.",
        "Built and maintained OCR-based document processing modules to automate extraction of policy and customer data; optimized MySQL queries and stored procedures for reporting, validation, and transactional consistency.",
      ],
    },
    {
      title: "Backend API Development and Insurer Integration Modules",
      duration: "Sep 2022 – Feb 2023",
      technologies: ["ASP.NET Core", "C#", "MySQL", "REST APIs", "SQL"],
      bullets: [
        "Developed and integrated REST APIs for HDFC, Bajaj, and Tata AIG motor insurance quote and proposal workflows, implementing core logic for premium calculation, policy validation, and proposal generation.",
        "Wrote and optimized SQL queries and stored procedures in MySQL to handle data persistence, retrieval, and reporting for insurer integration modules.",
      ],
    },
  ] as const satisfies readonly ExperienceEngagement[],
} as const;

export type EducationEntry = {
  readonly qualification: string;
  readonly institution: string;
  readonly location: string;
  readonly duration: string;
  readonly stream?: string;
};

export const EDUCATION: readonly EducationEntry[] = [
  {
    qualification: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    institution: "ITS Engineering College",
    location: "Greater Noida, Uttar Pradesh",
    duration: "2019 – 2023",
  },
];

/** Capability dashboard — aligned with resume skill categories */
export const SKILL_GROUPS = [
  {
    title: "Languages",
    items: ["C#", "SQL"],
  },
  {
    title: "Backend",
    items: [
      "ASP.NET Core",
      ".NET 6/8",
      "Web API",
      "REST APIs",
      "Entity Framework Core",
      "LINQ",
      "ADO.NET",
      "Async/Await",
    ],
  },
  {
    title: "Frontend",
    items: ["React.js", "JavaScript", "HTML", "CSS", "Angular (working knowledge)"],
  },
  {
    title: "Architecture",
    items: [
      "OOP",
      "SOLID Principles",
      "Clean Architecture",
      "Dependency Injection",
      "Design Patterns",
      "Microservices",
    ],
  },
  {
    title: "Database & Caching",
    items: ["MySQL", "Redis"],
  },
  {
    title: "Cloud & DevOps",
    items: ["Microsoft Azure", "CI/CD", "Docker"],
  },
  {
    title: "Tools",
    items: ["Git", "Postman", "SoapUI", "Swagger/OpenAPI", "Cursor AI"],
  },
] as const;

export type Certification = {
  readonly title: string;
  readonly subtitle: string;
  readonly meta: string;
  readonly certificateUrl?: string;
  readonly certificateImage?: string;
  /** Optional public repo (e.g. Forage coursework fork) */
  readonly repoUrl?: string;
};

export const CERTIFICATIONS: readonly Certification[] = [
  {
    title: "JPMorgan Chase",
    subtitle: "Advanced Software Engineering",
    meta: "Forage",
    certificateUrl:
      "https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_69180e29f6e23f7a00b0764b_1769180255482_completion_certificate.pdf",
    repoUrl: "https://github.com/aprajitraina/forage-midas",
  },
  {
    title: "CertX",
    subtitle: "AI Tools Workshop",
    meta: "Workshop completion",
    certificateUrl: "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997960936",
  },
  {
    title: "Generative AI",
    subtitle: "Foundations",
    meta: "upGrad × Microsoft",
    certificateImage: "/certificates/generative-ai-foundations.png",
  },
  {
    title: "AWS Academy",
    subtitle: "Cloud Foundations",
    meta: "Graduate",
    certificateUrl:
      "https://www.credly.com/badges/f8a36b50-1444-4c17-9485-4676ae53304c/linked_in_profile",
    certificateImage: "/certificates/aws-academy-cloud-foundations.png",
  },
  {
    title: "Anthropic Academy",
    subtitle: "Claude 101",
    meta: "Anthropic Academy · Skilljar",
    certificateUrl: "https://www.anthropic.com/learn",
    certificateImage: "/certificates/claude-101-anthropic.png",
  },
  {
    title: "IIT Kanpur",
    subtitle: "Ethical Hacking Workshop",
    meta: "Workshop completion",
    certificateImage: "/certificates/ethical-hacking-workshop.png",
  },
];

/** “Now” — aligned with current resume focus (not a resume section) */
export const NOW_ITEMS = [
  { label: "Current work", value: "Ebix Insurance Portal", hint: "Ebix · Dec 2024 – Present" },
  { label: "Stack", value: "ASP.NET Core · React.js · Redis", hint: "Full stack delivery" },
  { label: "Focus", value: "Legacy modernization", hint: "CRM · PHP → .NET 8" },
  { label: "Open to", value: ".NET full stack roles", hint: "InsurTech · product orgs" },
  { label: "Exploring", value: "AI-assisted development", hint: "Cursor AI" },
] as const;
