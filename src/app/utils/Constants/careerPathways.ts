import {
  CareerLevel,
  CareerProfile,
  CareerStageId,
  CareerTrackId,
  Course,
  WorkExperienceEntry,
} from "../TypesAndInterface/TypesAndInterface";

export type MilestoneKind =
  | "course"
  | "test"
  | "challenge"
  | "work-log"
  | "positioning"
  | "kyc";

export interface PathwayMilestone {
  id: string;
  title: string;
  description: string;
  kind: MilestoneKind;
  linkedCourseId?: string;
  linkedTestId?: string;
  linkedChallengeCount?: number;
  requiredWorkEntries?: number;
  estimatedEffort: string;
  outcomeBadge: string;
}

export interface CareerStageBlueprint {
  stageId: CareerStageId;
  yearNumber: 1 | 2 | 3;
  districtName: string;
  title: string;
  transitionLabel: string;
  focusSummary: string;
  accentColor: string;
  softBg: string;
  targetSkills: string[];
  recommendedCourseIds: string[];
  milestones: PathwayMilestone[];
}

export interface CareerTrackBlueprint {
  id: CareerTrackId;
  name: string;
  shortName: string;
  category: "Engineering" | "Design & Data" | "Cloud & Security" | "Leadership";
  tagline: string;
  icon: string;
  accentColor: string;
  defaultCurrentRole: string;
  defaultCurrentLevel: CareerLevel;
  defaultTargetRole: string;
  defaultTargetLevel: CareerLevel;
  coreCourseIds: string[];
  supportingCourseIds: string[];
  stages: CareerStageBlueprint[];
}

export const CAREER_LEVELS: CareerLevel[] = [
  "Intern",
  "Junior",
  "Intermediate",
  "Senior",
  "Lead / Mentor",
];

export const STAGE_LABELS: Record<CareerStageId, string> = {
  "year-1": "Year 1 · Foundation",
  "year-2": "Year 2 · Ownership",
  "year-3": "Year 3 · Architecture & Mastery",
};

