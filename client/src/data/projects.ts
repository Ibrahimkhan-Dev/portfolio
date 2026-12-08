import type { ReactNode } from "react";
import { psxResearchCard } from "./project-cards";

export type ProjectContributionIcon =
  | "direction"
  | "logic"
  | "debugging"
  | "verification";

export type ProjectContribution = {
  title: string;
  description: string;
  icon?: ProjectContributionIcon;
};

export type ProjectFeatureHighlightIcon =
  | "master-data"
  | "serialization"
  | "packaging"
  | "shipment"
  | "security"
  | "data-services"
  | "debugging"
  | "workflow"
  | "development"
  | "maintenance"
  | "collaboration"
  | "export"
  | "tracking"
  | "controls"
  | "cloud"
  | "browser"
  | "location"
  | "mobile"
  | "hardware"
  | "network"
  | "schedule"
  | "documentation"
  | "infrastructure"
  | "terminal";

export type ProjectFeatureHighlight = {
  title: string;
  description: string;
  icon: ProjectFeatureHighlightIcon;
};

export type ProjectOutcomePresentation = {
  title: string;
  summary: string;
  highlights?: {
    title: string;
    description: string;
  }[];
};

export type ProjectEvidencePresentation = {
  galleryTitle: string;
  galleryDescription: string;
  confidentialityNote: string;
};

export type ProjectArchitectureNote = {
  title: string;
  status: string;
  description: string;
  technologies: string[];
};

export type Project = {
  id: string;

  title: string;
  detailTitle?: string;
  subtitle?: string;
  shortDesc: string;
  tech: string[];

  description: string;
  role?: string;
  officialRole?: string;
  functionalFocus?: string;
  company?: string;
  duration?: string;

  category?: string;
  team?: string;
  supervisor?: string;

  context?: string;
  purpose?: string;
  constraints?: string;
  beforeState?: string;
  whatChanged?: string;
  outcome?: string;
  outcomePresentation?: ProjectOutcomePresentation;
  developmentApproach?: string;
  contributions?: ProjectContribution[];

  highlights?: string[];
  featureHighlights?: ProjectFeatureHighlight[];
  evidence?: {
    label: string;
    description?: string;
    url?: string;
    gallery?: string[];
  }[];
  evidencePresentation?: ProjectEvidencePresentation;
  architectureDescriptions?: Record<string, string>;
  architectureNotes?: ProjectArchitectureNote[];
  architectureExcludedTechnologies?: string[];

  proofNote?: string;
  ctaLabel?: string;

  image?: string;
  gallery?: string[];
  galleryCaptions?: string[];

  liveUrl?: string;
  sourceUrl?: string;

  icon?: ReactNode;
};

function projectHighlights(featureHighlights: ProjectFeatureHighlight[]) {
  return {
    featureHighlights,
    highlights: featureHighlights.map(({ description }) => description),
  };
}

