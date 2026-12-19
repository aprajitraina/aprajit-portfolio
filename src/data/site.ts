export const SITE = {
  name: "Aprajit Shandilya",
  /** Monospace handle — optional; not used in primary nav brand lockup */
  handle: "APRAJIT_SHANDILYA",
  /** Navbar + hero — primary professional label */
  brandTagline: "Software Engineer | .NET & Full-Stack Enterprise Applications",
  role: "Software Engineer at Aon · Enterprise Systems · C# / .NET / Azure",
  location: "Noida / Gurugram, India",
  phone: "+91-9596622745",
  experienceYears: "4",
  headline: "Building Scalable Enterprise Software & Distributed Backend Systems",
  summary:
    "Enterprise Software Engineer at Aon with 4 years of experience architecting and shipping scalable backend microservices, distributed systems, high-concurrency RESTful APIs, and cloud solutions using C#, .NET 8 / ASP.NET Core, SQL Server, MySQL, Redis, and Microsoft Azure. Proven track record of standardizing enterprise connectivity across 25+ insurance partners, modernizing monolithic architectures using Clean Architecture and SOLID principles, and automating CI/CD pipelines in Agile/Scrum environments.",
  stats: [
    { label: "Current Role", value: "Aon" },
    { label: "Years Experience", value: "4" },
    { label: "Insurance Providers", value: "25+" },
    { label: "API Latency Reduction", value: "30%" },
  ],
  social: {
    email: "aprajitraina@gmail.com",
    linkedin: "https://www.linkedin.com/in/aprajit18",
    github: "https://github.com/aprajitraina",
    pinterest: "https://in.pinterest.com/aprajitr/tech/",
    substack: "https://substack.com/@aprajitraina",
    linktree:
      "https://linktr.ee/aprajitraina?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZnRzaATZxOlwZG9mAmV4dG4DYWVtAjExAHNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp8tAxwOm6GVzl16MdeVaHGpMUZMC8JeBXLDc4ISTIaVJNfBaavj1cVJB0SbJ_aem_a-cVzghirPjTSbbKm7KjLg",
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
    id: "aon-enterprise-platform",
    name: "Aon Enterprise Software Platform",
    duration: "Present",
    description:
      "Engineering scalable backend microservices, RESTful APIs, and enterprise financial/risk applications using ASP.NET Core, C#, SQL Server, and Microsoft Azure.",
    techStack: ["C#", ".NET", "ASP.NET Core", "SQL Server", "Microsoft Azure", "Azure DevOps", "REST APIs", "ServiceNow"],
    architectureBadge: "Enterprise Systems · Azure",
    detail: {
      overview:
        "Engineer scalable enterprise backend microservices and RESTful APIs utilizing C#, ASP.NET Core, and SQL Server to power mission-critical financial and risk management software at Aon.",
      architecture:
        "Distributed enterprise architecture, Azure DevOps CI/CD automation, secure coding practices (OWASP compliance), and ServiceNow ITSM integration for operational release management.",
      contributions: [
        "Engineer scalable backend microservices and RESTful APIs utilizing C#, ASP.NET Core, and SQL Server to support mission-critical enterprise financial and risk management applications.",
        "Drive production incident resolution, root-cause bug fixing, and continuous performance optimization across core enterprise application workflows, maintaining high availability.",
        "Partner with cross-functional engineering teams in bi-weekly Agile/Scrum sprints; participate in technical code reviews, design docs, and secure coding practices.",
        "Manage build and release pipelines using Azure DevOps and collaborate within ServiceNow ITSM workflows to track change management and deployment velocity.",
      ],
      impact: [
        "High availability and production SLA reliability across enterprise financial applications.",
        "Automated release tracking and streamlined Azure DevOps CI/CD delivery.",
      ],
    },
  },
  {
    id: "insurance-api-integration",
    name: "Ebix Insurance Portal",
    duration: "Dec 2024 – 2025",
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
  readonly githubUrl?: string;
  readonly liveDemoUrl?: string;
  readonly liveDemoLabel?: string;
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
    id: "one-second",
    name: "ONE SECOND",
    description:
      "A browser timing game. Stop a hidden timer at exactly one second, beat your personal best, and share a challenge with a friend.",
    techStack: ["React", "TypeScript", "Canvas", "Web Audio"],
    liveDemoUrl: "https://one-second-arcade.nutmegchaff64.chatgpt.site",
    liveDemoLabel: "Play game",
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
  company: "Aon",
  role: "Software Engineer",
  duration: "Present",
  location: "Noida / Gurugram, India",
  engagements: [
    {
      title: "Enterprise Application Development & Engineering",
      duration: "Present",
      technologies: ["C#", ".NET", "ASP.NET Core", "SQL Server", "Microsoft Azure", "Azure DevOps", "REST APIs", "ServiceNow"],
      bullets: [
        "Engineer scalable enterprise backend microservices and RESTful APIs utilizing C#, ASP.NET Core, and SQL Server to power mission-critical financial and risk management software.",
        "Drive production incident resolution, root-cause bug fixing, and continuous performance optimization across enterprise application workflows, maintaining 99.9%+ operational SLA reliability.",
        "Partner with cross-functional engineering teams in bi-weekly Agile/Scrum sprints; participate in technical code reviews, design documentation, and secure coding practices (OWASP compliance).",
        "Manage build and release pipelines using Azure DevOps and collaborate within ServiceNow ITSM workflows to track change management, deployment velocity, and production incidents.",
      ],
    },
    {
      title: "Ebix Insurance Portal & Integration Platform (Ebix)",
      duration: "Dec 2024 – 2025",
      technologies: ["ASP.NET Core", "C#", "React.js", "MySQL", "Redis", "Azure DevOps", "Docker"],
      bullets: [
        "Engineered a centralized multi-tenant API integration platform using ASP.NET Core, C#, and React.js, standardizing connectivity across 25+ enterprise insurance carriers and eliminating point-to-point technical debt.",
        "Architected reusable insurer integration SDKs and shared middleware components, cutting onboarding cycle time for new insurance partners by approximately 25%.",
        "Optimized high-throughput REST API endpoints by implementing Redis distributed caching and tuning MySQL indexing, cutting sub-second API latency by 30% under peak concurrent load.",
        "Designed reusable backend microservices applying Clean Architecture, Dependency Injection, and SOLID principles to keep the codebase maintainable and extensible.",
        "Set up CI/CD pipelines using Azure DevOps and Docker to streamline containerized deployment, reduce manual release effort, and improve delivery reliability.",
      ],
    },
    {
      title: "CRM Modernization Platform (Ebix)",
      duration: "Sep 2023 – Nov 2024",
      technologies: ["ASP.NET Core", ".NET 8", "React.js", "MySQL", "REST APIs"],
      bullets: [
        "Refactored a legacy PHP monolithic CRM into a modern service-oriented architecture powered by .NET 8, ASP.NET Core Web APIs, and React.js using the Strangler Fig migration pattern.",
        "Decoupled monolithic business modules into service-oriented, independently deployable modules with clear separation of concerns under Clean Architecture principles.",
        "Developed reusable React.js components, operational dashboards, and workflow modules to support day-to-day CRM operations and improve user productivity.",
        "Designed and exposed secure REST APIs in ASP.NET Core connecting modern React.js interfaces with transactional backend services, ensuring smooth data flow.",
      ],
    },
    {
      title: "POS CRM and Insurance Operations Platform (Ebix)",
      duration: "Mar 2023 – Aug 2023",
      technologies: ["ASP.NET Core", "MySQL", "REST APIs"],
      bullets: [
        "Developed transactional backend modules for POS CRM and Operations CRM using ASP.NET Core and MySQL, executing query optimizations for reporting, validation, and transactional consistency.",
        "Built and maintained OCR-based document processing pipelines to automate extraction of policy and customer data.",
      ],
    },
    {
      title: "Backend API Development and Insurer Integration Modules (Ebix)",
      duration: "Sep 2022 – Feb 2023",
      technologies: ["ASP.NET Core", "C#", "MySQL", "REST APIs", "SQL"],
      bullets: [
        "Engineered high-concurrency RESTful APIs for motor insurance quote, proposal, and policy issuance workflows across major insurance carriers (HDFC, Bajaj, Tata AIG).",
        "Wrote and optimized SQL queries, views, and stored procedures in MySQL to handle data persistence, retrieval, and reporting.",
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

export type CampusActivity = {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly role?: string;
  readonly iconType: "robotics" | "sports" | "digital" | "learning";
  readonly description: string;
};

export const CAMPUS_ACTIVITIES: readonly CampusActivity[] = [
  {
    id: "robotics",
    category: "Robotics Club",
    title: "Techtrix 2019 Robo War Winner",
    iconType: "robotics",
    description:
      "Collaborated with a multidisciplinary team to design, build, and test a competitive robot for the Techtrix 2019 Robo War competition. Operated the robot during the event, where our team secured first place against teams from multiple colleges, demonstrating practical engineering, teamwork, and quick decision-making under pressure.",
  },
  {
    id: "sports",
    category: "Sports Leadership",
    title: "Inter-College Kho-Kho Player & Team Coach",
    iconType: "sports",
    description:
      "Represented the college in inter-college Kho-Kho tournaments while also serving as the team coach. Mentored junior players, planned game strategies, coordinated practice sessions, and contributed to building a disciplined and competitive team environment.",
  },
  {
    id: "digital-media",
    category: "Digital Media & Web Team",
    title: "College Social Media & Website Management Team",
    iconType: "digital",
    description:
      "Worked with the college's digital media team to create engaging content, manage social media platforms, and assist with website updates, improving the institution's online visibility and digital engagement.",
  },
  {
    id: "continuous-learning",
    category: "Continuous Learning",
    title: "NPTEL Learner",
    iconType: "learning",
    description:
      "Successfully completed NPTEL certification programs to strengthen technical knowledge, expand engineering fundamentals, and maintain a habit of continuous learning beyond the academic curriculum.",
  },
];

export const CAMPUS_KEY_SKILLS = [
  "Teamwork",
  "Leadership",
  "Problem Solving",
  "Communication",
  "Strategic Thinking",
  "Collaboration",
  "Robotics",
  "Competitive Programming Mindset",
  "Sportsmanship",
  "Time Management",
  "Content Management",
  "Digital Communication",
  "Organization",
  "Continuous Learning",
] as const;

export const CAMPUS_HIGHLIGHTED_QUOTE =
  "Engineering is built not only through classrooms, but also through teamwork, competition, leadership, and continuous learning.";

/** Capability dashboard — aligned with resume skill categories */
export const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    items: ["C#", "SQL", "JavaScript", "TypeScript", "Python"],
  },
  {
    title: "Frameworks & Web",
    items: [".NET 6/8", "ASP.NET Core", "ASP.NET MVC", "Entity Framework Core", "React.js", "Web API"],
  },
  {
    title: "Backend & Middleware",
    items: [
      "RESTful APIs",
      "Authentication & Authorization (JWT)",
      "Dependency Injection",
      "Middleware Pipelines",
      "LINQ",
      "Async/Await",
    ],
  },
  {
    title: "Architecture & Design",
    items: [
      "Clean Architecture",
      "SOLID Principles",
      "Microservices",
      "Service-Oriented Architecture (SOA)",
      "Design Patterns (Repository, Factory)",
    ],
  },
  {
    title: "Databases & Storage",
    items: ["SQL Server", "MySQL", "Redis Caching"],
  },
  {
    title: "Cloud & DevOps",
    items: ["Microsoft Azure", "Azure DevOps (CI/CD)", "Docker", "Git", "GitHub"],
  },
  {
    title: "Enterprise Tools",
    items: ["ServiceNow", "Visual Studio", "VS Code", "SSMS", "Postman", "Swagger/OpenAPI", "Cursor AI"],
  },
  {
    title: "Testing & Quality",
    items: ["xUnit", "NUnit", "Pytest", "Selenium", "Code Reviews"],
  },
  {
    title: "Core Concepts",
    items: [
      "OOP",
      "Asynchronous Programming",
      "Multithreading",
      "Caching Strategies",
      "API Integration",
      "Secure Coding (OWASP)",
      "Agile / Scrum",
    ],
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
  { label: "Current Role", value: "Software Engineer", hint: "Aon · Present" },
  { label: "Stack", value: "C# · .NET · Azure · SQL Server", hint: "Enterprise delivery" },
  { label: "Focus", value: "Distributed systems & Microservices", hint: "High-scale backend" },
  { label: "Open to", value: "Product engineering roles", hint: "Enterprise & Big Tech target" },
  { label: "Exploring", value: "FAANG System Design & Algos", hint: "Senior SDE preparation" },
] as const;
