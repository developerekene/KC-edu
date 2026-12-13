import {
  CareerStageId,
  CareerTrackId,
} from "../TypesAndInterface/TypesAndInterface";

// ============================================================================
// 1. QUARTERLY CHECK-IN & 90-DAY PROMOTION RUBRIC DIMENSIONS
// ============================================================================
export interface RubricDimension {
  id: string;
  label: string;
  description: string;
  gapAction: string;
}

export const PROMOTION_RUBRIC_DIMENSIONS: RubricDimension[] = [
  {
    id: "technical-craft",
    label: "Technical Craft & Code Quality",
    description:
      "Clean architecture, testing rigor, accessibility, security, and maintainability.",
    gapAction:
      "Complete your track's core courses and pass at least 2 Coding Sandbox labs with 100% test pass rate.",
  },
  {
    id: "execution-ownership",
    label: "Feature Ownership & Delivery",
    description:
      "Breaking down ambiguous requirements and shipping reliable work on schedule.",
    gapAction:
      "Submit your next Year District Capstone with a live repository and concrete engineering metrics.",
  },
  {
    id: "problem-solving",
    label: "Systems & Critical Thinking",
    description:
      "Debugging root causes, evaluating trade-offs, and writing clear technical RFCs.",
    gapAction:
      "Complete the Critical Thinking course and score ≥ 70% on the Reflections mastery exam.",
  },
  {
    id: "collaboration",
    label: "Team Communication & Code Reviews",
    description:
      "Constructive PR reviews, proactive blocker escalation, and cross-functional alignment.",
    gapAction:
      "Join your track's Peer Accountability Guild and share weekly engineering check-ins.",
  },
  {
    id: "visibility-mentorship",
    label: "Strategic Visibility & Mentorship",
    description:
      "Documenting impact, sharing knowledge publicly, and helping unblock junior teammates.",
    gapAction:
      "Log measurable work achievements in Profile and publish your Verified Public Portfolio link.",
  },
];

// ============================================================================
// 2. ADAPTIVE DIAGNOSTIC & SKILL RADAR QUESTION BANKS (ALL 8 TRACKS)
// ============================================================================
export interface DiagnosticQuestion {
  id: string;
  skillArea: string;
  stageWeight: CareerStageId;
  question: string;
  options: string[];
  correctIndex: number;
}