export const CAREER_TRACKS: CareerTrackBlueprint[] = [
  {
    id: "frontend-engineering",
    name: "Frontend Engineering",
    shortName: "Frontend",
    category: "Engineering",
    tagline:
      "Progress from Intern to Intermediate Frontend Engineer & Mentor in 3 structured years.",
    icon: "code-slash-outline",
    accentColor: "#2563EB",
    defaultCurrentRole: "Intern Frontend Engineer",
    defaultCurrentLevel: "Intern",
    defaultTargetRole: "Intermediate Frontend Engineer",
    defaultTargetLevel: "Intermediate",
    coreCourseIds: ["html-css", "javascript", "ui-ux-design", "critical-thinking"],
    supportingCourseIds: ["ai-prompting", "graphic-design", "cloud-devops", "cybersecurity"],
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Foundations Plaza",
        title: "Core Web Craft & Clean UI Execution",
        transitionLabel: "Intern → Junior Frontend Engineer",
        focusSummary:
          "Master semantic HTML5, responsive CSS layout systems, core JavaScript fundamentals, and structured engineering execution.",
        accentColor: "#2563EB",
        softBg: "#EFF6FF",
        targetSkills: [
          "Semantic HTML5",
          "Flexbox & CSS Grid",
          "JavaScript ES6+",
          "DOM Manipulation",
          "Accessibility (A11y)",
          "Git & Code Reviews",
        ],
        recommendedCourseIds: ["html-css", "javascript"],
        milestones: [
          {
            id: "fe-y1-course-html",
            title: "Complete HTML & CSS Foundations Course",
            description:
              "Finish all 4 modules covering web lifecycle, semantic HTML, Box Model, Flexbox, Grid, and responsive media queries.",
            kind: "course",
            linkedCourseId: "html-css",
            estimatedEffort: "18–24 hrs",
            outcomeBadge: "Responsive UI Builder",
          },
          {
            id: "fe-y1-course-js",
            title: "Complete JavaScript Fundamentals Course",
            description:
              "Finish all 4 modules covering control flow, functions, collections, events, DOM APIs, and modern ES6 syntax.",
            kind: "course",
            linkedCourseId: "javascript",
            estimatedEffort: "20–26 hrs",
            outcomeBadge: "Core JS Practitioner",
          },
          {
            id: "fe-y1-test-html",
            title: "Pass HTML & CSS Reflections Test (≥ 70%)",
            description:
              "Prove your mastery of layout, semantics, and accessibility under timed exam conditions.",
            kind: "test",
            linkedTestId: "html-css",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified HTML/CSS",
          },
          {
            id: "fe-y1-work-log",
            title: "Document Your First Role & Impact in Profile",
            description:
              "Add your internship, freelance, or junior role to your Work Experience timeline with measurable outcomes.",
            kind: "work-log",
            requiredWorkEntries: 1,
            estimatedEffort: "15 mins",
            outcomeBadge: "Career Baseline Logged",
          },
          {
            id: "fe-y1-positioning",
            title: "Ship 2 Responsive Portfolio Interfaces",
            description:
              "Publish two accessible, mobile-first web apps with clean READMEs and live links showing before/after metrics.",
            kind: "positioning",
            estimatedEffort: "2–3 weeks",
            outcomeBadge: "Portfolio Visible",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Craftsmanship Quarter",
        title: "Component Architecture, UX Systems & Feature Ownership",
        transitionLabel: "Junior → Strong Junior / Mid-Level Ready",
        focusSummary:
          "Own end-to-end UI features, apply UI/UX design systems, validate JavaScript logic, and collaborate effectively across product teams.",
        accentColor: "#7C3AED",
        softBg: "#F5F3FF",
        targetSkills: [
          "Component Architecture",
          "Design Systems",
          "Async APIs & State",
          "Automated Testing",
          "Performance Audits",
          "Cross-Team Delivery",
        ],
        recommendedCourseIds: ["javascript", "ui-ux-design"],
        milestones: [
          {
            id: "fe-y2-course-ux",
            title: "Complete UI/UX Product Design Systems Course",
            description:
              "Build strong design-system fluency, component hierarchy, and usability validation to elevate your frontend execution.",
            kind: "course",
            linkedCourseId: "ui-ux-design",
            estimatedEffort: "16–20 hrs",
            outcomeBadge: "Design-Minded Engineer",
          },
          {
            id: "fe-y2-test-js",
            title: "Pass JavaScript Reflections Assessment (≥ 70%)",
            description:
              "Validate intermediate JavaScript fluency in async workflows, closures, and interactive DOM patterns.",
            kind: "test",
            linkedTestId: "javascript",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified JavaScript",
          },
          {
            id: "fe-y2-challenges",
            title: "Solve 2 Real-World City Challenges",
            description:
              "Apply systems thinking and JavaScript logic to complex multi-constraint simulations.",
            kind: "challenge",
            linkedChallengeCount: 2,
            estimatedEffort: "1–2 hrs",
            outcomeBadge: "Problem Solver",
          },
          {
            id: "fe-y2-positioning-pr",
            title: "Own a Production Feature & Lead Code Reviews",
            description:
              "Write a short technical spec, deliver a feature end-to-end with tests, and actively review teammates' PRs.",
            kind: "positioning",
            estimatedEffort: "Ongoing · Q2–Q4",
            outcomeBadge: "Feature Owner",
          },
          {
            id: "fe-y2-work-log",
            title: "Log Mid-Journey Promotion / Project Impact",
            description:
              "Update your Work Experience timeline with at least 2 documented roles or major shipped milestones.",
            kind: "work-log",
            requiredWorkEntries: 2,
            estimatedEffort: "15 mins",
            outcomeBadge: "Impact Documented",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Architecture Spire",
        title: "Strategic Positioning, Systems Thinking & Mentor Readiness",
        transitionLabel: "Intermediate Frontend Engineer → Verified Mentor",
        focusSummary:
          "Position yourself as a trusted Intermediate Engineer who shapes frontend architecture, makes high-leverage decisions, and mentors juniors.",
        accentColor: "#059669",
        softBg: "#ECFDF5",
        targetSkills: [
          "Frontend Architecture",
          "Core Web Vitals",
          "Technical RFC Writing",
          "Structured Decision-Making",
          "Mentorship & Teaching",
          "Career Positioning",
        ],
        recommendedCourseIds: ["critical-thinking", "cloud-devops"],
        milestones: [
          {
            id: "fe-y3-course-ct",
            title: "Complete Critical Thinking for Engineering Leaders",
            description:
              "Sharpen trade-off analysis, bias detection, and structured problem framing used by Intermediate & Senior engineers.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Strategic Thinker",
          },
          {
            id: "fe-y3-test-ct",
            title: "Pass Critical Thinking Reflections Exam (≥ 70%)",
            description:
              "Complete the third verified assessment pillar required for Knowledge City Mentor qualification.",
            kind: "test",
            linkedTestId: "critical-thinking",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified Strategist",
          },
          {
            id: "fe-y3-challenges",
            title: "Complete 3+ Portfolio Challenges",
            description:
              "Demonstrate consistent multi-domain reasoning across real-world engineering and policy scenarios.",
            kind: "challenge",
            linkedChallengeCount: 3,
            estimatedEffort: "2 hrs",
            outcomeBadge: "Master Problem Solver",
          },
          {
            id: "fe-y3-positioning-rfc",
            title: "Publish a Frontend Architecture Case Study / RFC",
            description:
              "Author a public write-up detailing a performance optimization, design system rollout, or architecture trade-off.",
            kind: "positioning",
            estimatedEffort: "1–2 weeks",
            outcomeBadge: "Visible Authority",
          },
          {
            id: "fe-y3-kyc",
            title: "Complete KYC & Unlock Verified Mentor Track",
            description:
              "Verify your identity and credentials to teach, mentor incoming interns, and monetize courses on Knowledge City.",
            kind: "kyc",
            estimatedEffort: "5 mins",
            outcomeBadge: "Mentor Ready",
          },
        ],
      },
    ],
  },

  {
    id: "backend-engineering",
    name: "Backend Engineering",
    shortName: "Backend",
    category: "Engineering",
    tagline:
      "Build scalable APIs, relational databases, and resilient cloud services from Intern to Intermediate Backend Engineer.",
    icon: "server-outline",
    accentColor: "#0EA5E9",
    defaultCurrentRole: "Intern Backend Engineer",
    defaultCurrentLevel: "Intern",
    defaultTargetRole: "Intermediate Backend Engineer",
    defaultTargetLevel: "Intermediate",
    coreCourseIds: ["python-backend", "data-analytics-sql", "cloud-devops", "cybersecurity"],
    supportingCourseIds: ["ai-prompting", "applied-physics", "critical-thinking", "javascript"],
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Service Core",
        title: "Python APIs, Data Modeling & SQL Mastery",
        transitionLabel: "Intern → Junior Backend Engineer",
        focusSummary:
          "Master clean Python backend architecture, REST API design, relational schema modeling, and SQL query reliability.",
        accentColor: "#0EA5E9",
        softBg: "#F0F9FF",
        targetSkills: [
          "Python 3",
          "REST API Design",
          "Relational Modeling",
          "SQL Queries",
          "Authentication Basics",
          "Error Handling",
        ],
        recommendedCourseIds: ["python-backend", "data-analytics-sql"],
        milestones: [
          {
            id: "be-y1-course-py",
            title: "Complete Python & Backend Engineering Course",
            description:
              "Build modular Python services, validated REST endpoints, database schemas, and structured API error handling.",
            kind: "course",
            linkedCourseId: "python-backend",
            estimatedEffort: "22–28 hrs",
            outcomeBadge: "API Builder",
          },
          {
            id: "be-y1-course-sql",
            title: "Complete Data Analytics & SQL Course",
            description:
              "Master relational joins, aggregations, indexing fundamentals, and trustworthy analytical queries.",
            kind: "course",
            linkedCourseId: "data-analytics-sql",
            estimatedEffort: "18–22 hrs",
            outcomeBadge: "SQL Practitioner",
          },
          {
            id: "be-y1-work-log",
            title: "Log Your First Backend Role or API Project",
            description:
              "Record your backend internship, project, or freelance delivery with concrete latency or uptime improvements.",
            kind: "work-log",
            requiredWorkEntries: 1,
            estimatedEffort: "15 mins",
            outcomeBadge: "Backend Baseline",
          },
          {
            id: "be-y1-positioning",
            title: "Ship a Documented Production API with Tests",
            description:
              "Deploy a REST API with OpenAPI docs, authentication, pagination, and automated integration tests.",
            kind: "positioning",
            estimatedEffort: "2 weeks",
            outcomeBadge: "API Portfolio Live",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Infrastructure Quarter",
        title: "Containers, Cloud Deployment & API Security",
        transitionLabel: "Junior → Mid-Level Backend Engineer",
        focusSummary:
          "Package services in Docker, automate CI/CD pipelines, defend against OWASP threats, and monitor production health.",
        accentColor: "#2563EB",
        softBg: "#EFF6FF",
        targetSkills: [
          "Docker Containers",
          "CI/CD Pipelines",
          "OWASP Top 10 Defense",
          "Caching & Queues",
          "Observability & Logs",
          "Database Indexing",
        ],
        recommendedCourseIds: ["cloud-devops", "cybersecurity"],
        milestones: [
          {
            id: "be-y2-course-cloud",
            title: "Complete Cloud & DevOps Engineering Course",
            description:
              "Master Linux server workflows, multi-stage Docker builds, CI/CD gates, and production observability.",
            kind: "course",
            linkedCourseId: "cloud-devops",
            estimatedEffort: "22–28 hrs",
            outcomeBadge: "Cloud Operator",
          },
          {
            id: "be-y2-course-sec",
            title: "Complete Cybersecurity Fundamentals Course",
            description:
              "Harden APIs against injection, broken access control, credential leaks, and insecure dependencies.",
            kind: "course",
            linkedCourseId: "cybersecurity",
            estimatedEffort: "20–24 hrs",
            outcomeBadge: "Security-Minded Dev",
          },
          {
            id: "be-y2-challenges",
            title: "Solve 2 Real-World Engineering Challenges",
            description:
              "Practice resource trade-offs and systems logic under production constraints.",
            kind: "challenge",
            linkedChallengeCount: 2,
            estimatedEffort: "1–2 hrs",
            outcomeBadge: "Systems Thinker",
          },
          {
            id: "be-y2-work-log",
            title: "Document Production Service Ownership",
            description:
              "Add at least 2 roles or major backend service launches to your Work Experience timeline.",
            kind: "work-log",
            requiredWorkEntries: 2,
            estimatedEffort: "15 mins",
            outcomeBadge: "Service Owner",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Distributed Systems Spire",
        title: "System Design, Reliability & Technical Mentorship",
        transitionLabel: "Intermediate Backend Engineer → Verified Mentor",
        focusSummary:
          "Design scalable architectures, lead postmortems and RFCs, and mentor junior backend engineers.",
        accentColor: "#059669",
        softBg: "#ECFDF5",
        targetSkills: [
          "System Design",
          "Distributed Reliability",
          "Technical RFCs",
          "Structured Decision-Making",
          "Performance Profiling",
          "Mentorship",
        ],
        recommendedCourseIds: ["critical-thinking", "cloud-devops"],
        milestones: [
          {
            id: "be-y3-course-ct",
            title: "Complete Critical Thinking & Trade-Off Analysis",
            description:
              "Master structured architectural decision records and cross-team engineering leadership.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Architecture Thinker",
          },
          {
            id: "be-y3-test-ct",
            title: "Pass Critical Thinking Reflections Exam (≥ 70%)",
            description:
              "Earn verified mastery on structured engineering decision frameworks.",
            kind: "test",
            linkedTestId: "critical-thinking",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified Strategist",
          },
          {
            id: "be-y3-positioning",
            title: "Publish a System Design & Reliability Case Study",
            description:
              "Write a public architecture breakdown showing throughput, schema choices, caching, and failure recovery.",
            kind: "positioning",
            estimatedEffort: "1–2 weeks",
            outcomeBadge: "Backend Authority",
          },
          {
            id: "be-y3-kyc",
            title: "Verify KYC & Launch Backend Mentor Profile",
            description:
              "Complete Mentor criteria to publish backend courses and host 1-on-1 architecture reviews.",
            kind: "kyc",
            estimatedEffort: "5 mins",
            outcomeBadge: "Mentor Ready",
          },
        ],
      },
    ],
  },

  {
    id: "fullstack-engineering",
    name: "Full-Stack Engineering",
    shortName: "Full-Stack",
    category: "Engineering",
    tagline:
      "Own frontend interfaces, backend APIs, databases, and cloud deployments across a 3-year trajectory.",
    icon: "layers-outline",
    accentColor: "#4F46E5",
    defaultCurrentRole: "Junior Web Developer",
    defaultCurrentLevel: "Junior",
    defaultTargetRole: "Intermediate Full-Stack Engineer",
    defaultTargetLevel: "Intermediate",
    coreCourseIds: ["html-css", "javascript", "python-backend", "cloud-devops"],
    supportingCourseIds: ["ai-prompting", "product-management", "data-analytics-sql", "cybersecurity", "critical-thinking"],
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Web Core District",
        title: "UI Engineering & Core Language Mastery",
        transitionLabel: "Intern / Junior → Full-Stack Foundation",
        focusSummary:
          "Establish rock-solid browser fundamentals, semantic UI layouts, and JavaScript fluency across client and server.",
        accentColor: "#4F46E5",
        softBg: "#EEF2FF",
        targetSkills: [
          "Semantic HTML5",
          "Responsive CSS",
          "JavaScript ES6+",
          "REST Consumption",
          "Git Workflows",
        ],
        recommendedCourseIds: ["html-css", "javascript"],
        milestones: [
          {
            id: "fs-y1-course-html",
            title: "Complete HTML & CSS Course",
            description:
              "Build responsive, accessible web foundations across desktop and mobile viewports.",
            kind: "course",
            linkedCourseId: "html-css",
            estimatedEffort: "18–24 hrs",
            outcomeBadge: "UI Ready",
          },
          {
            id: "fs-y1-course-js",
            title: "Complete JavaScript Course",
            description:
              "Master data structures, control flow, modular functions, and DOM interactivity.",
            kind: "course",
            linkedCourseId: "javascript",
            estimatedEffort: "20–26 hrs",
            outcomeBadge: "JS Proficient",
          },
          {
            id: "fs-y1-test-js",
            title: "Pass JavaScript Reflections Test (≥ 70%)",
            description: "Certify your JavaScript reasoning under timed assessment.",
            kind: "test",
            linkedTestId: "javascript",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified JS",
          },
          {
            id: "fs-y1-work",
            title: "Log Initial Development Experience",
            description:
              "Record your current role or shipped web projects in Work Experience.",
            kind: "work-log",
            requiredWorkEntries: 1,
            estimatedEffort: "15 mins",
            outcomeBadge: "Career Profile Active",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Systems & API Bridge",
        title: "Backend APIs, SQL Data & Full-Stack Delivery",
        transitionLabel: "Junior → Mid-Level Full-Stack Builder",
        focusSummary:
          "Connect frontend interfaces to Python backend services, design relational schemas, and ship complete end-to-end features.",
        accentColor: "#0284C7",
        softBg: "#E0F2FE",
        targetSkills: [
          "Python 3 & APIs",
          "SQL & Data Modeling",
          "Auth & Security",
          "End-to-End Testing",
          "CI/CD Deployment",
        ],
        recommendedCourseIds: ["python-backend", "data-analytics-sql"],
        milestones: [
          {
            id: "fs-y2-course-py",
            title: "Complete Python & Backend Course",
            description:
              "Design RESTful services, auth middleware, and structured backend data models.",
            kind: "course",
            linkedCourseId: "python-backend",
            estimatedEffort: "22–28 hrs",
            outcomeBadge: "Full-Stack APIs",
          },
          {
            id: "fs-y2-challenges",
            title: "Solve 2 Full-Stack Systems Challenges",
            description:
              "Complete multi-constraint engineering simulations with measurable outcomes.",
            kind: "challenge",
            linkedChallengeCount: 2,
            estimatedEffort: "1–2 hrs",
            outcomeBadge: "Systems Builder",
          },
          {
            id: "fs-y2-positioning-app",
            title: "Launch a Deployed Full-Stack Product",
            description:
              "Ship a live app with authentication, persistent database, and automated tests.",
            kind: "positioning",
            estimatedEffort: "3–4 weeks",
            outcomeBadge: "End-to-End Shipper",
          },
          {
            id: "fs-y2-work",
            title: "Update Work Experience with Full-Stack Wins",
            description:
              "Document at least 2 roles or major product launches with metrics.",
            kind: "work-log",
            requiredWorkEntries: 2,
            estimatedEffort: "15 mins",
            outcomeBadge: "Proven Delivery",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Cloud Scale Summit",
        title: "Cloud Architecture, Security & Mentor Leadership",
        transitionLabel: "Intermediate Full-Stack → Senior / Mentor",
        focusSummary:
          "Containerize workloads, automate cloud releases, apply critical thinking to architectural trade-offs, and mentor peers.",
        accentColor: "#059669",
        softBg: "#ECFDF5",
        targetSkills: [
          "Docker & Cloud",
          "Observability",
          "Security Hardening",
          "System Architecture",
          "Mentorship",
        ],
        recommendedCourseIds: ["cloud-devops", "critical-thinking"],
        milestones: [
          {
            id: "fs-y3-course-cloud",
            title: "Complete Cloud & DevOps Engineering Course",
            description:
              "Deploy zero-downtime cloud stacks with Docker, CI/CD, and observability.",
            kind: "course",
            linkedCourseId: "cloud-devops",
            estimatedEffort: "22–28 hrs",
            outcomeBadge: "Cloud Architect",
          },
          {
            id: "fs-y3-course-ct",
            title: "Complete Critical Thinking Course",
            description:
              "Apply evidence-driven architecture evaluation and cross-functional leadership.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Systems Strategist",
          },
          {
            id: "fs-y3-kyc",
            title: "Verify KYC & Unlock Mentor Studio",
            description:
              "Complete Mentor criteria to publish technical courses and guide rising engineers.",
            kind: "kyc",
            estimatedEffort: "5 mins",
            outcomeBadge: "Mentor Ready",
          },
        ],
      },
    ],
  },

  {
    id: "product-design",
    name: "UI/UX & Product Design",
    shortName: "UI/UX Design",
    category: "Design & Data",
    tagline:
      "Grow from Junior UI Designer to Strategic Product Designer & Design Systems Mentor.",
    icon: "color-palette-outline",
    accentColor: "#DB2777",
    defaultCurrentRole: "Intern UI/UX Designer",
    defaultCurrentLevel: "Intern",
    defaultTargetRole: "Intermediate Product Designer",
    defaultTargetLevel: "Intermediate",
    coreCourseIds: ["ui-ux-design", "html-css", "critical-thinking"],
    supportingCourseIds: ["graphic-design", "content-creation", "ai-prompting", "data-analytics-sql", "javascript"],
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Visual Craft Studio",
        title: "UX Research, Wireframing & Web Layout Fluency",
        transitionLabel: "Intern → Junior Product Designer",
        focusSummary:
          "Master user research, typography, visual hierarchy, Figma component craft, and responsive HTML/CSS constraints.",
        accentColor: "#DB2777",
        softBg: "#FDF2F8",
        targetSkills: [
          "User Research",
          "Information Architecture",
          "Visual Hierarchy",
          "Design Tokens",
          "Responsive CSS",
          "Accessibility Contrast",
        ],
        recommendedCourseIds: ["ui-ux-design", "html-css"],
        milestones: [
          {
            id: "pd-y1-course-ux",
            title: "Complete UI/UX Product Design Course",
            description:
              "Master discovery interviews, user flows, prototyping, design systems, and usability testing.",
            kind: "course",
            linkedCourseId: "ui-ux-design",
            estimatedEffort: "16–20 hrs",
            outcomeBadge: "UX Foundations",
          },
          {
            id: "pd-y1-course-html",
            title: "Complete HTML & CSS for Designers",
            description:
              "Speak the same layout language as frontend engineers using Flexbox, Grid, and accessible markup.",
            kind: "course",
            linkedCourseId: "html-css",
            estimatedEffort: "18–24 hrs",
            outcomeBadge: "Code-Literate Designer",
          },
          {
            id: "pd-y1-work",
            title: "Log Your Design Role or Case Study Experience",
            description:
              "Document your design projects and shipped product screens in your Profile.",
            kind: "work-log",
            requiredWorkEntries: 1,
            estimatedEffort: "15 mins",
            outcomeBadge: "Design Timeline Active",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Design Systems Atelier",
        title: "Scalable Design Systems, Metrics & Interactive Prototyping",
        transitionLabel: "Junior → Mid-Level Product Designer",
        focusSummary:
          "Build reusable component libraries, analyze product funnel data, and collaborate seamlessly with engineers.",
        accentColor: "#9333EA",
        softBg: "#FAF5FF",
        targetSkills: [
          "Design Systems",
          "Usability Testing",
          "Product Analytics",
          "Interactive Prototypes",
          "Design Handoff",
        ],
        recommendedCourseIds: ["data-analytics-sql", "javascript"],
        milestones: [
          {
            id: "pd-y2-course-data",
            title: "Complete Data Analytics & SQL for Product Insights",
            description:
              "Measure activation funnels, retention cohorts, and UX impact using real product data.",
            kind: "course",
            linkedCourseId: "data-analytics-sql",
            estimatedEffort: "18–22 hrs",
            outcomeBadge: "Data-Informed Designer",
          },
          {
            id: "pd-y2-positioning-ds",
            title: "Publish a Multi-Screen Design System Case Study",
            description:
              "Showcase tokens, accessible states, and measurable UX improvements in your portfolio.",
            kind: "positioning",
            estimatedEffort: "2–3 weeks",
            outcomeBadge: "Systems Designer",
          },
          {
            id: "pd-y2-challenges",
            title: "Solve 2 Product Strategy Challenges",
            description:
              "Practice balancing user needs, budget, and sustainability trade-offs.",
            kind: "challenge",
            linkedChallengeCount: 2,
            estimatedEffort: "1 hr",
            outcomeBadge: "Product Thinker",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Product Leadership Terrace",
        title: "Product Strategy, Critique Leadership & Design Mentorship",
        transitionLabel: "Intermediate Product Designer → Design Mentor",
        focusSummary:
          "Lead cross-functional product framing, defend design decisions with evidence, and mentor junior designers.",
        accentColor: "#059669",
        softBg: "#ECFDF5",
        targetSkills: [
          "Product Strategy",
          "Executive Storytelling",
          "Design Critique",
          "Critical Thinking",
          "Design Mentorship",
        ],
        recommendedCourseIds: ["critical-thinking"],
        milestones: [
          {
            id: "pd-y3-course-ct",
            title: "Complete Critical Thinking & Decision Frameworks",
            description:
              "Frame ambiguous product problems clearly and align stakeholders around evidence.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Strategic Designer",
          },
          {
            id: "pd-y3-test-ct",
            title: "Pass Critical Thinking Reflections Exam (≥ 70%)",
            description: "Validate structured product decision-making.",
            kind: "test",
            linkedTestId: "critical-thinking",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified Strategist",
          },
          {
            id: "pd-y3-kyc",
            title: "Complete KYC & Mentor Application",
            description:
              "Verify your identity and publish UI/UX courses on Knowledge City.",
            kind: "kyc",
            estimatedEffort: "5 mins",
            outcomeBadge: "Mentor Ready",
          },
        ],
      },
    ],
  },

  {
    id: "data-analytics",
    name: "Data Analytics & BI",
    shortName: "Data & SQL",
    category: "Design & Data",
    tagline:
      "Turn raw datasets into executive product & business insights with SQL, Python, and structured reasoning.",
    icon: "bar-chart-outline",
    accentColor: "#0D9488",
    defaultCurrentRole: "Intern Data Analyst",
    defaultCurrentLevel: "Intern",
    defaultTargetRole: "Intermediate Data Analyst",
    defaultTargetLevel: "Intermediate",
    coreCourseIds: ["data-analytics-sql", "python-backend", "critical-thinking"],
    supportingCourseIds: ["ai-prompting", "digital-marketing", "applied-physics", "cloud-devops", "cybersecurity"],
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Query Commons",
        title: "SQL Mastery, Data Cleaning & Core KPIs",
        transitionLabel: "Intern → Junior Data Analyst",
        focusSummary:
          "Master multi-table SQL joins, window functions, cohort retention queries, and clean KPI definitions.",
        accentColor: "#0D9488",
        softBg: "#F0FDFA",
        targetSkills: [
          "SQL Queries",
          "Joins & Aggregations",
          "Data Cleaning",
          "Cohort Retention",
          "KPI Dashboards",
        ],
        recommendedCourseIds: ["data-analytics-sql"],
        milestones: [
          {
            id: "da-y1-course-sql",
            title: "Complete Data Analytics & SQL Course",
            description:
              "Master relational queries, funnel diagnostics, cohort analysis, and metric storytelling.",
            kind: "course",
            linkedCourseId: "data-analytics-sql",
            estimatedEffort: "18–22 hrs",
            outcomeBadge: "SQL Analyst",
          },
          {
            id: "da-y1-work",
            title: "Log Your First Analytics Role or Project",
            description:
              "Add your analytics experience and measurable business impact to your Profile.",
            kind: "work-log",
            requiredWorkEntries: 1,
            estimatedEffort: "15 mins",
            outcomeBadge: "Analyst Baseline",
          },
          {
            id: "da-y1-positioning",
            title: "Publish a SQL Retention & Funnel Analysis",
            description:
              "Share a clear analytical memo translating SQL findings into concrete product recommendations.",
            kind: "positioning",
            estimatedEffort: "2 weeks",
            outcomeBadge: "Insight Storyteller",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Pipeline Foundry",
        title: "Python Automation, Experimentation & Data Pipelines",
        transitionLabel: "Junior → Mid-Level Analytics Engineer",
        focusSummary:
          "Automate data extraction and validation with Python, design A/B experiments, and partner with product leadership.",
        accentColor: "#0284C7",
        softBg: "#E0F2FE",
        targetSkills: [
          "Python Scripting",
          "Data Pipelines",
          "A/B Experimentation",
          "Data Quality Checks",
          "Stakeholder Reporting",
        ],
        recommendedCourseIds: ["python-backend", "cloud-devops"],
        milestones: [
          {
            id: "da-y2-course-py",
            title: "Complete Python & Backend Foundations",
            description:
              "Automate API ingestion, data transformations, and repeatable Python analytics scripts.",
            kind: "course",
            linkedCourseId: "python-backend",
            estimatedEffort: "22–28 hrs",
            outcomeBadge: "Python Automation",
          },
          {
            id: "da-y2-challenges",
            title: "Solve 2 Data & Resource Trade-Off Challenges",
            description:
              "Quantify policy and system outcomes under competing constraints.",
            kind: "challenge",
            linkedChallengeCount: 2,
            estimatedEffort: "1–2 hrs",
            outcomeBadge: "Quantitative Thinker",
          },
          {
            id: "da-y2-work",
            title: "Document Cross-Team Analytics Impact",
            description:
              "Record at least 2 analytics roles or high-impact executive dashboards shipped.",
            kind: "work-log",
            requiredWorkEntries: 2,
            estimatedEffort: "15 mins",
            outcomeBadge: "Business Partner",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Decision Observatory",
        title: "Decision Science, Governance & Analytics Mentorship",
        transitionLabel: "Intermediate Data Analyst → Lead / Mentor",
        focusSummary:
          "Eliminate analytical bias, build company-wide metric governance, and mentor junior analysts.",
        accentColor: "#059669",
        softBg: "#ECFDF5",
        targetSkills: [
          "Causal Reasoning",
          "Metric Governance",
          "Executive Communication",
          "Critical Thinking",
          "Analytics Mentorship",
        ],
        recommendedCourseIds: ["critical-thinking"],
        milestones: [
          {
            id: "da-y3-course-ct",
            title: "Complete Critical Thinking & Bias Detection Course",
            description:
              "Separate correlation from causation and spot statistical fallacies before they skew strategy.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Decision Scientist",
          },
          {
            id: "da-y3-test-ct",
            title: "Pass Critical Thinking Reflections Exam (≥ 70%)",
            description: "Certify rigorous analytical decision-making.",
            kind: "test",
            linkedTestId: "critical-thinking",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified Strategist",
          },
          {
            id: "da-y3-kyc",
            title: "Complete KYC & Mentor Profile",
            description:
              "Unlock Mentor Studio to publish SQL & Analytics courses on Knowledge City.",
            kind: "kyc",
            estimatedEffort: "5 mins",
            outcomeBadge: "Mentor Ready",
          },
        ],
      },
    ],
  },

  {
    id: "cloud-devops",
    name: "Cloud & DevOps Engineering",
    shortName: "Cloud & DevOps",
    category: "Cloud & Security",
    tagline:
      "Master Linux, Docker, CI/CD, Infrastructure as Code, and cloud observability across a 3-year roadmap.",
    icon: "cloud-outline",
    accentColor: "#0284C7",
    defaultCurrentRole: "Intern Cloud / DevOps Engineer",
    defaultCurrentLevel: "Intern",
    defaultTargetRole: "Intermediate Cloud & DevOps Engineer",
    defaultTargetLevel: "Intermediate",
    coreCourseIds: ["cloud-devops", "python-backend", "cybersecurity"],
    supportingCourseIds: ["ai-prompting", "applied-physics", "data-analytics-sql", "critical-thinking"],
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Container Yard",
        title: "Linux Foundations, Docker & CI/CD Automation",
        transitionLabel: "Intern → Junior DevOps Engineer",
        focusSummary:
          "Build fluency in Linux administration, Git branching discipline, multi-stage Docker images, and automated CI quality gates.",
        accentColor: "#0284C7",
        softBg: "#E0F2FE",
        targetSkills: [
          "Linux & CLI",
          "Docker Containers",
          "CI/CD Pipelines",
          "DNS & HTTPS",
          "Git Workflows",
        ],
        recommendedCourseIds: ["cloud-devops"],
        milestones: [
          {
            id: "cd-y1-course-cloud",
            title: "Complete Cloud & DevOps Engineering Course",
            description:
              "Master Linux server tooling, Docker packaging, CI/CD pipelines, and observability pillars.",
            kind: "course",
            linkedCourseId: "cloud-devops",
            estimatedEffort: "22–28 hrs",
            outcomeBadge: "DevOps Foundation",
          },
          {
            id: "cd-y1-work",
            title: "Log Your Infrastructure / Deployment Experience",
            description:
              "Document environments managed, deployment speedups, or uptime improvements in Profile.",
            kind: "work-log",
            requiredWorkEntries: 1,
            estimatedEffort: "15 mins",
            outcomeBadge: "Ops Baseline",
          },
          {
            id: "cd-y1-positioning",
            title: "Publish a Containerized CI/CD Starter Template",
            description:
              "Share a reproducible multi-service Docker stack with automated tests and health checks.",
            kind: "positioning",
            estimatedEffort: "2 weeks",
            outcomeBadge: "Automation Builder",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Automation Forge",
        title: "Python Scripting, IaC & Cloud Security Hardening",
        transitionLabel: "Junior → Mid-Level Cloud Engineer",
        focusSummary:
          "Automate operational tasks in Python, enforce least-privilege cloud security, and eliminate manual release risk.",
        accentColor: "#4F46E5",
        softBg: "#EEF2FF",
        targetSkills: [
          "Python Automation",
          "Infrastructure as Code",
          "Cloud Security",
          "Zero-Downtime Releases",
          "Secrets Management",
        ],
        recommendedCourseIds: ["python-backend", "cybersecurity"],
        milestones: [
          {
            id: "cd-y2-course-py",
            title: "Complete Python & Backend Automation Course",
            description:
              "Write reliable operational scripts, API health monitors, and internal platform tooling.",
            kind: "course",
            linkedCourseId: "python-backend",
            estimatedEffort: "22–28 hrs",
            outcomeBadge: "Platform Automator",
          },
          {
            id: "cd-y2-course-sec",
            title: "Complete Cybersecurity Fundamentals Course",
            description:
              "Secure cloud perimeters, authentication flows, TLS transport, and incident playbooks.",
            kind: "course",
            linkedCourseId: "cybersecurity",
            estimatedEffort: "20–24 hrs",
            outcomeBadge: "DevSecOps Ready",
          },
          {
            id: "cd-y2-challenges",
            title: "Solve 2 Reliability & Systems Challenges",
            description:
              "Practice infrastructure resilience trade-offs under high stress.",
            kind: "challenge",
            linkedChallengeCount: 2,
            estimatedEffort: "1–2 hrs",
            outcomeBadge: "Reliability Thinker",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Reliability Tower",
        title: "SRE Architecture, Incident Leadership & Mentorship",
        transitionLabel: "Intermediate Cloud Engineer → SRE / Mentor",
        focusSummary:
          "Lead blameless postmortems, define SLOs/error budgets, optimize cloud cost, and mentor platform engineers.",
        accentColor: "#059669",
        softBg: "#ECFDF5",
        targetSkills: [
          "SLO & Error Budgets",
          "Incident Command",
          "Cost Architecture",
          "Critical Thinking",
          "Platform Mentorship",
        ],
        recommendedCourseIds: ["critical-thinking"],
        milestones: [
          {
            id: "cd-y3-course-ct",
            title: "Complete Critical Thinking & Incident Analysis",
            description:
              "Strengthen root-cause reasoning and high-stakes operational decision-making.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Incident Commander",
          },
          {
            id: "cd-y3-positioning",
            title: "Publish a Blameless Postmortem & SLO Architecture Guide",
            description:
              "Demonstrate mature site reliability thinking with clear monitoring and recovery metrics.",
            kind: "positioning",
            estimatedEffort: "1–2 weeks",
            outcomeBadge: "SRE Authority",
          },
          {
            id: "cd-y3-kyc",
            title: "Verify KYC & Unlock Cloud Mentor Track",
            description:
              "Join Knowledge City's verified Mentors to teach DevOps & cloud architecture.",
            kind: "kyc",
            estimatedEffort: "5 mins",
            outcomeBadge: "Mentor Ready",
          },
        ],
      },
    ],
  },

  {
    id: "cybersecurity",
    name: "Cybersecurity Engineering",
    shortName: "Cybersecurity",
    category: "Cloud & Security",
    tagline:
      "Defend modern web apps and cloud systems from Intern Security Analyst to Intermediate Security Engineer.",
    icon: "shield-checkmark-outline",
    accentColor: "#DC2626",
    defaultCurrentRole: "Intern Security Analyst",
    defaultCurrentLevel: "Intern",
    defaultTargetRole: "Intermediate Security Engineer",
    defaultTargetLevel: "Intermediate",
    coreCourseIds: ["cybersecurity", "cloud-devops", "python-backend"],
    supportingCourseIds: ["ai-prompting", "javascript", "critical-thinking"],
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Defense Perimeter",
        title: "OWASP Defense, Auth Security & Threat Modeling",
        transitionLabel: "Intern → Junior Security Analyst",
        focusSummary:
          "Understand attacker tradecraft, remediate OWASP Top 10 flaws, audit authentication, and write crisp threat models.",
        accentColor: "#DC2626",
        softBg: "#FEF2F2",
        targetSkills: [
          "Threat Modeling",
          "OWASP Top 10 Defense",
          "Auth & Session Security",
          "Encryption & TLS",
          "Security Auditing",
        ],
        recommendedCourseIds: ["cybersecurity"],
        milestones: [
          {
            id: "cs-y1-course-sec",
            title: "Complete Cybersecurity Fundamentals Course",
            description:
              "Master web vulnerability defense, secure authentication, cryptography essentials, and incident response.",
            kind: "course",
            linkedCourseId: "cybersecurity",
            estimatedEffort: "20–24 hrs",
            outcomeBadge: "AppSec Defender",
          },
          {
            id: "cs-y1-work",
            title: "Log Security Audits or Engineering Role in Profile",
            description:
              "Document vulnerabilities remediated, audits completed, or security controls implemented.",
            kind: "work-log",
            requiredWorkEntries: 1,
            estimatedEffort: "15 mins",
            outcomeBadge: "Security Baseline",
          },
          {
            id: "cs-y1-positioning",
            title: "Publish a STRIDE Threat Model Case Study",
            description:
              "Analyze an authentication or payment architecture and document concrete mitigations.",
            kind: "positioning",
            estimatedEffort: "2 weeks",
            outcomeBadge: "Threat Modeler",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "SecOps Bastion",
        title: "Cloud Hardening, Security Automation & Detection",
        transitionLabel: "Junior → Mid-Level Security Engineer",
        focusSummary:
          "Automate security scanning in CI/CD, secure Linux/Docker infrastructure, and build Python detection scripts.",
        accentColor: "#EA580C",
        softBg: "#FFF7ED",
        targetSkills: [
          "DevSecOps CI Gates",
          "Linux & Container Hardening",
          "Python Security Scripting",
          "Log Monitoring",
          "Vulnerability Triage",
        ],
        recommendedCourseIds: ["cloud-devops", "python-backend"],
        milestones: [
          {
            id: "cs-y2-course-cloud",
            title: "Complete Cloud & DevOps Security Infrastructure",
            description:
              "Harden containers, network boundaries, CI/CD pipelines, and observability alerts.",
            kind: "course",
            linkedCourseId: "cloud-devops",
            estimatedEffort: "22–28 hrs",
            outcomeBadge: "Cloud Defender",
          },
          {
            id: "cs-y2-course-py",
            title: "Complete Python & Backend Engineering Course",
            description:
              "Review backend code for access-control bugs and write automated security checks.",
            kind: "course",
            linkedCourseId: "python-backend",
            estimatedEffort: "22–28 hrs",
            outcomeBadge: "Code Auditor",
          },
          {
            id: "cs-y2-challenges",
            title: "Solve 2 Crisis & Risk Trade-Off Challenges",
            description:
              "Make decisive risk-reduction choices under incomplete information.",
            kind: "challenge",
            linkedChallengeCount: 2,
            estimatedEffort: "1–2 hrs",
            outcomeBadge: "Risk Strategist",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Trust Citadel",
        title: "Security Architecture, Incident Command & Mentorship",
        transitionLabel: "Intermediate Security Engineer → Verified Mentor",
        focusSummary:
          "Lead organization-wide security reviews, guide executive risk decisions, and mentor security practitioners.",
        accentColor: "#059669",
        softBg: "#ECFDF5",
        targetSkills: [
          "Security Architecture",
          "Incident Response Leadership",
          "Risk Communication",
          "Critical Thinking",
          "Security Mentorship",
        ],
        recommendedCourseIds: ["critical-thinking"],
        milestones: [
          {
            id: "cs-y3-course-ct",
            title: "Complete Critical Thinking & Risk Reasoning Course",
            description:
              "Evaluate security trade-offs clearly without cognitive bias or alert fatigue.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Security Strategist",
          },
          {
            id: "cs-y3-test-ct",
            title: "Pass Critical Thinking Reflections Exam (≥ 70%)",
            description: "Certify structured analytical reasoning under time pressure.",
            kind: "test",
            linkedTestId: "critical-thinking",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified Strategist",
          },
          {
            id: "cs-y3-kyc",
            title: "Complete KYC & Mentor Verification",
            description:
              "Unlock Mentor Studio to teach security engineering across Knowledge City.",
            kind: "kyc",
            estimatedEffort: "5 mins",
            outcomeBadge: "Mentor Ready",
          },
        ],
      },
    ],
  },

  {
    id: "critical-thinking-leadership",
    name: "Strategy, Product & Tech Leadership",
    shortName: "Strategy & Lead",
    category: "Leadership",
    tagline:
      "Accelerate from Individual Contributor to Strategic Decision-Maker, Tech Lead & Executive Mentor.",
    icon: "compass-outline",
    accentColor: "#D97706",
    defaultCurrentRole: "Junior Analyst / Associate",
    defaultCurrentLevel: "Junior",
    defaultTargetRole: "Strategic Team Lead",
    defaultTargetLevel: "Lead / Mentor",
    coreCourseIds: ["critical-thinking", "data-analytics-sql", "ui-ux-design"],
    supportingCourseIds: ["product-management", "ai-prompting", "digital-marketing", "content-creation", "applied-physics"],
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Clarity Commons",
        title: "Structured Reasoning & Bias-Free Analysis",
        transitionLabel: "Associate → Analytical Practitioner",
        focusSummary:
          "Master logical argumentation, root-cause problem definition, and evidence-backed SQL insights.",
        accentColor: "#D97706",
        softBg: "#FFFBEB",
        targetSkills: [
          "Root-Cause Framing",
          "Logic & Evidence",
          "Bias Detection",
          "Metric Literacy",
        ],
        recommendedCourseIds: ["critical-thinking", "data-analytics-sql"],
        milestones: [
          {
            id: "ct-y1-course",
            title: "Complete Critical Thinking Course",
            description:
              "Master logic, cognitive bias detection, and structured decision frameworks.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Clear Thinker",
          },
          {
            id: "ct-y1-test",
            title: "Pass Critical Thinking Reflections Exam (≥ 70%)",
            description: "Earn verified assessment proof of analytical rigor.",
            kind: "test",
            linkedTestId: "critical-thinking",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified Strategist",
          },
          {
            id: "ct-y1-work",
            title: "Document Leadership & Initiative History",
            description:
              "Record your roles and decision impact in your Work Experience timeline.",
            kind: "work-log",
            requiredWorkEntries: 1,
            estimatedEffort: "15 mins",
            outcomeBadge: "Leadership Baseline",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Strategy Exchange",
        title: "Cross-Functional Execution & Data Storytelling",
        transitionLabel: "Practitioner → Initiative Owner",
        focusSummary:
          "Lead ambiguous projects across engineering, product, and design with crisp decision memos and data.",
        accentColor: "#2563EB",
        softBg: "#EFF6FF",
        targetSkills: [
          "SQL & Product Metrics",
          "UX Framing",
          "Trade-Off Memos",
          "Stakeholder Alignment",
        ],
        recommendedCourseIds: ["data-analytics-sql", "ui-ux-design"],
        milestones: [
          {
            id: "ct-y2-course-sql",
            title: "Complete Data Analytics & SQL Course",
            description:
              "Back every strategic proposal with verifiable retention, funnel, and operational metrics.",
            kind: "course",
            linkedCourseId: "data-analytics-sql",
            estimatedEffort: "18–22 hrs",
            outcomeBadge: "Data-Driven Leader",
          },
          {
            id: "ct-y2-challenges",
            title: "Solve 3 High-Stakes Policy & Systems Challenges",
            description:
              "Navigate complex multi-stakeholder crises with balanced outcomes.",
            kind: "challenge",
            linkedChallengeCount: 3,
            estimatedEffort: "2 hrs",
            outcomeBadge: "Crisis Strategist",
          },
          {
            id: "ct-y2-positioning",
            title: "Author 2 Strategic Decision Memos",
            description:
              "Document clear problem framing, options, risks, and outcomes in your portfolio.",
            kind: "positioning",
            estimatedEffort: "2 weeks",
            outcomeBadge: "Strategic Voice",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Grand Mentor Pavilion",
        title: "Executive Positioning & Grand Mentorship",
        transitionLabel: "Strategic Lead → Verified Mentor",
        focusSummary:
          "Teach structured frameworks at scale, mentor rising professionals, and publish leadership curricula.",
        accentColor: "#059669",
        softBg: "#ECFDF5",
        targetSkills: [
          "Executive Positioning",
          "Curriculum Design",
          "Coaching & Mentorship",
          "Organizational Impact",
        ],
        recommendedCourseIds: ["ui-ux-design", "cybersecurity"],
        milestones: [
          {
            id: "ct-y3-work",
            title: "Document 2+ Years of Leadership Experience",
            description:
              "Keep your work history current with team and organizational metrics.",
            kind: "work-log",
            requiredWorkEntries: 2,
            estimatedEffort: "15 mins",
            outcomeBadge: "Proven Leader",
          },
          {
            id: "ct-y3-kyc",
            title: "Verify KYC & Launch Mentor Studio",
            description:
              "Become a Verified Mentor to guide members across Knowledge City.",
            kind: "kyc",
            estimatedEffort: "5 mins",
            outcomeBadge: "Grand Mentor Ready",
          },
        ],
      },
    ],
  },
];

export const getCareerTrack = (trackId?: string): CareerTrackBlueprint => {
  return (
    CAREER_TRACKS.find((t) => t.id === trackId) || CAREER_TRACKS[0]
  );
};

export const getDefaultCareerProfile = (
  trackId: CareerTrackId = "frontend-engineering"
): CareerProfile => {
  const track = getCareerTrack(trackId);
  return {
    trackId: track.id,
    currentRoleTitle: track.defaultCurrentRole,
    currentLevel: track.defaultCurrentLevel,
    targetRoleTitle: track.defaultTargetRole,
    targetLevel: track.defaultTargetLevel,
    targetYears: 3,
    weeklyStudyGoalHours: 6,
    careerGoalConfigured: false,
    positioningStatement: `Transitioning from ${track.defaultCurrentRole} to ${track.defaultTargetRole} through verified projects, assessments, and consistent execution.`,
    completedPathwayMilestones: [],
  };
};

export const estimateWorkExperienceYears = (
  entries: WorkExperienceEntry[] = []
): number => {
  if (!entries || entries.length === 0) return 0;
  let totalMonths = 0;
  const now = new Date();

  for (const entry of entries) {
    const start = parseYearMonth(entry.startDate);
    const end =
      entry.isCurrent || !entry.endDate || entry.endDate === "Present"
        ? now
        : parseYearMonth(entry.endDate) || now;
    if (start) {
      const diff =
        (end.getFullYear() - start.getFullYear()) * 12 +
        (end.getMonth() - start.getMonth());
      totalMonths += Math.max(1, diff);
    } else {
      totalMonths += 6;
    }
  }

  return Math.round((totalMonths / 12) * 10) / 10;
};

const parseYearMonth = (val?: string): Date | null => {
  if (!val) return null;
  const trimmed = val.trim();
  const ym = trimmed.match(/^(\d{4})[-/](\d{1,2})/);
  if (ym) {
    return new Date(Number(ym[1]), Math.max(0, Number(ym[2]) - 1), 1);
  }
  const yOnly = trimmed.match(/^(\d{4})$/);
  if (yOnly) {
    return new Date(Number(yOnly[1]), 0, 1);
  }
  const parsed = new Date(trimmed);
  return isNaN(parsed.getTime()) ? null : parsed;
};

export interface EvaluatedMilestone extends PathwayMilestone {
  completed: boolean;
  autoTracked: boolean;
  statusLabel: string;
}

export interface EvaluatedStage extends CareerStageBlueprint {
  milestones: EvaluatedMilestone[];
  completedCount: number;
  totalCount: number;
  progressPct: number;
  status: "completed" | "in-progress" | "upcoming";
  matchedCourses: Course[];
}

export interface PathwayProgressSummary {
  track: CareerTrackBlueprint;
  profile: CareerProfile;
  stages: EvaluatedStage[];
  readinessPct: number;
  completedMilestones: number;
  totalMilestones: number;
  activeStage: EvaluatedStage;
  nextAction: EvaluatedMilestone | null;
  workYears: number;
  rank: {
    title: string;
    tier: number;
    color: string;
    bg: string;
  };
}

export const computeCareerRank = (user: any, readinessPct: number) => {
  const isMentor = user?.userType === "mentor";
  const coursesDone = user?.completedCourses?.length || 0;
  const testsPassed = (user?.passedTests || []).filter(
    (t: any) => t.percentage >= 70
  ).length;

  if (isMentor && coursesDone >= 3) {
    return {
      title: "Grand Mentor",
      tier: 5,
      color: "#047857",
      bg: "#D1FAE5",
    };
  }
  if (isMentor) {
    return {
      title: "Verified Mentor",
      tier: 4,
      color: "#0369A1",
      bg: "#E0F2FE",
    };
  }
  if (readinessPct >= 70 || (coursesDone >= 2 && testsPassed >= 2)) {
    return {
      title: "Practitioner",
      tier: 3,
      color: "#6D28D9",
      bg: "#EDE9FE",
    };
  }
  if (readinessPct >= 30 || coursesDone >= 1 || testsPassed >= 1) {
    return {
      title: "Builder",
      tier: 2,
      color: "#1D4ED8",
      bg: "#DBEAFE",
    };
  }
  return {
    title: "Explorer",
    tier: 1,
    color: "#475569",
    bg: "#F1F5F9",
  };
};

export const computePathwayProgress = (
  user: any,
  allCourses: Course[] = []
): PathwayProgressSummary => {
  const profile: CareerProfile =
    user?.careerProfile || getDefaultCareerProfile("frontend-engineering");
  const track = getCareerTrack(profile.trackId);

  const completedCourses: string[] = user?.completedCourses || [];
  const completedModulesMap: Record<string, string[]> =
    user?.completedModules || {};
  const passedTests: Array<{ testId: string; percentage: number }> =
    user?.passedTests || [];
  const completedChallenges: string[] = user?.completedChallenges || [];
  const workEntries: WorkExperienceEntry[] = user?.workExperience || [];
  const manualDone = new Set<string>(profile.completedPathwayMilestones || []);
  const testedOutSet = new Set<string>(
    user?.diagnosticResult?.trackId === track.id
      ? user?.diagnosticResult?.testedOutMilestones || []
      : []
  );
  const kycOk = Boolean(
    user?.kycVerified || user?.kycVerification?.status === "verified"
  );

  const evaluatedStages: EvaluatedStage[] = track.stages.map((stage) => {
    const evalMilestones: EvaluatedMilestone[] = stage.milestones.map((m) => {
      let completed = false;
      let autoTracked = true;
      let statusLabel = "Not started";

      if (m.kind === "course" && m.linkedCourseId) {
        const courseObj = allCourses.find((c) => c.id === m.linkedCourseId);
        const totalMods = courseObj?.modules?.length || 4;
        const doneMods = (completedModulesMap[m.linkedCourseId] || []).length;
        completed =
          completedCourses.includes(m.linkedCourseId) ||
          doneMods >= totalMods ||
          testedOutSet.has(m.id);
        statusLabel = completed
          ? testedOutSet.has(m.id) && !completedCourses.includes(m.linkedCourseId)
            ? "Credited via Diagnostic ✓"
            : "Completed ✓"
          : doneMods > 0
            ? `${doneMods}/${totalMods} modules`
            : "Start course";
      } else if (m.kind === "test" && m.linkedTestId) {
        const match = passedTests.find((t) => t.testId === m.linkedTestId);
        completed =
          Boolean(match && match.percentage >= 70) || testedOutSet.has(m.id);
        statusLabel = completed
          ? match
            ? `Passed (${match.percentage}%) ✓`
            : "Credited via Diagnostic ✓"
          : match
            ? `Best: ${match.percentage}% (Need 70%)`
            : "Take Reflections test";
      } else if (m.kind === "challenge") {
        const needed = m.linkedChallengeCount || 1;
        completed = completedChallenges.length >= needed;
        statusLabel = completed
          ? `${completedChallenges.length}/${needed} solved ✓`
          : `${completedChallenges.length}/${needed} challenges`;
      } else if (m.kind === "work-log") {
        const needed = m.requiredWorkEntries || 1;
        completed = workEntries.length >= needed;
        statusLabel = completed
          ? `${workEntries.length} role(s) logged ✓`
          : `Log ${needed} role(s) in Profile`;
      } else if (m.kind === "kyc") {
        completed = kycOk || user?.userType === "mentor";
        statusLabel = completed ? "Verified ✓" : "Complete KYC in Mentor Hub";
      } else {
        autoTracked = false;
        completed = manualDone.has(m.id);
        statusLabel = completed ? "Completed ✓" : "Tap to mark done";
      }

      return {
        ...m,
        completed,
        autoTracked,
        statusLabel,
      };
    });

    const completedCount = evalMilestones.filter((m) => m.completed).length;
    const totalCount = evalMilestones.length;
    const progressPct =
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    // Match built-in stage courses + mentor-created courses tagged to this track/stage
    const stageCourseIds = new Set(stage.recommendedCourseIds);
    const matchedCourses = allCourses.filter(
      (c) =>
        stageCourseIds.has(c.id) ||
        (c.careerTrack === track.id && c.targetCareerStage === stage.stageId)
    );

    const status: "completed" | "in-progress" | "upcoming" =
      progressPct === 100
        ? "completed"
        : completedCount > 0
          ? "in-progress"
          : "upcoming";

    return {
      ...stage,
      milestones: evalMilestones,
      completedCount,
      totalCount,
      progressPct,
      status,
      matchedCourses,
    };
  });

  const completedMilestones = evaluatedStages.reduce(
    (sum, s) => sum + s.completedCount,
    0
  );
  const totalMilestones = evaluatedStages.reduce(
    (sum, s) => sum + s.totalCount,
    0
  );
  const readinessPct =
    totalMilestones > 0
      ? Math.round((completedMilestones / totalMilestones) * 100)
      : 0;

  const activeStage =
    evaluatedStages.find((s) => s.status !== "completed") ||
    evaluatedStages[evaluatedStages.length - 1];

  const nextAction =
    activeStage?.milestones.find((m) => !m.completed) || null;

  const workYears = estimateWorkExperienceYears(workEntries);
  const rank = computeCareerRank(user, readinessPct);

  return {
    track,
    profile,
    stages: evaluatedStages,
    readinessPct,
    completedMilestones,
    totalMilestones,
    activeStage,
    nextAction,
    workYears,
    rank,
  };
};

// ============================================================================
// SOPHISTICATED PERSONALIZED LEARNING PLAN & COMPETENCY MATRIX ENGINE
// ============================================================================

export interface TrackCourseProgressItem {
  course: Course;
  stageId: CareerStageId;
  stageYear: 1 | 2 | 3;
  isCore: boolean;
  completedModulesCount: number;
  totalModulesCount: number;
  progressPct: number;
  isCompleted: boolean;
  nextModuleTitle: string | null;
  estimatedHours: number;
  remainingHours: number;
}

export interface CompetencyMatrixItem {
  skill: string;
  stageYear: 1 | 2 | 3;
  status: "verified" | "in-progress" | "gap";
  evidenceLabel: string;
}

export interface WeeklyActivityDay {
  key: string;
  label: string;
  isoDate: string;
  active: boolean;
  isToday: boolean;
}

export interface PersonalizedLearningPlan {
  track: CareerTrackBlueprint;
  coreCourses: TrackCourseProgressItem[];
  supportingCourses: TrackCourseProgressItem[];
  otherCatalogCourses: Course[];
  nextRecommendedItem: TrackCourseProgressItem | null;
  coreCompletedModules: number;
  coreTotalModules: number;
  coreCompletionPct: number;
  estimatedHoursRemaining: number;
  weeklyStudyGoalHours: number;
  estimatedWeeksToCompleteCore: number;
  skillMatrix: CompetencyMatrixItem[];
  verifiedSkillsCount: number;
  inProgressSkillsCount: number;
  gapSkillsCount: number;
  weeklyActivity: WeeklyActivityDay[];
  activeDaysThisWeek: number;
}

const parseCourseHours = (estimatedTime?: string): number => {
  if (!estimatedTime) return 16;
  const nums = estimatedTime.match(/\d+/g);
  if (!nums || nums.length === 0) return 16;
  if (nums.length >= 2) {
    return Math.round((Number(nums[0]) + Number(nums[1])) / 2);
  }
  return Number(nums[0]) || 16;
};

export const formatLocalIsoDate = (date: Date = new Date()): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

export const computeWeeklyActivityFromDates = (
  activityDates: string[] = []
): { days: WeeklyActivityDay[]; activeDaysCount: number } => {
  const dateSet = new Set(activityDates || []);
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0=Sun..6=Sat
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(now.getDate() + mondayOffset);

  const todayIso = formatLocalIsoDate(now);
  const labels = ["M", "T", "W", "T", "F", "S", "S"];
  const keys = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

  const days: WeeklyActivityDay[] = labels.map((label, idx) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + idx);
    const isoDate = formatLocalIsoDate(d);
    return {
      key: keys[idx],
      label,
      isoDate,
      active: dateSet.has(isoDate),
      isToday: isoDate === todayIso,
    };
  });

  return {
    days,
    activeDaysCount: days.filter((d) => d.active).length,
  };
};

export const computePersonalizedLearningPlan = (
  user: any,
  allCourses: Course[] = []
): PersonalizedLearningPlan => {
  const profile: CareerProfile =
    user?.careerProfile || getDefaultCareerProfile("frontend-engineering");
  const track = getCareerTrack(profile.trackId);
  const completedModulesMap: Record<string, string[]> =
    user?.completedModules || {};
  const completedCoursesSet = new Set<string>(user?.completedCourses || []);
  const weeklyStudyGoalHours = Math.max(2, profile.weeklyStudyGoalHours || 6);

  // Map each courseId to its target year in this track
  const stageByCourseId = new Map<string, { stageId: CareerStageId; year: 1 | 2 | 3 }>();
  track.stages.forEach((st) => {
    st.recommendedCourseIds.forEach((cid) => {
      if (!stageByCourseId.has(cid)) {
        stageByCourseId.set(cid, { stageId: st.stageId, year: st.yearNumber });
      }
    });
  });

  const buildProgressItem = (
    course: Course,
    isCore: boolean
  ): TrackCourseProgressItem => {
    const mappedStage = stageByCourseId.get(course.id);
    const stageId: CareerStageId =
      mappedStage?.stageId || course.targetCareerStage || "year-1";
    const stageYear: 1 | 2 | 3 =
      mappedStage?.year ||
      (stageId === "year-3" ? 3 : stageId === "year-2" ? 2 : 1);

    const totalModulesCount = course.modules?.length || 0;
    const doneIds = new Set(completedModulesMap[course.id] || []);
    const completedModulesCount = completedCoursesSet.has(course.id)
      ? totalModulesCount
      : Math.min(totalModulesCount, doneIds.size);
    const progressPct =
      totalModulesCount > 0
        ? Math.min(100, Math.round((completedModulesCount / totalModulesCount) * 100))
        : 0;
    const isCompleted =
      completedCoursesSet.has(course.id) ||
      (totalModulesCount > 0 && completedModulesCount >= totalModulesCount);

    const nextMod = (course.modules || []).find((m) => !doneIds.has(m.id));
    const estimatedHours = parseCourseHours(course.estimatedTime);
    const remainingHours = isCompleted
      ? 0
      : Math.max(1, Math.round(estimatedHours * ((100 - progressPct) / 100)));

    return {
      course,
      stageId,
      stageYear,
      isCore,
      completedModulesCount,
      totalModulesCount,
      progressPct,
      isCompleted,
      nextModuleTitle: isCompleted ? null : nextMod?.title || null,
      estimatedHours,
      remainingHours,
    };
  };

  const courseById = new Map(allCourses.map((c) => [c.id, c]));
  const coreIdSet = new Set<string>(track.coreCourseIds);

  // Also include any Mentor-created courses explicitly tagged to this track
  const mentorTrackCourses = allCourses.filter(
    (c) => c.careerTrack === track.id && !coreIdSet.has(c.id)
  );

  const coreCourses: TrackCourseProgressItem[] = [
    ...track.coreCourseIds
      .map((id) => courseById.get(id))
      .filter((c): c is Course => Boolean(c))
      .map((c) => buildProgressItem(c, true)),
    ...mentorTrackCourses.map((c) => buildProgressItem(c, true)),
  ].sort((a, b) => a.stageYear - b.stageYear);

  const usedIds = new Set(coreCourses.map((i) => i.course.id));

  const supportingCourses: TrackCourseProgressItem[] = track.supportingCourseIds
    .filter((id) => !usedIds.has(id))
    .map((id) => courseById.get(id))
    .filter((c): c is Course => Boolean(c))
    .map((c) => {
      usedIds.add(c.id);
      return buildProgressItem(c, false);
    });

  const otherCatalogCourses = allCourses.filter((c) => !usedIds.has(c.id));

  // Pick the most actionable next course: in-progress core course first, else first uncompleted core course
  const nextRecommendedItem =
    coreCourses.find((i) => !i.isCompleted && i.completedModulesCount > 0) ||
    coreCourses.find((i) => !i.isCompleted) ||
    supportingCourses.find((i) => !i.isCompleted) ||
    coreCourses[0] ||
    null;

  const coreCompletedModules = coreCourses.reduce(
    (sum, i) => sum + i.completedModulesCount,
    0
  );
  const coreTotalModules = coreCourses.reduce(
    (sum, i) => sum + i.totalModulesCount,
    0
  );
  const coreCompletionPct =
    coreTotalModules > 0
      ? Math.round((coreCompletedModules / coreTotalModules) * 100)
      : 0;

  const estimatedHoursRemaining = coreCourses.reduce(
    (sum, i) => sum + i.remainingHours,
    0
  );
  const estimatedWeeksToCompleteCore =
    estimatedHoursRemaining > 0
      ? Math.max(1, Math.ceil(estimatedHoursRemaining / weeklyStudyGoalHours))
      : 0;

  // Build real Competency Matrix strictly from user's verified courses, work history, certs, diagnostic, and skills
  const verifiedSkillTokens = new Set<string>();
  const inProgressSkillTokens = new Set<string>();

  allCourses.forEach((c) => {
    const doneMods = (completedModulesMap[c.id] || []).length;
    const isCourseDone =
      completedCoursesSet.has(c.id) ||
      (c.modules?.length > 0 && doneMods >= c.modules.length);
    const courseTags = [...(c.skillsTaught || []), c.title];
    courseTags.forEach((tag) => {
      const norm = tag.toLowerCase();
      if (isCourseDone) verifiedSkillTokens.add(norm);
      else if (doneMods > 0) inProgressSkillTokens.add(norm);
    });
  });

  (user?.workExperience || []).forEach((w: WorkExperienceEntry) => {
    (w.skillsUsed || []).forEach((sk) => verifiedSkillTokens.add(sk.toLowerCase()));
  });

  if (user?.diagnosticResult?.trackId === track.id) {
    Object.entries(user.diagnosticResult.skillScores || {}).forEach(
      ([area, score]) => {
        if (Number(score) >= 70) verifiedSkillTokens.add(area.toLowerCase());
        else if (Number(score) >= 40) inProgressSkillTokens.add(area.toLowerCase());
      }
    );
  }

  const selfSkills = (user?.skills || []).map((s: string) => s.toLowerCase());

  const matchesTokenSet = (skill: string, set: Set<string>): boolean => {
    const lower = skill.toLowerCase();
    const keywords = lower
      .split(/[\s/&(),+-]+/)
      .filter((w) => w.length >= 3);
    for (const token of set) {
      if (token.includes(lower) || lower.includes(token)) return true;
      if (keywords.some((kw) => token.includes(kw))) return true;
    }
    return false;
  };

  const seenSkill = new Set<string>();
  const skillMatrix: CompetencyMatrixItem[] = [];

  track.stages.forEach((stage) => {
    stage.targetSkills.forEach((skill) => {
      const key = skill.toLowerCase();
      if (seenSkill.has(key)) return;
      seenSkill.add(key);

      if (matchesTokenSet(skill, verifiedSkillTokens)) {
        skillMatrix.push({
          skill,
          stageYear: stage.yearNumber,
          status: "verified",
          evidenceLabel: "Verified via course / work log",
        });
      } else if (
        matchesTokenSet(skill, inProgressSkillTokens) ||
        selfSkills.some((s: string) => s.includes(key) || key.includes(s))
      ) {
        skillMatrix.push({
          skill,
          stageYear: stage.yearNumber,
          status: "in-progress",
          evidenceLabel: "In progress",
        });
      } else {
        skillMatrix.push({
          skill,
          stageYear: stage.yearNumber,
          status: "gap",
          evidenceLabel: `Year ${stage.yearNumber} target`,
        });
      }
    });
  });

  const { days: weeklyActivity, activeDaysCount: activeDaysThisWeek } =
    computeWeeklyActivityFromDates(user?.activityDates || []);

  return {
    track,
    coreCourses,
    supportingCourses,
    otherCatalogCourses,
    nextRecommendedItem,
    coreCompletedModules,
    coreTotalModules,
    coreCompletionPct,
    estimatedHoursRemaining,
    weeklyStudyGoalHours,
    estimatedWeeksToCompleteCore,
    skillMatrix,
    verifiedSkillsCount: skillMatrix.filter((s) => s.status === "verified").length,
    inProgressSkillsCount: skillMatrix.filter((s) => s.status === "in-progress").length,
    gapSkillsCount: skillMatrix.filter((s) => s.status === "gap").length,
    weeklyActivity,
    activeDaysThisWeek,
  };
};