export const projects: Project[] = [
  {
  id: "zenatrace",
  title: "ZenaTrace Pharmaceutical Traceability Platform",
  detailTitle: "ZenaTrace",
  subtitle: "Pharmaceutical Traceability Platform",

  shortDesc:
    "Planned and validated a working web MVP that traces serialized medicines through packaging and shipment, guiding AI-assisted implementation. A separate Flutter mobile R&D track is in progress.",

  description:
    "ZenaTrace is a multi-tenant pharmaceutical supply-chain traceability platform developed at Epazz Tech. My contribution centered on project execution planning, application and database logic, workflow design, architecture review, AI-assisted implementation direction, code review, debugging, verification, and quality assurance. I used ChatGPT and Claude as AI development assistants while remaining responsible for interpreting the approved requirements, defining implementation direction, reviewing generated code, identifying defects, and accepting or rejecting changes. The completed Angular web MVP supports master data, serial generation and import, commissioning, aggregation, shipments, trace events, audit logs, search, file handling, imports and exports, dashboards, and administration. A separate Flutter application is being developed as a mobile R&D track and is not presented here as a production mobile release.",

  tech: [
    "Angular",
    "TypeScript",
    ".NET 10",
    "ASP.NET Core",
    "C#",
    "SQL Server",
    "Entity Framework Core",
    "REST APIs",
    "SQL Server Full-Text Search",
    "Redis",
    "SQL Server Outbox",
    "Amazon S3",
    "JWT Authentication",
    "Refresh Token Rotation",
    "Flutter",
    "Dart",
    "Playwright",
  ],

  architectureDescriptions: {
    "Interface Layer":
      "Web interface for operational workflows.",
    "Application & API Layer":
      "ASP.NET Core REST APIs supporting business logic, application workflows, authentication, tenant-aware authorization, and permission-controlled access.",
    "Data & Services":
      "SQL Server persistence and documented supporting services for search, caching, reliable messaging, and file operations.",
  },

  architectureExcludedTechnologies: [
    "JWT Authentication",
    "Refresh Token Rotation",
    "Playwright",
  ],

  architectureNotes: [
    {
      title: "Flutter Mobile R&D",
      status: "In Development",
      description:
        "A separate Flutter and Dart track is under development for mobile R&D and is not presented as a completed production mobile application.",
      technologies: ["Flutter", "Dart"],
    },
  ],

  role: "Full-Stack Developer",
  officialRole: "DotNet Developer",
  functionalFocus: "Full-Stack Development",
  company: "Epazz Tech",
  duration: "2026 - Present",
  category: "Enterprise Pharmaceutical Traceability",
  team: "Epazz Tech product project",

  context:
    "Pharmaceutical and other compliance-focused supply chains need accurate product identity, controlled serial-number lifecycles, clear shipment history, tenant-isolated data, permission-based access, and reliable audit evidence. ZenaTrace brings these workflows together in one enterprise platform.",

  purpose:
    "To provide a secure and maintainable foundation for managing pharmaceutical master data, serialized products, packaging relationships, shipment operations, traceability records, audit evidence, imports, exports, files, and tenant-level administration.",

  constraints:
    "The project had to follow a fixed MVP scope, preserve strict tenant isolation, enforce action-level permissions, protect security-sensitive workflows, maintain trace and audit history, and avoid claiming regulatory integrations or certifications that were outside the approved release boundary.",

  beforeState:
    "The project began with separate scope, permission, technical-stack, data-model, API, UI/UX, and implementation documents. My responsibility was to translate those approved baselines into a coherent execution plan and guide implementation without introducing undocumented workflows, permissions, database fields, or API behavior.",

  whatChanged:
    "Planned and directed the AI-assisted implementation of the approved baselines across an Angular web portal, ASP.NET Core REST API, and SQL Server data model. Defined and reviewed application, business, security, and database logic for products, GTINs, lots, partners, locations, serial batches, serial numbers, imports, commissioning, aggregations, shipments, trace events, exports, files, users, roles, permissions, settings, and dashboards. Reviewed generated frontend and backend code, debugged defects, refined workflows, and validated tenant-aware data access, role-based authorization, audit and trace records, SQL Server Full-Text Search, Redis caching, Amazon S3-backed file handling, SQL Server Outbox processing, and separate browser and mobile authentication flows.",

  outcome:
    "Delivered and validated a working, test-backed web MVP that combines core pharmaceutical serialization and traceability workflows in one tenant-aware platform. The project demonstrates an AI-assisted development model in which I remained responsible for execution planning, system logic, technical direction, code review, debugging, verification, and release acceptance. The resulting backend also provides a stable foundation for the separate Flutter mobile R&D track and future product phases.",

  outcomePresentation: {
    title: "Working Web MVP",
    summary:
      "Delivered and validated a working web MVP combining pharmaceutical serialization and traceability workflows within a tenant-aware enterprise application.",
    highlights: [
      {
        title: "Integrated Workflows",
        description:
          "Serialization, shipment operations, and traceability functionality.",
      },
      {
        title: "Tenant-Aware Application",
        description:
          "Access-controlled workflows and documented verification.",
      },
    ],
  },

  developmentApproach:
    "ChatGPT and Claude supported implementation activities. My responsibilities included interpreting approved requirements, directing technical implementation, reviewing generated code, identifying and resolving defects, validating application behavior, and making acceptance decisions.",

  contributions: [
    {
      title: "Planning & Technical Direction",
      description:
        "Interpreted approved technical requirements, translated project documentation into implementation tasks, and reviewed delivery direction to maintain alignment with documented workflows and specifications.",
      icon: "direction",
    },
    {
      title: "Application & Database Logic",
      description:
        "Defined and reviewed Angular workflows, ASP.NET Core REST API behavior, and SQL Server logic for tenant-aware master data, serialization, aggregation, shipments, files, users, roles, permissions, settings, and dashboards.",
      icon: "logic",
    },
    {
      title: "Code Review & Debugging",
      description:
        "Reviewed frontend and backend implementation, identified and debugged defects, refined workflow behavior, and checked SQL Server Full-Text Search, Redis caching, Amazon S3-backed file handling, and SQL Server Outbox processing for correctness.",
      icon: "debugging",
    },
    {
      title: "Testing & Verification",
      description:
        "Validated tenant-aware data access, role-based authorization, audit and trace records, and separate browser and mobile authentication flows, including Playwright-based browser verification, while supporting quality assurance and acceptance decisions against approved requirements.",
      icon: "verification",
    },
  ],

  highlights: [
    "Planned and directed tenant-aware workflows for products, GTINs, lots, partners, locations, serial batches, and serial numbers, then reviewed and validated the resulting implementation.",

    "Defined and validated serialization logic covering serial generation, CSV import, duplicate validation, status tracking, commissioning, and controlled lifecycle actions.",

    "Designed and reviewed packaging-hierarchy workflows for items, cases, pallets, and bundles through aggregation logic.",

    "Designed and validated shipment workflows covering item assignment, shipping, receiving, cancellation, exception handling, and trace-history updates.",

    "Defined and reviewed granular permission behavior across frontend routes, user actions, and protected backend endpoints while keeping backend authorization as the final security boundary.",

    "Directed and validated separate browser and mobile authentication flows using short-lived access tokens, refresh-token rotation, revocation, reuse detection, browser HttpOnly cookies, and mobile secure storage.",

    "Reviewed and validated trace events, audit logs, import and export jobs, S3-backed file metadata, full-text search, Redis caching, and SQL Server Outbox processing.",

    "Reviewed 37 application pages across seven viewport sizes through a responsive audit that produced 259 screenshots.",

    "Recorded verification checkpoints included 224 passing Playwright end-to-end tests, 99 passing Angular unit tests, and 613 passing backend tests, with no failures in those runs.",
  ],

  featureHighlights: [
    {
      title: "Master Data & Tenant Workflows",
      description:
        "Planned and directed tenant-aware workflows for product information, GTINs, lots and batches, partners, and locations, then reviewed and validated the resulting implementation.",
      icon: "master-data",
    },
    {
      title: "Serialization Lifecycle",
      description:
        "Defined and validated serialization logic for serial batches and numbers, including generation, CSV import, duplicate validation, status tracking, commissioning, and controlled lifecycle actions.",
      icon: "serialization",
    },
    {
      title: "Packaging & Aggregation",
      description:
        "Designed and reviewed packaging-hierarchy workflows for items, cases, pallets, and bundles through aggregation logic.",
      icon: "packaging",
    },
    {
      title: "Shipment & Traceability",
      description:
        "Designed and validated shipment and item-assignment workflows covering shipping, receiving, cancellation, exception handling, and trace-history updates.",
      icon: "shipment",
    },
    {
      title: "Security & Authorization",
      description:
        "Defined and reviewed granular permission behavior across frontend routes, user actions, and protected backend endpoints, with backend authorization as the final boundary. Directed and validated separate browser and mobile authentication flows using short-lived access tokens, refresh-token rotation, revocation, reuse detection, browser HttpOnly cookies, and mobile secure storage.",
      icon: "security",
    },
    {
      title: "Audit, Search & Data Services",
      description:
        "Reviewed and validated trace events, audit logs, import and export jobs, Amazon S3-backed file metadata, SQL Server Full-Text Search, Redis caching, and SQL Server Outbox processing.",
      icon: "data-services",
    },
  ],

  evidence: [
    {
      label: "Web Portal",
      gallery: [
        "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504029/login_screen_s1pyac.png",
        "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504029/Dashboard_light_mode_unfbvw.png",
        "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504029/Dashboard_dark_mode_yltlga.png",
        "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504029/product_page_zam32y.png",
        "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504029/audit_log_ugjvga.png",
        "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504030/roles_and_permission_lo9pq1.png",
        "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504029/permissions_cpecqr.png",
        "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504030/user_list_qksdj3.png",
      ],
    },

    // Add additional evidence only when sanitized
    // and approved for public portfolio use.

    // {
    //   label: "Responsive Views",
    //   gallery: [
    //     "PASTE_APPROVED_DESKTOP_SCREENSHOT_URL_HERE",
    //     "PASTE_APPROVED_TABLET_SCREENSHOT_URL_HERE",
    //     "PASTE_APPROVED_MOBILE_SCREENSHOT_URL_HERE",
    //   ],
    // },

    // {
    //   label: "Architecture and Authentication",
    //   gallery: [
    //     "PASTE_SANITIZED_ARCHITECTURE_DIAGRAM_URL_HERE",
    //     "PASTE_SANITIZED_AUTH_FLOW_URL_HERE",
    //   ],
    // },

    // {
    //   label: "Testing and QA",
    //   gallery: [
    //     "PASTE_TEST_SUMMARY_URL_HERE",
    //     "PASTE_RESPONSIVE_QA_SUMMARY_URL_HERE",
    //   ],
    // },

    // {
    //   label: "Flutter Mobile R&D",
    //   gallery: [
    //     "PASTE_APPROVED_MOBILE_SCREENSHOT_URL_1_HERE",
    //     "PASTE_APPROVED_MOBILE_SCREENSHOT_URL_2_HERE",
    //   ],
    // },
  ],

  evidencePresentation: {
    galleryTitle: "Application Gallery",
    galleryDescription:
      "Sanitized application screenshots from the documented web MVP.",
    confidentialityNote:
      "Showcase visuals are sanitized or illustrative. Employer information and technical materials should be displayed only where public use has been approved.",
  },

  proofNote:
    "This is a confidential Epazz Tech company project. Only employer-approved, sanitized visuals are published. I used ChatGPT and Claude as AI development assistants for implementation, analysis, and review. I remained responsible for project execution planning, interpreting the approved requirements, defining application, business, security, and database logic, shaping design direction, directing implementation tasks, reviewing generated code and architecture, debugging defects, running verification, and accepting or rejecting changes. This case study presents the completed Angular web MVP and a separate Flutter mobile R&D track. It does not claim full DSCSA or EU FMD network integration, EPCIS certification, GS1 certification, production IoT integration, or a production mobile/offline release. Test numbers represent recorded project checkpoints and may change as development continues.",

  ctaLabel: "View Case Study",

  image:
    "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504029/login_screen_s1pyac.png",

  gallery: [
    "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504029/login_screen_s1pyac.png",
    "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504029/Dashboard_light_mode_unfbvw.png",
    "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1785504029/Dashboard_dark_mode_yltlga.png",
  ],
},

  //===================================================================//

  {
    ...psxResearchCard,
    gallery: [
      "/media/images/psx-architecture.svg",
      "/media/images/psx-database.svg",
      "/media/images/psx-frameworks.svg",
      "/media/images/psx-simulation-matrix.png",
      "/media/images/psx-verification.svg",
      "/media/images/psx-feasibility.svg",
    ],
    galleryCaptions: [
      "Architecture: implemented data validation and synthetic simulation, with the historical strategy link incomplete.",
      "Database evidence: receipts, staged facts, review controls and approved publication.",
      "Framework research: nine static reviews and their dispositions.",
      "Synthetic simulation: 180 reconciled portfolio runs, without historical returns.",
      "Verification: automated tests, SQL integration, replay and manual field comparisons.",
      "Feasibility: hypothetical 3% benefit and the synthetic adverse-gap scenario.",
    ],
    subtitle: "Independent Research & Development",
    duration: "November 2026 – December 2026",
    role: "Independent researcher and developer",
    description: "I wanted to find out whether a personal investment system could move capital between Pakistan Stock Exchange (PSX) securities after accounting for the cost of switching. I built a source-validation pipeline and a deterministic portfolio simulator. The engineering prototype was completed in December 2026. I discontinued active development after the financial feasibility review.",
    ...projectHighlights([
      { title: "Whole lots & buying power", icon: "controls", description: "The ETF fixture rounds orders down to 500-unit lots. Before a purchase, the ledger reserves cash for the executed quantity and charges. An allocation too small for one affordable lot stays in cash." },
      { title: "Partial fills & expiry", icon: "schedule", description: "The synthetic liquidity limit uses prior scheduled sessions, including zero-volume days. Available volume can fill part of an order. After five scheduled opportunities the unfilled remainder expires and completed fills stand." },
      { title: "Settlement & dividends", icon: "tracking", description: "A sale creates a receivable until the scheduled settlement session. Previous-close holdings establish dividend entitlement. Payment goes to bank cash and becomes buying power only after an explicit transfer." },
      { title: "Execution costs", icon: "serialization", description: "The model takes the greater of per-unit and percentage commission on executed gross value, then adds commission tax and a per-unit charge. Both buys and sells incur costs. The test tariffs are illustrative and capital-gains and withholding taxes remain unmodelled." },
    ]),
  },
  {
    id: "ehr-system",
    title: "Multi-Tenant EHR Legacy Support and Modernization",
    shortDesc:
        "Helped maintain a live electronic health record (EHR) system while its team moved older WebForms workflows toward Angular and .NET 8 APIs.",

    description:
      "A confidential healthcare platform case study completed at Epazz Tech. I worked across a live multi-tenant Electronic Health Record system and its parallel modernization initiative. My responsibilities combined legacy defect investigation and support-ticket resolution with contributions to the newer Angular and ASP.NET Core stack, helping preserve operational stability while the platform moved toward a cleaner API-driven architecture.",

    tech: [
      "C#",
      ".NET Framework",
      "ASP.NET WebForms",
      ".NET 8",
      "ASP.NET Core Web API",
      "Angular",
      "TypeScript",
      "SQL Server",
      "Entity Framework",
      "Entity Framework Core",
      "JWT Authentication",
      "Duende IdentityServer",
    ],

    role: "Full-Stack Developer",
    company: "Epazz Tech",
    duration: "December 2025 - Present",
    category: "Multi-Tenant Healthcare Platform",
    team: "Three-developer Agile team",

    context:
      "The product environment included a long-running multi-tenant healthcare platform with clinical and operational modules alongside a newer modernization stack. The system supports workflows such as referrals, intake, provider management, service plans, notes, reporting, and related healthcare operations.",

    purpose:
      "To maintain reliability in the active legacy platform while contributing to a gradual transition toward a more maintainable Angular and .NET architecture.",

    constraints:
      "Changes had to be made safely within a confidential healthcare environment involving sensitive information, production support obligations, shared legacy components, mixed framework generations, tenant-specific behavior, and ongoing modernization work.",

    beforeState:
      "The live product depended on an older .NET Framework and WebForms codebase that required continuous maintenance, while a newer frontend and backend stack was being developed to improve maintainability and long-term support.",

    whatChanged:
      "Investigated defects, resolved support tickets, and stabilized workflows within the legacy EHR while contributing to Angular frontend development and ASP.NET Core/.NET 8 backend services in the modernized platform. Supported API-driven workflows, SQL-backed healthcare operations, secure access patterns, and tenant-aware behavior across the product environment.",

    outcome:
      "Helped maintain continuity for active healthcare workflows while supporting the platform's move toward a more maintainable and API-driven architecture.",

    ...projectHighlights([
      {
        title: "Legacy EHR Defect Resolution",
        icon: "debugging",
        description:
          "Investigated and resolved defects and support tickets across a long-running EHR codebase.",
      },
      {
        title: "Multi-Tenant Care Workflows",
        icon: "workflow",
        description:
          "Worked with multi-tenant healthcare workflows involving referrals, intake, providers, service plans, notes, and reporting.",
      },
      {
        title: "Angular & .NET Services",
        icon: "development",
        description:
          "Contributed to Angular frontend development and ASP.NET Core/.NET 8 backend services.",
      },
      {
        title: "Tenant-Aware API Access",
        icon: "security",
        description:
          "Supported SQL-backed APIs, authenticated functionality, and tenant-aware healthcare workflows.",
      },
      {
        title: "Live System Modernization",
        icon: "maintenance",
        description:
          "Balanced live-system maintenance with modernization work in the same product environment.",
      },
      {
        title: "Agile Team Coordination",
        icon: "collaboration",
        description:
          "Collaborated within a three-developer Agile team and coordinated with international management and cross-functional stakeholders.",
      },
    ]),

    evidence: [
      {
        label: "Legacy EHR",
        gallery: [
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782818732/Pace_old_rb6alq.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782818733/Pace_old2_xyiggj.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782818732/Pace_old3_mvmbuj.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782818733/Pace_old4_cladtm.png",
        ],
      },
      {
        label: "Modernized EHR",
        gallery: [
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782818755/Pace-Plus-New1_idmoey.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782818755/Pace-Plus-New2_gkpxlv.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782818755/Pace-Plus-New3_frzgir.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782819279/Screenshot_2026-06-30_163218_worook.png",
        ],
      },
    ],

    proofNote:
      "This project was completed as confidential healthcare platform work at Epazz Tech. Product identity, patient information, client references, source code, production access, and restricted internal assets are not shared. The presentation focuses on my development contribution to legacy support and modernization. Publish these visuals only if Epazz Tech has approved their public use.",

    ctaLabel: "View Case Study",

    image:
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782818755/Pace-Plus-New1_idmoey.png",

    gallery: [
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782818755/Pace-Plus-New1_idmoey.png",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782818755/Pace-Plus-New2_gkpxlv.png",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1782819279/Screenshot_2026-06-30_163218_worook.png",
    ],
  },

  //===================================================================//

  {
    id: "onc-ehi-export",
    title: "ONC EHI Export and Supporting Security Controls",
    shortDesc:
      "Built backend functionality for patient and population health data exports, including structured files, access checks, and audit history for ONC certification preparation.",

    description:
      "A confidential healthcare compliance case study completed at Epazz Tech for an EHR platform. The product combined standards-based FHIR APIs under /fhir with a separate non-FHIR EHI export workflow under /ehi. As a team member, I individually developed key backend functionality supporting ONC 170.315(b)(10), including export endpoints, ZIP artifact generation, manifest and dataset files, export tracking, authorization-aware access, and operational safeguards. My contribution supported certification preparation but does not represent independent certification ownership.",

    tech: [
      "C#",
      ".NET 9",
      "ASP.NET Core Web API",
      "SQL Server",
      "JWT Bearer Authentication",
      "Duende IdentityServer",
      "HL7 FHIR R4",
      "Background Job Processing",
      "JSON",
      "ZIP Artifact Generation",
    ],

    role: "Backend .NET Developer",
    company: "Epazz Tech",
    duration: "2026",
    category: "Healthcare Compliance Case Study",
    team: "Team-based project",

    context:
      "The EHR platform required a structured and computable EHI export capability for ONC certification support. The solution also needed a clear separation between standards-based FHIR APIs and the ONC-specific non-FHIR export workflow.",

    purpose:
      "To support individual-patient and population EHI exports while keeping access decisions, generated artifacts, execution history, and operational results secure and reviewable.",

    constraints:
      "The work involved sensitive healthcare data, strict authorization rules, certification-focused requirements, potentially long-running exports, artifact integrity, auditability, and clear handling of excluded sensitive data.",

    beforeState:
      "The product needed a reviewable export process with public format documentation, structured patient and population workflows, protected access, clear artifact contents, and operational evidence for technical and compliance assessment.",

    whatChanged:
      "Developed core backend functionality for the EHI export workflow, including public export-format documentation, individual-patient and population endpoints, ZIP generation, manifest metadata, dataset-level JSON output, export history, status transitions, file hashes, dataset counts, filters, limits, and timeout controls. Also supported JWT-based access, authorization policies, patient-context enforcement, protected credential handling, and transport-security expectations for export routes.",

    outcome:
      "Helped create a clearer and more auditable EHI export capability with structured artifacts, protected access, traceable execution history, and evidence that technical and compliance reviewers could assess during certification preparation.",

    ...projectHighlights([
      {
        title: "EHI Export Backend",
        icon: "development",
        description:
          "Individually developed key backend functionality supporting ONC 170.315(b)(10) within a team-based EHR project.",
      },
      {
        title: "Patient & Population Exports",
        icon: "export",
        description:
          "Implemented public export-format documentation and protected individual-patient and population export workflows.",
      },
      {
        title: "ZIP Manifests & JSON Datasets",
        icon: "packaging",
        description:
          "Generated ZIP artifacts containing manifest metadata and dataset-level JSON output.",
      },
      {
        title: "Export History & Integrity",
        icon: "tracking",
        description:
          "Added export tracking with started, completed, and failed states, artifact hashes, and per-dataset record counts.",
      },
      {
        title: "Large Export Safeguards",
        icon: "controls",
        description:
          "Implemented filters, limits, timeouts, and other safeguards for larger export operations.",
      },
      {
        title: "Patient-Scoped Access",
        icon: "security",
        description:
          "Supported authenticated access, authorization policies, and patient-context enforcement for protected routes.",
      },
      {
        title: "FHIR & EHI API Boundaries",
        icon: "workflow",
        description:
          "Maintained a clear separation between FHIR interoperability APIs and the ONC-specific EHI export workflow.",
      },
    ]),

    evidence: [
      {
        label: "Sanitized Technical Evidence",
        gallery: [
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774872955/ChatGPT_Image_Mar_30_2026_05_10_59_PM_cjmili.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774369184/pace_gw6mnj.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774369184/pace1_qrf5kq.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774514183/Screenshot_2026-03-26_133550_gmpsa7.png",
          
        ],
      },
    ],

    proofNote:
      "This project was completed as confidential healthcare platform work at Epazz Tech. Public source code, production access, patient data, and internal certification assets are not shared. This case study describes my specific backend contribution and does not claim that I personally certified the product or own any ONC certification mark. Publish the sanitized visuals only if their public use has been approved.",

    ctaLabel: "View Case Study",

    image:
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774369184/pace_gw6mnj.png",

    gallery: [
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774369184/pace_gw6mnj.png",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774369184/pace1_qrf5kq.png",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774514183/Screenshot_2026-03-26_133550_gmpsa7.png",
    ],
  },

  //===================================================================//

  {
    id: "erp-system",
    title: "Automotive ERP Modernization",
    shortDesc:
      "Built inventory and warehouse workflows for an automotive ERP while helping move its older ASP.NET MVC system toward .NET 8 and Angular.",

    description:
      "A confidential enterprise ERP case study completed at Sanwa Systems for an automotive spare-parts business operating across the UAE and United States. I worked across the legacy ASP.NET MVC platform and its modernization initiative. My strongest ownership covered inventory, warehouse, logistics, order-management, and export-related workflows, supported by backend APIs, SQL Server operations, business-rule implementation, production issue resolution, and direct collaboration with the product owner.",

    tech: [
      "C#",
      "ASP.NET MVC",
      ".NET 8",
      "ASP.NET Core Web API",
      "Angular",
      "JavaScript",
      "Entity Framework",
      "SQL Server",
      "Stored Procedures",
      "REST APIs",
      "Microsoft Azure",
      "Git",
      "Jira",
    ],

    role: "ASP.NET Developer",
    company: "Sanwa Systems",
    duration: "May 2024 - November 2025",
    category: "Enterprise ERP Modernization",

    context:
      "The ERP ecosystem supported business-critical automotive spare-parts operations across inventory, warehousing, logistics, orders, exports, B2B, B2C, HRM, and mobile-connected workflows for UAE and US operations.",

    purpose:
      "To maintain continuity in the legacy ERP while improving important operational workflows and supporting a gradual move toward a more maintainable API-driven architecture.",

    constraints:
      "The work involved legacy dependencies, complex operational rules, production reliability requirements, SQL-heavy workflows, direct product-owner coordination, and gradual modernization without interrupting daily business operations.",

    beforeState:
      "The business depended on an established ASP.NET MVC ERP that required ongoing maintenance and enhancement while newer APIs, interfaces, and architectural patterns were introduced.",

    whatChanged:
      "Independently designed and developed major workflows covering inventory, warehouse operations, logistics, order processing, and export-related functionality. Maintained existing MVC modules, implemented backend services and REST APIs, optimized SQL Server queries and stored procedures, resolved production defects, and contributed to the transition toward a .NET 8 and Angular architecture.",

    outcome:
      "Helped sustain business-critical ERP operations while improving workflow reliability, database performance, backend maintainability, and modernization progress across major automotive supply-chain functions.",

    ...projectHighlights([
      {
        title: "Inventory, Warehouse & Logistics",
        icon: "workflow",
        description:
          "Independently designed and developed major business modules covering inventory, warehouse operations, logistics, and export-related processes.",
      },
      {
        title: "Legacy ERP Maintenance",
        icon: "maintenance",
        description:
          "Maintained and enhanced ERP functionality built with ASP.NET MVC, C#, Entity Framework, and SQL Server.",
      },
      {
        title: "Angular & .NET 8 Modernization",
        icon: "development",
        description:
          "Contributed to modernization through .NET 8 APIs and Angular-integrated workflows.",
      },
      {
        title: "Business Rules & Validation",
        icon: "controls",
        description:
          "Implemented business rules, backend services, validation logic, and database integrations for operational modules.",
      },
      {
        title: "SQL Server Optimization",
        icon: "master-data",
        description:
          "Developed and optimized SQL Server queries, stored procedures, database structures, and data-access workflows.",
      },
      {
        title: "Production Defect Resolution",
        icon: "debugging",
        description:
          "Investigated production issues and resolved defects affecting important ERP operations.",
      },
      {
        title: "Business Requirements",
        icon: "collaboration",
        description:
          "Worked directly with the CEO and product owner to translate UAE and US business processes into software functionality.",
      },
      {
        title: "Azure Deployment & Maintenance",
        icon: "cloud",
        description:
          "Gained practical experience deploying and maintaining .NET applications in Microsoft Azure environments.",
      },
    ]),

    evidence: [
      {
        label: "Legacy ERP",
        gallery: [
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169233/Capture12_bxq4hk.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169232/Capture_1_lidnoq.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169232/ADD_PRODUCT_1_1_ddhgjh.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169232/Capture88_tlxnd3.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169231/Capture2_hi6jqw.png",
        ],
      },
      {
        label: "Modernized ERP",
        gallery: [
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774170381/login_system_z3f6ko.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774367564/Screenshot_2026-03-22_135237_domqrn.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169939/dark_mode_nk6xdb.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169983/order_managment_m6q0bs.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169982/Order_Pickup_ynxwjk.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169983/Warehouse_rhzczd.png",
        ],
      },
    ],

    proofNote:
      "This project was completed as confidential enterprise work at Sanwa Systems. Public source code, production access, customer data, and restricted internal workflows are not shared. The presentation focuses on my module ownership, maintenance work, modernization contribution, and sanitized supporting material. Publish these visuals only if Sanwa Systems has approved their public use.",

    ctaLabel: "View Case Study",

    image:
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169939/dark_mode_nk6xdb.png",

    gallery: [
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774170381/login_system_z3f6ko.png",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774367564/Screenshot_2026-03-22_135237_domqrn.png",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169939/dark_mode_nk6xdb.png",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774169233/Capture12_bxq4hk.png",
    ],
  },

  //===================================================================//

  {
    id: "selenium-bot",
    title: "Selenium Browser Automation System",
    shortDesc:
      "Built browser automation with one teammate. Explicit waits and exception handling helped recover when dynamic pages loaded slowly or changed state.",

    description:
      "A confidential automation project completed at Spacedome by a two-member team. We developed a Selenium-based system to automate repetitive browser workflows involving web scraping, form completion, submissions, and location-sensitive execution. My work focused on Python automation logic, browser interaction, structured data extraction, exception handling, wait strategies, and reliable execution across changing webpage conditions.",

    tech: [
      "Python",
      "Selenium",
      "Browser Automation",
      "Web Scraping",
      "Data Extraction",
      "Workflow Automation",
      "Exception Handling",
    ],

    role: "Backend Python Developer",
    company: "Spacedome (NASTP)",
    duration: "2023 - 2024",
    category: "Confidential Automation Case Study",
    team: "Two-member team",

    context:
      "The project involved repetitive browser activities across dynamic websites where manual execution was time-consuming and location requirements affected how certain workflows needed to run.",

    purpose:
      "To automate structured data extraction, form completion, submission workflows, and location-sensitive browser operations while improving repeatability and execution reliability.",

    constraints:
      "The automation had to handle changing page states, asynchronous content, variable response times, form validation, location-based network requirements, and failures that could interrupt longer workflows.",

    beforeState:
      "The target activities required repeated manual browser interaction, making execution slower, less consistent, and harder to repeat across multiple workflow conditions.",

    whatChanged:
      "Implemented Selenium automation for navigation, data extraction, form filling, validation, and submission. Added explicit wait strategies, exception handling, retry-oriented behavior, and location-sensitive execution based on project requirements.",

    outcome:
      "Converted repetitive browser activities into a more structured and repeatable workflow with improved handling of dynamic content, timing differences, validation states, and recoverable failures.",

    ...projectHighlights([
      {
        title: "Browser & Form Automation",
        icon: "browser",
        description:
          "Automated browser navigation, form completion, validation, and submission workflows.",
      },
      {
        title: "Dynamic Page Extraction",
        icon: "data-services",
        description:
          "Extracted structured data from dynamic web pages using Python and Selenium.",
      },
      {
        title: "Location-Sensitive Execution",
        icon: "location",
        description:
          "Supported location-sensitive execution according to project requirements.",
      },
      {
        title: "Workflow Recovery",
        icon: "maintenance",
        description:
          "Improved stability through explicit waits, exception handling, and recoverable workflow behavior.",
      },
      {
        title: "Automation Teamwork",
        icon: "collaboration",
        description:
          "Collaborated with one teammate to develop and maintain the confidential automation solution.",
      },
    ]),

    proofNote:
      "This project was completed as confidential company-associated work at Spacedome. Source code, target-system access, private workflow logic, and production data are not publicly available. The displayed visuals should remain conceptual or sanitized and must not reveal the target websites or private operating details.",

    ctaLabel: "View Case Study",

    image:
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774596210/selenium-bot_jaehdr.png",

    gallery: [
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774596210/selenium-bot_jaehdr.png",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774596211/Bot_bxy54a.png",
    ],
  },

  //===================================================================//

  {
    id: "home-automation",
    title: "IoT Home Automation System",
    shortDesc:
      "Built a final-year home automation prototype linking Flutter controls through Django APIs to ESP8266/Arduino hardware.",

    description:
      "A supervised bachelor's final-year thesis completed at Abasyn University under Mr. Abdul Hannan, Assistant Professor. I developed the Flutter mobile application, built Django/Python APIs connecting the application with IoT devices, and programmed Arduino-based hardware logic for appliance control and sensor-driven behavior. The project combined mobile development, backend services, database communication, networking, and physical hardware into one working prototype.",

    tech: [
      "Flutter",
      "Dart",
      "Django",
      "Python",
      "REST APIs",
      "Arduino IDE",
      "C/C++",
      "ESP8266",
      "IoT",
      "Sensor Integration",
    ],

    role: "Mobile, Backend and IoT Developer",
    company: "Abasyn University",
    duration: "2023 - 2024",
    category: "Bachelor's Final-Year Project",
    supervisor: "Mr. Abdul Hannan, Assistant Professor",

    context:
      "The thesis explored how a mobile application, backend APIs, connected hardware, and sensors could be combined into a practical home-automation solution using accessible development tools and low-cost IoT components.",

    purpose:
      "To allow users to monitor and control household appliances through a Flutter application communicating with IoT hardware through Django-based backend APIs.",

    constraints:
      "The project required communication across mobile, backend, database, network, microcontroller, relay, appliance, and sensor layers while working within an academic budget and available hardware resources.",

    beforeState:
      "Home-device control and monitoring were handled manually without a unified mobile interface, backend communication layer, scheduling workflow, or sensor-driven automation logic.",

    whatChanged:
      "Built the Flutter application as the user-facing control layer, developed Django/Python APIs for communication and data processing, and programmed ESP8266/Arduino logic for appliance switching, scheduling, monitoring, and sensor-based automation.",

    outcome:
      "Delivered a working end-to-end prototype demonstrating mobile-controlled appliances, backend-mediated device communication, sensor interaction, scheduled actions, and integrated hardware-software behavior.",

    ...projectHighlights([
      {
        title: "Mobile Device Control",
        icon: "mobile",
        description:
          "Built the Flutter application for monitoring and controlling connected household devices.",
      },
      {
        title: "Mobile-to-Hardware APIs",
        icon: "development",
        description:
          "Developed Django/Python REST APIs connecting the mobile application with the IoT hardware layer.",
      },
      {
        title: "Appliance & Sensor Logic",
        icon: "hardware",
        description:
          "Programmed ESP8266 and Arduino-based logic for appliance switching and sensor-driven behavior.",
      },
      {
        title: "Hardware & Software Integration",
        icon: "network",
        description:
          "Integrated mobile software, backend services, database communication, networking, and physical hardware.",
      },
      {
        title: "Schedules & Automated Responses",
        icon: "schedule",
        description:
          "Implemented device control, monitoring, scheduling, and automated-response use cases.",
      },
      {
        title: "System Documentation",
        icon: "documentation",
        description:
          "Documented the project through system diagrams, application screenshots, hardware photographs, demonstration videos, and a formal thesis.",
      },
    ]),

    evidence: [
      {
        label: "System Architecture and Design",
        gallery: [
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774078922/System_Architecture_Diagram_czwwia.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774078922/Sequence_Diagram_nt7r6i.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774078921/ER_Diagram_c07eow.png",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774078922/circuit_Diagram_zsz7dz.png",
        ],
      },
      {
        label: "Flutter Application",
        gallery: [
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018657/Logo_efqyjk.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018658/Signup_screen_odkj6y.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018657/Login_screen_vtyxv0.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018657/Home_screen_vxhuaw.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018657/Bedroom_light_voxa2c.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018658/Scheduling_Screen_msuzic.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018657/Bathroom_Fan_b4tagd.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018657/Kitchen_Screen_r7ynom.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018657/Automation_Screen_eke30n.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018657/Profile_Screen_wkgf32.jpg",
        ],
      },
      {
        label: "Hardware Prototype",
        gallery: [
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774050503/1_wdieil.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774050503/2_odttch.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774050504/3_udpsuu.jpg",
          "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774050504/4_a781kz.jpg",
        ],
      },
      {
        label: "System Demonstrations",
        gallery: [
          "https://res.cloudinary.com/dxeoxpsm5/video/upload/v1774050469/2_cy6cb2.mp4",
          "https://res.cloudinary.com/dxeoxpsm5/video/upload/v1774050469/3_wm4fl1.mp4",
          "https://res.cloudinary.com/dxeoxpsm5/video/upload/v1774050469/4_bjimkt.mp4",
        ],
      },
      {
        label: "Thesis Documentation",
        url: "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774050551/Home_Automation_System_Ibrahim_final_dmxbyn.pdf",
      },
    ],

    proofNote:
      "This project was completed as a supervised bachelor's final-year thesis. The portfolio evidence includes original application screens, architecture diagrams, hardware photographs, demonstration videos, and thesis documentation.",

    ctaLabel: "View Project Evidence",

    image:
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774078922/System_Architecture_Diagram_czwwia.png",

    gallery: [
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018657/Logo_efqyjk.jpg",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774018657/Home_screen_vxhuaw.jpg",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774078922/System_Architecture_Diagram_czwwia.png",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774050504/4_a781kz.jpg",
    ],
  },

  //===================================================================//

  {
    id: "private-cloud",
    title: "OpenStack Private Cloud Lab",
    shortDesc:
      "Our four-person university team built a five-node OpenStack lab to practice networking, virtual machine provisioning, and tenant isolation.",

    description:
      "A hands-on academic infrastructure project completed at Abasyn University under Prof. Asad Hanif. Our four-member team configured a functional private-cloud environment using five university laboratory computers connected through a dedicated local network. The project provided practical experience with controller and compute roles, OpenStack services, virtual-machine provisioning, inter-node communication, dashboard operations, and tenant isolation.",

    tech: [
      "OpenStack",
      "Ubuntu Linux",
      "Nova",
      "Neutron",
      "Glance",
      "Keystone",
      "Networking",
      "Virtualization",
      "Private Cloud",
    ],

    role: "Cloud Infrastructure Team Member",
    company: "Abasyn University",
    duration: "2022",
    category: "Academic Infrastructure Project",
    team: "Four-member team",
    supervisor: "Prof. Asad Hanif",

    context:
      "The project was created to move beyond theoretical cloud-computing coursework and gain practical experience deploying a private-cloud environment on physical university hardware.",

    purpose:
      "To configure a working local private cloud capable of provisioning virtual machines, managing identities and images, connecting controller and compute nodes, and demonstrating tenant-isolated cloud operations.",

    constraints:
      "The team worked with five existing laboratory computers, local network resources, limited hardware capacity, manual Linux configuration, and the complexity of coordinating several OpenStack services across physical nodes.",

    beforeState:
      "The cloud-computing concepts had previously been studied mainly through coursework without a functioning multi-node environment for practical deployment and validation.",

    whatChanged:
      "Contributed to a five-node topology with controller and compute responsibilities, configured static network addresses and inter-node connectivity, helped deploy core OpenStack services, created users and projects, uploaded machine images, provisioned virtual machines, and validated dashboard and tenant-isolation behavior.",

    outcome:
      "Delivered a functioning educational private-cloud lab that demonstrated identity management, image management, compute provisioning, virtual networking, multi-node communication, and tenant isolation on real hardware.",

    ...projectHighlights([
      {
        title: "Five-Node Cloud Topology",
        icon: "network",
        description:
          "Contributed to a five-node topology with defined controller and compute responsibilities.",
      },
      {
        title: "Inter-Node Connectivity",
        icon: "controls",
        description:
          "Configured static IP addressing and validated inter-node network connectivity.",
      },
      {
        title: "OpenStack Services",
        icon: "cloud",
        description:
          "Helped deploy and configure Nova, Neutron, Glance, and Keystone services.",
      },
      {
        title: "Virtual Machine Provisioning",
        icon: "infrastructure",
        description:
          "Provisioned virtual machines and managed resources through the OpenStack dashboard.",
      },
      {
        title: "Tenant Isolation",
        icon: "security",
        description:
          "Created users, projects, and isolated tenant environments.",
      },
      {
        title: "Linux & Virtualization Lab",
        icon: "terminal",
        description:
          "Gained practical Linux, networking, virtualization, and cloud-infrastructure experience beyond classroom theory.",
      },
    ]),

    proofNote:
      "The original environment was built as a university laboratory project. Original deployment screenshots are not available, so the supporting topology and architecture diagrams were reconstructed for portfolio presentation and should be labeled as reconstructed visuals.",

    ctaLabel: "View Case Study",

    image:
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774596192/topology-diagram_ahrcs1.png",

    gallery: [
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774596192/topology-diagram_ahrcs1.png",
      "https://res.cloudinary.com/dxeoxpsm5/image/upload/v1774596191/architecture-diagram_us3bcq.png",
    ],
  },
];