export const DIAGNOSTIC_BANKS: Record<CareerTrackId, DiagnosticQuestion[]> = {
  "frontend-engineering": [
    {
      id: "diag-fe-1",
      skillArea: "Semantic HTML & A11y",
      stageWeight: "year-1",
      question:
        "Which HTML element should wrap the primary site navigation links for optimal screen-reader landmark navigation?",
      options: [
        "<div class='nav'>",
        "<nav>",
        "<section id='menu'>",
        "<header-links>",
      ],
      correctIndex: 1,
    },
    {
      id: "diag-fe-2",
      skillArea: "CSS Layout Systems",
      stageWeight: "year-1",
      question:
        "When designing a two-dimensional dashboard layout that requires aligning items across both rows and columns simultaneously, which CSS system is purpose-built?",
      options: [
        "CSS Float",
        "CSS Grid",
        "Inline-block positioning",
        "Absolute positioning",
      ],
      correctIndex: 1,
    },
    {
      id: "diag-fe-3",
      skillArea: "JavaScript Core",
      stageWeight: "year-1",
      question:
        "What does Array.prototype.map() always return compared to Array.prototype.forEach()?",
      options: [
        "Mutates the original array in place",
        "A new array of the same length with transformed values",
        "Only elements that match a truthy condition",
        "Undefined",
      ],
      correctIndex: 1,
    },
    {
      id: "diag-fe-4",
      skillArea: "Async & State Management",
      stageWeight: "year-2",
      question:
        "You need to fetch three independent API endpoints in parallel and render once all three resolve. Which pattern minimizes total wait time?",
      options: [
        "Await each fetch sequentially inside a for-loop",
        "Use Promise.all([fetchA(), fetchB(), fetchC()])",
        "Nest three setTimeout callbacks",
        "Store promises in localStorage first",
      ],
      correctIndex: 1,
    },
    {
      id: "diag-fe-5",
      skillArea: "Performance & Architecture",
      stageWeight: "year-2",
      question:
        "Which metric measures visual stability and ensures buttons don't unexpectedly jump while images or fonts load?",
      options: [
        "Cumulative Layout Shift (CLS)",
        "Time to First Byte (TTFB)",
        "Total Blocking Script Count",
        "Memory Heap Delta",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-fe-6",
      skillArea: "Architecture & Mentorship",
      stageWeight: "year-3",
      question:
        "Before introducing a breaking design-system token change across 12 product screens, what is the strongest Intermediate/Senior engineering practice?",
      options: [
        "Merge directly to main on Friday afternoon",
        "Write a concise RFC covering migration path, backward compatibility, and rollout metrics",
        "Duplicate CSS files per screen to avoid touching shared tokens",
        "Ask QA to manually test without documenting the change",
      ],
      correctIndex: 1,
    },
  ],

  "backend-engineering": [
    {
      id: "diag-be-1",
      skillArea: "REST API Design",
      stageWeight: "year-1",
      question:
        "Which HTTP status code is most appropriate when a client submits invalid JSON payload fields to a POST endpoint?",
      options: ["200 OK", "400 Bad Request (or 422 Unprocessable Entity)", "502 Bad Gateway", "301 Moved Permanently"],
      correctIndex: 1,
    },
    {
      id: "diag-be-2",
      skillArea: "Relational Databases",
      stageWeight: "year-1",
      question:
        "Why should you use parameterized queries instead of string concatenation when executing SQL queries with user input?",
      options: [
        "To prevent SQL injection attacks and allow safe query plan reuse",
        "Because SQL strings cannot contain numbers",
        "To bypass database permissions",
        "To avoid defining primary keys",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-be-3",
      skillArea: "Authentication & Security",
      stageWeight: "year-2",
      question:
        "How should user passwords be stored in a production backend database?",
      options: [
        "Plaintext inside an encrypted JSON file",
        "Hashed with a slow salted password hashing algorithm like Argon2 or bcrypt",
        "Encoded in Base64",
        "Stored inside client localStorage",
      ],
      correctIndex: 1,
    },
    {
      id: "diag-be-4",
      skillArea: "Scalability & Caching",
      stageWeight: "year-2",
      question:
        "An endpoint runs a heavy read query on rarely changing catalog data causing DB CPU spikes. What is the highest-leverage first optimization?",
      options: [
        "Add database indexing and a TTL-bounded cache layer (e.g., Redis)",
        "Increase client retry loops",
        "Remove pagination limits",
        "Disable server logging",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-be-5",
      skillArea: "Distributed Reliability",
      stageWeight: "year-3",
      question:
        "Why should payment or order creation APIs accept an Idempotency-Key header?",
      options: [
        "To ensure safe network retries never double-charge or create duplicate records",
        "To compress JSON responses",
        "To bypass TLS handshakes",
        "To skip input validation",
      ],
      correctIndex: 0,
    },
  ],

  "fullstack-engineering": [
    {
      id: "diag-fs-1",
      skillArea: "Web Fundamentals",
      stageWeight: "year-1",
      question:
        "Which HTTP status code best represents a newly created resource after a successful POST request?",
      options: ["200 OK", "201 Created", "204 No Content", "302 Found"],
      correctIndex: 1,
    },
    {
      id: "diag-fs-2",
      skillArea: "Data Modeling",
      stageWeight: "year-1",
      question:
        "When modeling a many-to-many relationship between Learners and Courses in a relational database, what is the standard pattern?",
      options: [
        "Store comma-separated IDs inside one text column",
        "Create a join/enrollment table referencing both learner_id and course_id",
        "Duplicate learner records for every course",
        "Keep relationships only on the frontend",
      ],
      correctIndex: 1,
    },
    {
      id: "diag-fs-3",
      skillArea: "API & Auth Security",
      stageWeight: "year-2",
      question:
        "Where must authorization checks (verifying a user owns a record before updating it) ALWAYS be enforced?",
      options: [
        "Only by hiding the Edit button in the UI",
        "On the server / database security rules on every write request",
        "Only during user registration",
        "Inside CSS media queries",
      ],
      correctIndex: 1,
    },
    {
      id: "diag-fs-4",
      skillArea: "Full-Stack Performance",
      stageWeight: "year-2",
      question:
        "What is the classic 'N+1 query problem' when rendering a feed of 50 courses and their mentor names?",
      options: [
        "Executing 1 query for courses plus 50 separate queries to fetch each mentor individually",
        "Rendering 51 CSS classes",
        "Having more than 1 frontend route",
        "Using async/await inside React",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-fs-5",
      skillArea: "Systems Architecture",
      stageWeight: "year-3",
      question:
        "Which deployment strategy lets you route 5% of production traffic to a new release before rolling out to 100%?",
      options: [
        "Canary deployment",
        "Manual FTP upload",
        "Cold reboot deployment",
        "Single-branch hotfix",
      ],
      correctIndex: 0,
    },
  ],

  "product-design": [
    {
      id: "diag-pd-1",
      skillArea: "Accessibility & Contrast",
      stageWeight: "year-1",
      question:
        "What is the minimum WCAG AA color contrast ratio required for standard body text?",
      options: ["2.0:1", "4.5:1", "1.5:1", "10:1"],
      correctIndex: 1,
    },
    {
      id: "diag-pd-2",
      skillArea: "UX Research",
      stageWeight: "year-1",
      question:
        "During usability testing, a participant hesitates on the checkout screen. What should the researcher do first?",
      options: [
        "Immediately point to the correct button",
        "Stay quiet, observe, and ask open-ended questions about what they expect to happen",
        "Skip the task and move on",
        "Defend why the button was placed there",
      ],
      correctIndex: 1,
    },
    {
      id: "diag-pd-3",
      skillArea: "Design Systems",
      stageWeight: "year-2",
      question:
        "What is the primary advantage of semantic design tokens (e.g., color.surface.primary) over raw hex values?",
      options: [
        "They enable consistent theming, accessibility updates, and clean designer-to-engineer handoff",
        "They increase bundle size",
        "They prevent engineers from writing CSS",
        "They eliminate the need for responsive layouts",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-pd-4",
      skillArea: "Product Strategy",
      stageWeight: "year-3",
      question:
        "How should an Intermediate/Senior Product Designer validate whether a redesign actually succeeded post-launch?",
      options: [
        "Track pre-defined behavioral metrics (task completion, drop-off, retention) alongside qualitative feedback",
        "Rely solely on internal stakeholder opinions",
        "Count how many Figma frames were created",
        "Wait for support tickets to pile up",
      ],
      correctIndex: 0,
    },
  ],

  "data-analytics": [
    {
      id: "diag-da-1",
      skillArea: "SQL Joins",
      stageWeight: "year-1",
      question:
        "Which SQL join keeps all rows from the left table (e.g., all registered learners) even if they have zero matching rows in the right table (enrollments)?",
      options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"],
      correctIndex: 1,
    },
    {
      id: "diag-da-2",
      skillArea: "Metric Integrity",
      stageWeight: "year-1",
      question:
        "Why is median often preferred over arithmetic mean when reporting user session duration or income?",
      options: [
        "Median is resilient to extreme outliers that skew averages",
        "Median is always higher than mean",
        "SQL cannot calculate averages",
        "Median ignores 90% of rows randomly",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-da-3",
      skillArea: "Cohort & Funnel Analysis",
      stageWeight: "year-2",
      question:
        "What does a Day-30 cohort retention curve measure?",
      options: [
        "The percentage of users from a signup cohort who remain active 30 days later",
        "Total pageviews in the last 30 minutes",
        "Database storage growth in megabytes",
        "The number of SQL tables created",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-da-4",
      skillArea: "Causal Reasoning",
      stageWeight: "year-3",
      question:
        "Users who customize their avatar retain 3x better. Before telling Product to force avatar customization on onboarding, what must you check?",
      options: [
        "Selection bias — highly motivated users may customize avatars AND retain regardless of the prompt",
        "Change the dashboard color scheme",
        "Delete users without avatars from the query",
        "Aggregate weekly instead of daily",
      ],
      correctIndex: 0,
    },
  ],

  "cloud-devops": [
    {
      id: "diag-cd-1",
      skillArea: "Containers & Docker",
      stageWeight: "year-1",
      question:
        "What is the primary benefit of a multi-stage Dockerfile in production?",
      options: [
        "Keeps build compilers out of the final runtime image, shrinking image size and attack surface",
        "Runs multiple databases inside one container",
        "Eliminates the need for environment variables",
        "Disables container health checks",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-cd-2",
      skillArea: "CI/CD Pipelines",
      stageWeight: "year-1",
      question:
        "Which check should run automatically on every pull request before merging to main?",
      options: [
        "Linting, typechecking, automated tests, and build verification",
        "Manual server SSH edits",
        "Deleting production backups",
        "Hardcoding production secrets into Git",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-cd-3",
      skillArea: "Observability",
      stageWeight: "year-2",
      question:
        "What are the three classic pillars of cloud system observability?",
      options: [
        "Logs, Metrics, and Distributed Traces",
        "HTML, CSS, and JavaScript",
        "DNS, VPN, and SSH",
        "Sprints, Tickets, and Demos",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-cd-4",
      skillArea: "SRE & Reliability",
      stageWeight: "year-3",
      question:
        "What is the core principle of a blameless incident postmortem?",
      options: [
        "Identify systemic process and tooling gaps rather than blaming individuals so teams share truth and prevent repeats",
        "Assign fault to the last engineer who merged code",
        "Hide outages from stakeholders",
        "Avoid writing follow-up action items",
      ],
      correctIndex: 0,
    },
  ],

  cybersecurity: [
    {
      id: "diag-cs-1",
      skillArea: "OWASP Top 10",
      stageWeight: "year-1",
      question:
        "What vulnerability occurs when an API lets User A read or modify User B's record simply by changing an ID in the URL?",
      options: [
        "Broken Object Level Authorization (BOLA / IDOR)",
        "CSS Injection",
        "DNS Caching",
        "Memory Fragmentation",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-cs-2",
      skillArea: "Web Defense",
      stageWeight: "year-1",
      question:
        "How do modern web frameworks primarily prevent Cross-Site Scripting (XSS)?",
      options: [
        "Contextual output encoding/escaping of untrusted data and avoiding raw HTML injection",
        "Using longer CSS class names",
        "Disabling HTTPS",
        "Storing passwords in cookies",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-cs-3",
      skillArea: "Access Control",
      stageWeight: "year-2",
      question:
        "What does the Principle of Least Privilege require?",
      options: [
        "Grant users and services only the minimal permissions needed to perform their exact task",
        "Give all developers root production access for speed",
        "Share one admin password across a team",
        "Disable audit logging on read operations",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-cs-4",
      skillArea: "Threat Modeling",
      stageWeight: "year-3",
      question:
        "When is the most cost-effective phase to perform a security threat model on a new feature?",
      options: [
        "During architecture and design, before production code is written",
        "After a public security breach",
        "Only once per decade",
        "After deprecating the service",
      ],
      correctIndex: 0,
    },
  ],

  "critical-thinking-leadership": [
    {
      id: "diag-ct-1",
      skillArea: "Logic & Bias Detection",
      stageWeight: "year-1",
      question:
        "A team keeps pouring budget into a failing feature solely because they already spent 6 months building it. Which cognitive bias is active?",
      options: [
        "Confirmation bias",
        "Sunk cost fallacy",
        "Survivorship bias",
        "Anchoring effect",
      ],
      correctIndex: 1,
    },
    {
      id: "diag-ct-2",
      skillArea: "Evidence Evaluation",
      stageWeight: "year-1",
      question:
        "Two metrics move upward during the same week. What must a rigorous thinker verify before claiming one caused the other?",
      options: [
        "Confounding variables, temporal sequence, and controlled comparison",
        "Whether the chart looks visually appealing",
        "How strongly executives believe the story",
        "Whether the sample size is under 5 people",
      ],
      correctIndex: 0,
    },
    {
      id: "diag-ct-3",
      skillArea: "Decision Frameworks",
      stageWeight: "year-2",
      question:
        "What makes an architectural or product trade-off memo actionable for stakeholders?",
      options: [
        "Listing only the author's favorite option",
        "Defining explicit criteria, comparing 2–3 realistic options with risks, and stating a clear recommendation",
        "Delaying the decision indefinitely",
        "Writing 20 pages without a summary",
      ],
      correctIndex: 1,
    },
    {
      id: "diag-ct-4",
      skillArea: "Strategic Leadership",
      stageWeight: "year-3",
      question:
        "When mentoring a junior teammate who is stuck on a problem, which approach builds durable capability?",
      options: [
        "Rewrite their work silently without explanation",
        "Guide them with targeted questions to diagnose the root cause and own the fix",
        "Tell them to figure it out with no feedback",
        "Escalate immediately to upper management",
      ],
      correctIndex: 1,
    },
  ],
};

// ============================================================================
// 3. REAL-WORLD CAPSTONE PROJECT BRIEFS (ALL 8 TRACKS)
// ============================================================================
export interface CapstoneBrief {
  id: string;
  trackId: CareerTrackId;
  stageId: CareerStageId;
  title: string;
  brief: string;
  deliverables: string[];
  rubricCriteria: string[];
}

export const CAPSTONE_BRIEFS: CapstoneBrief[] = [
  {
    id: "cap-fe-y1",
    trackId: "frontend-engineering",
    stageId: "year-1",
    title: "Accessible Multi-Breakpoint Product Landing & Pricing Suite",
    brief:
      "Build a semantic HTML5 + CSS Grid/Flexbox marketing site with full keyboard navigation, WCAG AA contrast, and an interactive pricing toggle.",
    deliverables: [
      "Semantic landmarks (<header>, <nav>, <main>, <footer>)",
      "Responsive layout tested at 375px, 768px, and 1440px",
      "Zero Lighthouse accessibility violations",
    ],
    rubricCriteria: [
      "Semantic Markup & Accessibility",
      "Responsive CSS Grid/Flexbox Execution",
      "Interactive JavaScript Cleanliness",
      "Documentation & Live Deployment",
    ],
  },
  {
    id: "cap-fe-y2",
    trackId: "frontend-engineering",
    stageId: "year-2",
    title: "Interactive Analytics Dashboard with Async Filtering & State",
    brief:
      "Architect a reusable component dashboard that consumes paginated API data, supports instant search/filter, optimistic UI updates, and empty/error states.",
    deliverables: [
      "Modular component architecture with typed state",
      "Loading skeletons, retryable error boundaries, and debounced search",
      "Unit tests covering filtering and formatting utilities",
    ],
    rubricCriteria: [
      "Component Architecture & Reusability",
      "Async Data & Edge-Case Handling",
      "Performance & Render Efficiency",
      "Automated Test Coverage & README",
    ],
  },
  {
    id: "cap-fe-y3",
    trackId: "frontend-engineering",
    stageId: "year-3",
    title: "Design System Package & Frontend Architecture RFC",
    brief:
      "Publish a tokenized UI primitive library (Button, Input, Modal, DataTable) accompanied by an Architecture RFC explaining versioning, performance budgets, and adoption strategy.",
    deliverables: [
      "Tokenized theme system + accessible keyboard primitives",
      "Architecture RFC covering trade-offs and migration guide",
      "Performance audit demonstrating <1.8s LCP & <0.05 CLS",
    ],
    rubricCriteria: [
      "System API Ergonomics & Tokens",
      "RFC Clarity & Trade-Off Analysis",
      "Core Web Vitals Optimization",
      "Mentorship-Grade Documentation",
    ],
  },
  {
    id: "cap-be-y1",
    trackId: "backend-engineering",
    stageId: "year-1",
    title: "Authenticated Python REST API with Relational Schema",
    brief:
      "Build a versioned REST API supporting user registration, role-based access control, pagination, input validation, and PostgreSQL/SQLite persistence.",
    deliverables: [
      "Normalized schema with foreign keys and migrations",
      "Validation middleware & consistent JSON error responses",
      "Automated endpoint integration test suite",
    ],
    rubricCriteria: [
      "API Contract & Error Handling",
      "Relational Data Modeling",
      "Auth & Security Hygiene",
      "Test Suite & OpenAPI Docs",
    ],
  },
  {
    id: "cap-be-y2",
    trackId: "backend-engineering",
    stageId: "year-2",
    title: "Containerized Service with Caching, Queues & Observability",
    brief:
      "Package a backend service in a multi-stage Docker container with rate limiting, structured logging, health checks, and background job processing.",
    deliverables: [
      "Multi-stage Dockerfile & local compose stack",
      "Rate limiting + idempotency on write endpoints",
      "Latency and error metrics dashboard documentation",
    ],
    rubricCriteria: [
      "Container & Release Engineering",
      "Concurrency & Idempotency",
      "Observability & Alerting",
      "Load Test Benchmarks",
    ],
  },
  {
    id: "cap-fs-y2",
    trackId: "fullstack-engineering",
    stageId: "year-2",
    title: "End-to-End SaaS Workspace with Auth & Role Permissions",
    brief:
      "Deliver a full-stack application with server-validated authentication, role-based database rules, REST/JSON endpoints, and responsive UI.",
    deliverables: [
      "Authenticated CRUD workflow persisted in database",
      "Server-enforced ownership & role authorization",
      "Deployed live URL + architecture diagram in README",
    ],
    rubricCriteria: [
      "End-to-End Integration Reliability",
      "Security & Authorization Boundaries",
      "Database Schema & Query Efficiency",
      "UI Polish & Deployment Readiness",
    ],
  },
  {
    id: "cap-pd-y2",
    trackId: "product-design",
    stageId: "year-2",
    title: "End-to-End Product Redesign & Tokenized Figma System",
    brief:
      "Redesign a high-friction onboarding flow backed by 5 user usability sessions, semantic design tokens, and developer-ready handoff specs.",
    deliverables: [
      "Usability test synthesis & problem framing",
      "Interactive prototype with accessible states",
      "Before/after task completion metrics",
    ],
    rubricCriteria: [
      "User Research Synthesis",
      "Visual Hierarchy & Accessibility",
      "Design Token Scalability",
      "Measurable Business Impact",
    ],
  },
  {
    id: "cap-da-y1",
    trackId: "data-analytics",
    stageId: "year-1",
    title: "SaaS Funnel & 30-Day Cohort Retention SQL Case Study",
    brief:
      "Analyze a multi-table product dataset using SQL CTEs and window functions to pinpoint activation drop-offs and propose prioritized growth experiments.",
    deliverables: [
      "Clean, reproducible SQL queries for funnel & retention",
      "Data quality audit documenting anomalies handled",
      "Executive 1-page memo with prioritized recommendations",
    ],
    rubricCriteria: [
      "SQL Accuracy & Readability",
      "Data Hygiene & Edge Cases",
      "Metric Definitions & Storytelling",
      "Actionable Business Recommendations",
    ],
  },
  {
    id: "cap-cd-y2",
    trackId: "cloud-devops",
    stageId: "year-2",
    title: "Zero-Downtime CI/CD Pipeline & Infrastructure-as-Code Stack",
    brief:
      "Provision a containerized web service with automated build/test/security CI gates, health probes, structured logging, and rollback playbooks.",
    deliverables: [
      "Declarative IaC & multi-stage container setup",
      "CI pipeline enforcing lint, tests, and vulnerability scans",
      "Runbook covering rollback and incident response",
    ],
    rubricCriteria: [
      "Pipeline Automation & Quality Gates",
      "Container & Cloud Security",
      "Observability & Alert Readiness",
      "Runbook Clarity",
    ],
  },
  {
    id: "cap-cs-y2",
    trackId: "cybersecurity",
    stageId: "year-2",
    title: "Full-Stack OWASP Security Audit & Threat Model Report",
    brief:
      "Perform a structured STRIDE threat model and OWASP Top 10 audit on a web application, delivering concrete code patches and verification tests.",
    deliverables: [
      "STRIDE threat model diagram & risk matrix",
      "Vulnerability findings ranked by severity & exploitability",
      "Verified remediation patches with regression tests",
    ],
    rubricCriteria: [
      "Threat Model Completeness",
      "Accurate Severity & Risk Framing",
      "Quality of Remediation Patches",
      "Executive & Developer Clarity",
    ],
  },
  {
    id: "cap-ct-y2",
    trackId: "critical-thinking-leadership",
    stageId: "year-2",
    title: "Executive Strategic Trade-Off & Risk Memo",
    brief:
      "Write a rigorous decision document framing an ambiguous product or infrastructure crisis, comparing 3 strategic options with quantified risk mitigation.",
    deliverables: [
      "Clear root-cause problem definition",
      "Weighted option matrix & bias audit",
      "90-day execution plan with measurable KPIs",
    ],
    rubricCriteria: [
      "Problem Framing & Clarity",
      "Evidence & Bias Resistance",
      "Trade-Off Rigor",
      "Actionable Execution Roadmap",
    ],
  },
];

// ============================================================================
// 4. INTERACTIVE CODING SANDBOX LABS (LIVE JS EXECUTION + AUTOMATED TESTS)
// ============================================================================
export interface SandboxTestCase {
  name: string;
  args: any[];
  expected: any;
}

export interface CodingSandboxLab {
  id: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  trackId: CareerTrackId;
  skills: string[];
  description: string;
  functionName: string;
  starterCode: string;
  solutionCode: string;
  hint: string;
  tests: SandboxTestCase[];
}

export const CODING_SANDBOX_LABS: CodingSandboxLab[] = [
  {
    id: "lab-responsive-grid",
    title: "Responsive Grid Columns Calculator",
    difficulty: "Beginner",
    trackId: "frontend-engineering",
    skills: ["JavaScript", "Responsive Layout", "Conditionals"],
    description:
      "Write a function `getGridColumns(width)` that returns 1 for widths < 640, 2 for 640..1023, 3 for 1024..1439, and 4 for >= 1440.",
    functionName: "getGridColumns",
    starterCode: `function getGridColumns(width) {\n  // Return 1, 2, 3, or 4 based on viewport width\n  return 1;\n}`,
    solutionCode: `function getGridColumns(width) {\n  if (width >= 1440) return 4;\n  if (width >= 1024) return 3;\n  if (width >= 640) return 2;\n  return 1;\n}`,
    hint: "Check breakpoints from largest (>= 1440) down to smallest (< 640).",
    tests: [
      { name: "Mobile viewport (375px)", args: [375], expected: 1 },
      { name: "Tablet viewport (768px)", args: [768], expected: 2 },
      { name: "Laptop viewport (1280px)", args: [1280], expected: 3 },
      { name: "Wide desktop (1600px)", args: [1600], expected: 4 },
    ],
  },
  {
    id: "lab-skill-match",
    title: "Career Skill Gap Calculator",
    difficulty: "Intermediate",
    trackId: "fullstack-engineering",
    skills: ["Arrays", "Sets", "Case-Insensitive Matching"],
    description:
      "Write `calculateMatchPercent(requiredSkills, userSkills)` that returns the rounded percentage (0–100) of required skills present in userSkills (case-insensitive). Return 100 if requiredSkills is empty.",
    functionName: "calculateMatchPercent",
    starterCode: `function calculateMatchPercent(requiredSkills, userSkills) {\n  // Compare requiredSkills against userSkills (case-insensitive)\n  return 0;\n}`,
    solutionCode: `function calculateMatchPercent(requiredSkills, userSkills) {\n  if (!requiredSkills.length) return 100;\n  const owned = new Set(userSkills.map((s) => s.toLowerCase().trim()));\n  const hits = requiredSkills.filter((r) => owned.has(r.toLowerCase().trim())).length;\n  return Math.round((hits / requiredSkills.length) * 100);\n}`,
    hint: "Normalize both arrays to lowercase and store userSkills in a Set for O(1) lookup.",
    tests: [
      {
        name: "Half skills matched",
        args: [["HTML", "CSS", "React", "TypeScript"], ["html", "css"]],
        expected: 50,
      },
      {
        name: "All skills matched (mixed case)",
        args: [["JavaScript", "Git"], ["git", "JAVASCRIPT", "CSS"]],
        expected: 100,
      },
      {
        name: "No skills matched",
        args: [["React", "GraphQL"], ["HTML"]],
        expected: 0,
      },
      {
        name: "Empty requirements",
        args: [[], ["HTML"]],
        expected: 100,
      },
    ],
  },
  {
    id: "lab-rate-limiter",
    title: "API Sliding Window Rate Limiter",
    difficulty: "Intermediate",
    trackId: "backend-engineering",
    skills: ["Backend", "Algorithms", "Security"],
    description:
      "Write `isRequestAllowed(timestamps, nowMs, windowMs, limit)` that counts how many request timestamps fall strictly within `(nowMs - windowMs, nowMs]` and returns true if the count is strictly less than `limit`.",
    functionName: "isRequestAllowed",
    starterCode: `function isRequestAllowed(timestamps, nowMs, windowMs, limit) {\n  // Filter timestamps inside the active window and compare against limit\n  return false;\n}`,
    solutionCode: `function isRequestAllowed(timestamps, nowMs, windowMs, limit) {\n  const windowStart = nowMs - windowMs;\n  const active = timestamps.filter((t) => t > windowStart && t <= nowMs);\n  return active.length < limit;\n}`,
    hint: "Keep timestamps where `t > nowMs - windowMs && t <= nowMs`, then check `active.length < limit`.",
    tests: [
      {
        name: "Under rate limit",
        args: [[1000, 1500], 2000, 5000, 3],
        expected: true,
      },
      {
        name: "At rate limit",
        args: [[1000, 1500, 1900], 2000, 5000, 3],
        expected: false,
      },
      {
        name: "Expired requests ignored",
        args: [[100, 200, 300, 5900], 6000, 1000, 2],
        expected: true,
      },
    ],
  },
  {
    id: "lab-cohort-retention",
    title: "Cohort Retention Percentage Aggregator",
    difficulty: "Intermediate",
    trackId: "data-analytics",
    skills: ["Data Analytics", "Retention", "Array Reduction"],
    description:
      "Write `computeRetentionRate(cohortUserIds, activeUserIds)` that returns the rounded percentage (0–100) of unique cohort users who appear in `activeUserIds`. Return 0 if cohortUserIds is empty.",
    functionName: "computeRetentionRate",
    starterCode: `function computeRetentionRate(cohortUserIds, activeUserIds) {\n  // Compute unique retained users / unique cohort size\n  return 0;\n}`,
    solutionCode: `function computeRetentionRate(cohortUserIds, activeUserIds) {\n  const cohort = new Set(cohortUserIds);\n  if (cohort.size === 0) return 0;\n  const active = new Set(activeUserIds);\n  let retained = 0;\n  cohort.forEach((id) => { if (active.has(id)) retained += 1; });\n  return Math.round((retained / cohort.size) * 100);\n}`,
    hint: "Deduplicate both arrays with `new Set(...)` before counting intersections.",
    tests: [
      {
        name: "75% retained",
        args: [["u1", "u2", "u3", "u4"], ["u1", "u3", "u4", "u9"]],
        expected: 75,
      },
      {
        name: "Handles duplicate IDs safely",
        args: [["u1", "u1", "u2"], ["u1", "u1"]],
        expected: 50,
      },
      {
        name: "Empty cohort",
        args: [[], ["u1"]],
        expected: 0,
      },
    ],
  },
  {
    id: "lab-mentor-payout",
    title: "Mentor 85% Net Earnings Aggregator",
    difficulty: "Advanced",
    trackId: "critical-thinking-leadership",
    skills: ["Array.reduce", "Financial Precision", "Data Transformation"],
    description:
      "Write `computeMentorNetEarnings(sales)` where each item is `{ price, count }`. Compute total gross sales, apply an 85% Mentor revenue share, and return the result rounded to 2 decimal places.",
    functionName: "computeMentorNetEarnings",
    starterCode: `function computeMentorNetEarnings(sales) {\n  // Return net earnings (85% of gross) rounded to 2 decimal places\n  return 0;\n}`,
    solutionCode: `function computeMentorNetEarnings(sales) {\n  const gross = sales.reduce((sum, item) => sum + item.price * item.count, 0);\n  return Math.round(gross * 0.85 * 100) / 100;\n}`,
    hint: "Use Math.round(gross * 0.85 * 100) / 100 to avoid floating point drift.",
    tests: [
      {
        name: "Single paid course",
        args: [[{ price: 40, count: 10 }]],
        expected: 340,
      },
      {
        name: "Multiple courses with decimals",
        args: [[{ price: 29.99, count: 4 }, { price: 15, count: 2 }]],
        expected: 127.47,
      },
      {
        name: "No sales yet",
        args: [[]],
        expected: 0,
      },
    ],
  },
];

// ============================================================================
// 5. PEER STUDY COHORTS & ACCOUNTABILITY GUILDS (BLUEPRINT ONLY — ZERO FAKE DATA)
// Live members, posts, and leaderboard standings are loaded strictly from Firestore!
// ============================================================================
export interface CohortSprint {
  id: string;
  week: string;
  title: string;
  deliverable: string;
}

export interface StudyCohortBlueprint {
  id: string;
  name: string;
  trackId: CareerTrackId;
  cadence: string;
  focus: string;
  sprints: CohortSprint[];
}

export const COHORT_CATALOG: StudyCohortBlueprint[] = [
  {
    id: "cohort-fe-2026",
    name: "Frontend Mastery Guild",
    trackId: "frontend-engineering",
    cadence: "Weekly UI & Architecture Sprints",
    focus: "Intern → Intermediate Frontend Engineers building production UI craft.",
    sprints: [
      {
        id: "sp-fe-1",
        week: "Sprint 1",
        title: "Semantic Accessibility Audit",
        deliverable: "Audit a live page with keyboard navigation & ARIA landmarks.",
      },
      {
        id: "sp-fe-2",
        week: "Sprint 2",
        title: "Async State & Error Boundary Refactor",
        deliverable: "Ship loading skeletons and retry handling on a real data screen.",
      },
      {
        id: "sp-fe-3",
        week: "Sprint 3",
        title: "Peer PR Review Exchange",
        deliverable: "Review a teammate's UI component and document 3 constructive improvements.",
      },
    ],
  },
  {
    id: "cohort-be-2026",
    name: "Backend Systems Guild",
    trackId: "backend-engineering",
    cadence: "Weekly API & Database Sprints",
    focus: "Engineers designing resilient Python APIs, SQL schemas, and auth layers.",
    sprints: [
      {
        id: "sp-be-1",
        week: "Sprint 1",
        title: "API Contract & Validation Hardening",
        deliverable: "Add strict request validation and consistent error payloads to an endpoint.",
      },
      {
        id: "sp-be-2",
        week: "Sprint 2",
        title: "SQL Query Plan Optimization",
        deliverable: "Profile a slow query and document before/after index latency.",
      },
      {
        id: "sp-be-3",
        week: "Sprint 3",
        title: "Idempotent Write Endpoint",
        deliverable: "Implement safe retry handling with automated integration tests.",
      },
    ],
  },
  {
    id: "cohort-fs-2026",
    name: "Full-Stack Builders Guild",
    trackId: "fullstack-engineering",
    cadence: "Bi-Weekly End-to-End Ship Sprints",
    focus: "Developers connecting clean UI, APIs, databases, and cloud deployments.",
    sprints: [
      {
        id: "sp-fs-1",
        week: "Sprint 1",
        title: "Auth & Role-Based Rules Review",
        deliverable: "Verify server-side ownership rules across all write endpoints.",
      },
      {
        id: "sp-fs-2",
        week: "Sprint 2",
        title: "End-to-End Feature Delivery",
        deliverable: "Ship one complete DB → API → UI feature with error states.",
      },
    ],
  },
  {
    id: "cohort-pd-2026",
    name: "Product Design & Systems Circle",
    trackId: "product-design",
    cadence: "Weekly Design Critique & Research Sprints",
    focus: "UI/UX designers building scalable design systems and user-tested flows.",
    sprints: [
      {
        id: "sp-pd-1",
        week: "Sprint 1",
        title: "Usability Synthesis Sprint",
        deliverable: "Summarize 3 user friction points with redesign hypotheses.",
      },
      {
        id: "sp-pd-2",
        week: "Sprint 2",
        title: "Design Token Audit",
        deliverable: "Standardize spacing, typography, and WCAG AA contrast tokens.",
      },
    ],
  },
  {
    id: "cohort-da-2026",
    name: "Data & SQL Analytics Guild",
    trackId: "data-analytics",
    cadence: "Weekly SQL & Metric Storytelling Sprints",
    focus: "Analysts turning SQL cohorts and funnels into executive decisions.",
    sprints: [
      {
        id: "sp-da-1",
        week: "Sprint 1",
        title: "Retention Cohort Query",
        deliverable: "Write a clean CTE-based retention query and explain key drop-offs.",
      },
      {
        id: "sp-da-2",
        week: "Sprint 2",
        title: "Executive Metric Brief",
        deliverable: "Translate raw metrics into 3 prioritized product recommendations.",
      },
    ],
  },
  {
    id: "cohort-cd-2026",
    name: "Cloud & DevOps Reliability Guild",
    trackId: "cloud-devops",
    cadence: "Weekly Automation & SRE Sprints",
    focus: "Engineers automating Docker builds, CI/CD gates, and observability.",
    sprints: [
      {
        id: "sp-cd-1",
        week: "Sprint 1",
        title: "Multi-Stage Container Optimization",
        deliverable: "Reduce container image size and document security improvements.",
      },
      {
        id: "sp-cd-2",
        week: "Sprint 2",
        title: "Blameless Postmortem Drill",
        deliverable: "Draft a structured incident timeline, root cause, and prevention actions.",
      },
    ],
  },
  {
    id: "cohort-cs-2026",
    name: "Cybersecurity Defense Guild",
    trackId: "cybersecurity",
    cadence: "Weekly Threat Modeling & AppSec Sprints",
    focus: "Security practitioners hardening APIs, auth flows, and cloud borders.",
    sprints: [
      {
        id: "sp-cs-1",
        week: "Sprint 1",
        title: "OWASP Top 10 Code Review",
        deliverable: "Audit an API for BOLA, XSS, and secret exposure risks.",
      },
      {
        id: "sp-cs-2",
        week: "Sprint 2",
        title: "STRIDE Threat Model",
        deliverable: "Document threat boundaries and mitigations for a real system.",
      },
    ],
  },
  {
    id: "cohort-ct-2026",
    name: "Strategic Leaders & Mentor Prep",
    trackId: "critical-thinking-leadership",
    cadence: "Weekly Case Reviews & RFC Sprints",
    focus: "Rising leads sharpening decision memos, bias detection, and mentorship.",
    sprints: [
      {
        id: "sp-ct-1",
        week: "Sprint 1",
        title: "One-Page Decision RFC",
        deliverable: "Write a structured trade-off memo with clear success metrics.",
      },
      {
        id: "sp-ct-2",
        week: "Sprint 2",
        title: "Mentorship Lesson Outline",
        deliverable: "Draft a 4-module curriculum blueprint for Knowledge City Mentor Studio.",
      },
    ],
  },
];

// ============================================================================
// 6. EXPANDED SKILL TAXONOMY FOR REAL JOB GAP MATCHING (ALL 8 TECH FIELDS)
// ============================================================================
export const SKILL_TAXONOMY: {
  skill: string;
  keywords: string[];
  courseId?: string;
}[] = [
  { skill: "Semantic HTML5", keywords: ["html", "html5", "semantic"], courseId: "html-css" },
  { skill: "Responsive CSS / Grid / Flexbox", keywords: ["css", "flexbox", "grid", "responsive", "tailwind"], courseId: "html-css" },
  { skill: "Web Accessibility (WCAG / A11y)", keywords: ["accessibility", "a11y", "wcag", "aria"], courseId: "html-css" },
  { skill: "JavaScript (ES6+)", keywords: ["javascript", "es6", "js", "ecmascript"], courseId: "javascript" },
  { skill: "DOM & Async APIs", keywords: ["dom", "rest", "api", "async", "fetch", "promise"], courseId: "javascript" },
  { skill: "React / Component Architecture", keywords: ["react", "component", "hooks", "redux", "next.js", "vue", "angular"], courseId: "javascript" },
  { skill: "TypeScript", keywords: ["typescript", "ts", "static typing"], courseId: "javascript" },
  { skill: "Python & Backend APIs", keywords: ["python", "django", "fastapi", "flask", "backend", "express", "node.js", "rest api"], courseId: "python-backend" },
  { skill: "Relational Databases & SQL", keywords: ["sql", "postgres", "postgresql", "mysql", "database", "schema", "joins", "cohort"], courseId: "data-analytics-sql" },
  { skill: "Data Analytics & Product Metrics", keywords: ["analytics", "kpi", "dashboard", "funnel", "retention", "bi", "tableau", "looker"], courseId: "data-analytics-sql" },
  { skill: "UI/UX Design & Prototyping", keywords: ["ui/ux", "ux", "figma", "wireframe", "prototype", "usability", "user research"], courseId: "ui-ux-design" },
  { skill: "Design Systems & Tokens", keywords: ["design system", "tokens", "storybook", "component library"], courseId: "ui-ux-design" },
  { skill: "Linux, Docker & Containers", keywords: ["docker", "container", "linux", "kubernetes", "k8s", "helm"], courseId: "cloud-devops" },
  { skill: "Cloud Architecture & CI/CD", keywords: ["aws", "gcp", "azure", "cloud", "ci/cd", "github actions", "terraform", "devops", "observability"], courseId: "cloud-devops" },
  { skill: "Cybersecurity & OWASP Defense", keywords: ["security", "owasp", "xss", "csrf", "threat model", "appsec", "encryption", "tls", "auth"], courseId: "cybersecurity" },
  { skill: "Automated Testing", keywords: ["jest", "cypress", "playwright", "pytest", "unit test", "testing", "tdd"], courseId: "javascript" },
  { skill: "Performance & Core Web Vitals", keywords: ["performance", "core web vitals", "lighthouse", "lcp", "cls", "optimization", "caching"], courseId: "html-css" },
  { skill: "Critical Thinking & Technical RFCs", keywords: ["rfc", "trade-off", "decision", "architecture", "critical thinking", "problem solving", "strategy"], courseId: "critical-thinking" },
  { skill: "Code Reviews & Mentorship", keywords: ["code review", "mentor", "mentorship", "leadership", "collaboration"], courseId: "critical-thinking" },
];
