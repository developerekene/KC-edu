import {
  CareerLevel,
  CareerProfile,
  CareerStageId,
  CareerTrackId,
  Course,
  UserType,
  WorkExperienceEntry,
} from "../TypesAndInterface/TypesAndInterface";

export type PathwayMilestoneKind =
  | "course"
  | "test"
  | "challenge"
  | "work-log"
  | "kyc"
  | "positioning";

export interface PathwayMilestone {
  id: string;
  title: string;
  description: string;
  kind: PathwayMilestoneKind;
  linkedCourseId?: string;
  linkedTestId?: string;
  linkedChallengeId?: string;
  minWorkEntries?: number;
  estimatedEffort: string;
  outcomeBadge: string;
}

export interface PathwayYearStage {
  stageId: CareerStageId;
  yearNumber: 1 | 2 | 3;
  districtName: string;
  districtIcon: string;
  title: string;
  transitionLabel: string;
  focusSummary: string;
  targetSkills: string[];
  accentColor: string;
  softBg: string;
  milestones: PathwayMilestone[];
}

export interface CareerTrackDefinition {
  id: CareerTrackId;
  name: string;
  shortName: string;
  icon: string;
  accentColor: string;
  softBg: string;
  defaultCurrentRole: string;
  defaultCurrentLevel: CareerLevel;
  defaultTargetRole: string;
  defaultTargetLevel: CareerLevel;
  summary: string;
  stages: PathwayYearStage[];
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
  "year-2": "Year 2 · Ownership & Architecture",
  "year-3": "Year 3 · Systems & Mentor Readiness",
};

export const CAREER_TRACKS: CareerTrackDefinition[] = [
  {
    id: "frontend-engineering",
    name: "Frontend Engineering",
    shortName: "Frontend",
    icon: "code-slash-outline",
    accentColor: "#2563EB",
    softBg: "#EFF6FF",
    defaultCurrentRole: "Intern Frontend Engineer",
    defaultCurrentLevel: "Intern",
    defaultTargetRole: "Intermediate Frontend Engineer",
    defaultTargetLevel: "Intermediate",
    summary:
      "Progress from building static pages as an intern to architecting accessible, high-performance web & mobile interfaces and mentoring junior engineers.",
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Foundation District",
        districtIcon: "construct-outline",
        title: "Foundation & Production Fluency",
        transitionLabel: "Intern → Junior Frontend Engineer",
        focusSummary:
          "Master semantic HTML, modern responsive CSS, core JavaScript, Git workflows, and ship real production UI components.",
        targetSkills: [
          "Semantic HTML5",
          "Flexbox & CSS Grid",
          "JavaScript ES6+",
          "DOM & Events",
          "Git & Code Reviews",
        ],
        accentColor: "#2563EB",
        softBg: "#EFF6FF",
        milestones: [
          {
            id: "fe-y1-course-html-css",
            title: "Complete HTML & CSS Foundations",
            description:
              "Build accessible, responsive layouts with semantic HTML, Flexbox, and CSS Grid.",
            kind: "course",
            linkedCourseId: "html-css",
            estimatedEffort: "18–24 hrs",
            outcomeBadge: "Layout Fluency",
          },
          {
            id: "fe-y1-course-js",
            title: "Complete JavaScript Core Course",
            description:
              "Master variables, control flow, functions, arrays/objects, and live DOM interactivity.",
            kind: "course",
            linkedCourseId: "javascript",
            estimatedEffort: "20–26 hrs",
            outcomeBadge: "JS Fundamentals",
          },
          {
            id: "fe-y1-test-js",
            title: "Pass JavaScript Reflections Test (≥ 70%)",
            description:
              "Validate your JavaScript comprehension under timed assessment conditions.",
            kind: "test",
            linkedTestId: "javascript",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified JS Score",
          },
          {
            id: "fe-y1-work-log",
            title: "Log Your Intern / First Role in Work Experience",
            description:
              "Document your team, shipped UI tickets, and measurable improvements on your profile.",
            kind: "work-log",
            minWorkEntries: 1,
            estimatedEffort: "10 mins",
            outcomeBadge: "Career Baseline",
          },
          {
            id: "fe-y1-portfolio-projects",
            title: "Ship 2 Live Responsive Projects with Case Studies",
            description:
              "Deploy two real frontend apps with clean READMEs explaining architecture and trade-offs.",
            kind: "positioning",
            estimatedEffort: "2–4 weeks",
            outcomeBadge: "Proof of Work",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Builder Quarter",
        districtIcon: "layers-outline",
        title: "Frameworks, Architecture & Ownership",
        transitionLabel: "Junior → Mid-Level Ready Engineer",
        focusSummary:
          "Move from assigned tickets to owning end-to-end features using component frameworks, TypeScript, testing, and performance profiling.",
        targetSkills: [
          "React / TypeScript",
          "State Management",
          "API Integration",
          "Automated Testing",
          "Web Performance",
        ],
        accentColor: "#7C3AED",
        softBg: "#F5F3FF",
        milestones: [
          {
            id: "fe-y2-challenge-coding",
            title: "Solve the City Simulation Coding Challenge",
            description:
              "Apply modular JavaScript state logic and conditional modeling in Coding Mode.",
            kind: "challenge",
            linkedChallengeId: "1",
            estimatedEffort: "30–45 mins",
            outcomeBadge: "Systems Coding",
          },
          {
            id: "fe-y2-test-html-css",
            title: "Pass CSS Reflections Test (≥ 70%)",
            description:
              "Confirm mastery of responsive design, specificity, and layout systems.",
            kind: "test",
            linkedTestId: "css",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified Styling",
          },
          {
            id: "fe-y2-own-feature",
            title: "Own an End-to-End Feature from Spec to Production",
            description:
              "Lead technical breakdown, API integration, edge-case handling, and rollout monitoring.",
            kind: "positioning",
            estimatedEffort: "Quarter 1–2",
            outcomeBadge: "Feature Owner",
          },
          {
            id: "fe-y2-perf-metrics",
            title: "Improve Performance & Log Quantified Impact",
            description:
              "Cut bundle size or page load times (e.g., LCP/CLS) and record the % metric in Work Experience.",
            kind: "positioning",
            estimatedEffort: "Quarter 3",
            outcomeBadge: "Impact Metrics",
          },
          {
            id: "fe-y2-code-reviews",
            title: "Lead Constructive Peer PR Reviews & Testing",
            description:
              "Add unit/integration tests and provide architectural feedback on teammate pull requests.",
            kind: "positioning",
            estimatedEffort: "Ongoing",
            outcomeBadge: "Team Multiplier",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Architecture Hub",
        districtIcon: "compass-outline",
        title: "Systems Thinking, Positioning & Mentor Readiness",
        transitionLabel: "Intermediate Frontend Engineer → Mentor-Ready",
        focusSummary:
          "Elevate from writing features to making structured technical decisions, mentoring juniors, and positioning yourself as a domain authority.",
        targetSkills: [
          "Frontend Architecture",
          "Design Systems",
          "Critical Thinking",
          "Technical Writing",
          "Mentorship & Leadership",
        ],
        accentColor: "#059669",
        softBg: "#ECFDF5",
        milestones: [
          {
            id: "fe-y3-course-ct",
            title: "Complete Critical Thinking & Decision Making",
            description:
              "Strengthen architectural trade-off evaluation, bias detection, and executive communication.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Decision Clarity",
          },
          {
            id: "fe-y3-test-ct",
            title: "Pass Critical Thinking Reflections Test (≥ 70%)",
            description:
              "Demonstrate structured reasoning across real-world engineering trade-offs.",
            kind: "test",
            linkedTestId: "criticalThinking",
            estimatedEffort: "10 mins",
            outcomeBadge: "Strategic Thinker",
          },
          {
            id: "fe-y3-rfc-spec",
            title: "Author a Design System or Architecture RFC",
            description:
              "Write a clear technical proposal covering constraints, alternatives, and migration plan.",
            kind: "positioning",
            estimatedEffort: "Quarter 1–2",
            outcomeBadge: "Architect Mindset",
          },
          {
            id: "fe-y3-mentor-junior",
            title: "Mentor an Intern & Publish 2 Technical Articles",
            description:
              "Share practical frontend lessons publicly and guide newer teammates to build authority.",
            kind: "positioning",
            estimatedEffort: "Quarter 3",
            outcomeBadge: "Visible Authority",
          },
          {
            id: "fe-y3-kyc-mentor",
            title: "Complete Verified KYC to Unlock Mentor Studio",
            description:
              "Verify your identity and credentials to create and sell Frontend courses on Knowledge City.",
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
    icon: "server-outline",
    accentColor: "#0F766E",
    softBg: "#F0FDFA",
    defaultCurrentRole: "Intern Full-Stack Engineer",
    defaultCurrentLevel: "Intern",
    defaultTargetRole: "Intermediate Full-Stack Engineer",
    defaultTargetLevel: "Intermediate",
    summary:
      "Build end-to-end fluency across browser interfaces, APIs, databases, cloud deployment, and distributed systems reasoning.",
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Foundation District",
        districtIcon: "construct-outline",
        title: "Web & JavaScript Core Fluency",
        transitionLabel: "Intern → Junior Full-Stack Engineer",
        focusSummary:
          "Build rock-solid client fundamentals, HTTP request/response literacy, and core JavaScript problem solving.",
        targetSkills: ["HTML & CSS", "JavaScript", "HTTP & REST APIs", "Git"],
        accentColor: "#0F766E",
        softBg: "#F0FDFA",
        milestones: [
          {
            id: "fs-y1-course-html-css",
            title: "Complete HTML & CSS Foundations",
            description:
              "Understand the browser rendering pipeline, client-server requests, and clean UI structure.",
            kind: "course",
            linkedCourseId: "html-css",
            estimatedEffort: "18–24 hrs",
            outcomeBadge: "Web Core",
          },
          {
            id: "fs-y1-course-js",
            title: "Complete JavaScript Core Course",
            description:
              "Master JavaScript data structures, functions, and async foundations shared by web & Node.js.",
            kind: "course",
            linkedCourseId: "javascript",
            estimatedEffort: "20–26 hrs",
            outcomeBadge: "Full-Stack JS",
          },
          {
            id: "fs-y1-work-log",
            title: "Log Current Engineering Role & Stack",
            description:
              "Record your stack, repositories contributed to, and production bug fixes.",
            kind: "work-log",
            minWorkEntries: 1,
            estimatedEffort: "10 mins",
            outcomeBadge: "Experience Log",
          },
          {
            id: "fs-y1-api-crud",
            title: "Build & Deploy 1 Full-Stack Auth + Database App",
            description:
              "Ship a working app with authentication, validation, and cloud persistence.",
            kind: "positioning",
            estimatedEffort: "3 weeks",
            outcomeBadge: "End-to-End Ship",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Builder Quarter",
        districtIcon: "layers-outline",
        title: "Data Modeling, APIs & Reliability",
        transitionLabel: "Junior → Mid-Level Ready Engineer",
        focusSummary:
          "Design scalable schemas, secure API boundaries, observability, and resilient error handling.",
        targetSkills: [
          "Database Design",
          "Auth & Security",
          "CI/CD",
          "Testing",
        ],
        accentColor: "#2563EB",
        softBg: "#EFF6FF",
        milestones: [
          {
            id: "fs-y2-challenge",
            title: "Solve City Infrastructure Coding Challenge",
            description:
              "Model multi-variable constraints and stateful logic cleanly in code.",
            kind: "challenge",
            linkedChallengeId: "1",
            estimatedEffort: "35 mins",
            outcomeBadge: "Logic Modeling",
          },
          {
            id: "fs-y2-test-js",
            title: "Pass JavaScript Reflections Test (≥ 70%)",
            description:
              "Prove consistent technical accuracy on core language semantics.",
            kind: "test",
            linkedTestId: "javascript",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified Core",
          },
          {
            id: "fs-y2-own-service",
            title: "Design & Ship an API Service with Tests & Logging",
            description:
              "Own schema migrations, input validation, monitoring, and rollback plans.",
            kind: "positioning",
            estimatedEffort: "Quarter 1–3",
            outcomeBadge: "Service Owner",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Architecture Hub",
        districtIcon: "compass-outline",
        title: "System Design & Engineering Mentorship",
        transitionLabel: "Intermediate Full-Stack Engineer → Mentor",
        focusSummary:
          "Evaluate architectural trade-offs, lead cross-team specs, and share production blueprints as a Mentor.",
        targetSkills: [
          "System Design",
          "Critical Thinking",
          "Incident Postmortems",
          "Mentoring",
        ],
        accentColor: "#059669",
        softBg: "#ECFDF5",
        milestones: [
          {
            id: "fs-y3-course-ct",
            title: "Complete Critical Thinking Course",
            description:
              "Apply structured root-cause analysis and weighted decision matrices to architecture.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Root-Cause Pro",
          },
          {
            id: "fs-y3-postmortem",
            title: "Lead an Architecture Review & Write 2 Case Studies",
            description:
              "Publish measurable scaling or reliability wins to strengthen industry visibility.",
            kind: "positioning",
            estimatedEffort: "Quarter 2",
            outcomeBadge: "Technical Voice",
          },
          {
            id: "fs-y3-kyc",
            title: "Complete Verified KYC for Mentor Status",
            description:
              "Verify your identity so you can publish Full-Stack courses on Knowledge City.",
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
    name: "Product & UI/UX Design",
    shortName: "Product Design",
    icon: "color-palette-outline",
    accentColor: "#DB2777",
    softBg: "#FDF2F8",
    defaultCurrentRole: "Product Design Intern",
    defaultCurrentLevel: "Intern",
    defaultTargetRole: "Intermediate Product Designer",
    defaultTargetLevel: "Intermediate",
    summary:
      "Grow from visual execution into user research, interactive prototyping, design systems, and strategic product leadership.",
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Foundation District",
        districtIcon: "construct-outline",
        title: "UI Craft, Web Layout & Accessibility",
        transitionLabel: "Intern → Junior Product Designer",
        focusSummary:
          "Understand real browser constraints, typography, spacing, and accessible interaction patterns.",
        targetSkills: ["UI Systems", "HTML & CSS Literacy", "Accessibility", "Wireframing"],
        accentColor: "#DB2777",
        softBg: "#FDF2F8",
        milestones: [
          {
            id: "pd-y1-course-html-css",
            title: "Complete HTML & CSS Foundations",
            description:
              "Speak the exact layout language of engineers (Flexbox, Grid, responsive breakpoints).",
            kind: "course",
            linkedCourseId: "html-css",
            estimatedEffort: "18–24 hrs",
            outcomeBadge: "Design-to-Code",
          },
          {
            id: "pd-y1-test-html",
            title: "Pass HTML Reflections Test (≥ 70%)",
            description:
              "Confirm semantic accessibility and structural fundamentals.",
            kind: "test",
            linkedTestId: "html",
            estimatedEffort: "10 mins",
            outcomeBadge: "A11y Verified",
          },
          {
            id: "pd-y1-work-log",
            title: "Log Design Internship / Freelance Experience",
            description:
              "Track shipped flows, user interviews run, and conversion metrics.",
            kind: "work-log",
            minWorkEntries: 1,
            estimatedEffort: "10 mins",
            outcomeBadge: "Portfolio Base",
          },
          {
            id: "pd-y1-case-study",
            title: "Publish 2 Problem-to-Outcome UX Case Studies",
            description:
              "Show user insights, iterations, and measurable results—not just final mockups.",
            kind: "positioning",
            estimatedEffort: "3 weeks",
            outcomeBadge: "Case Studies",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Builder Quarter",
        districtIcon: "layers-outline",
        title: "Design Systems & Interactive Prototyping",
        transitionLabel: "Junior → Mid-Level Ready Designer",
        focusSummary:
          "Build reusable tokens, validate hypotheses with usability tests, and partner tightly with product & engineering.",
        targetSkills: ["Design Tokens", "Usability Testing", "Prototyping", "Product Metrics"],
        accentColor: "#7C3AED",
        softBg: "#F5F3FF",
        milestones: [
          {
            id: "pd-y2-challenge",
            title: "Solve City Strategy Challenge (Game Mode)",
            description:
              "Practice balancing competing stakeholder needs under real constraints.",
            kind: "challenge",
            linkedChallengeId: "1",
            estimatedEffort: "30 mins",
            outcomeBadge: "Systems Empathy",
          },
          {
            id: "pd-y2-system",
            title: "Build a Reusable Component Library & Token Spec",
            description:
              "Standardize typography, color contrast, states, and responsive rules.",
            kind: "positioning",
            estimatedEffort: "Quarter 1–2",
            outcomeBadge: "System Builder",
          },
          {
            id: "pd-y2-usability",
            title: "Run 5+ Moderated Usability Sessions & Ship Fixes",
            description:
              "Document before/after task success rates in your Work Experience log.",
            kind: "positioning",
            estimatedEffort: "Quarter 3",
            outcomeBadge: "Evidence Driven",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Architecture Hub",
        districtIcon: "compass-outline",
        title: "Product Strategy & Design Mentorship",
        transitionLabel: "Intermediate Product Designer → Mentor",
        focusSummary:
          "Shape product roadmaps with structured critical thinking, lead design critiques, and teach emerging designers.",
        targetSkills: ["Product Strategy", "Critical Thinking", "Design Critiques", "Mentorship"],
        accentColor: "#059669",
        softBg: "#ECFDF5",
        milestones: [
          {
            id: "pd-y3-course-ct",
            title: "Complete Critical Thinking Course",
            description:
              "Eliminate cognitive bias in user research and frame sharp product decisions.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Research Rigor",
          },
          {
            id: "pd-y3-critique",
            title: "Host Design Critiques & Mentor a Junior Designer",
            description:
              "Position yourself as a force-multiplier across product squads.",
            kind: "positioning",
            estimatedEffort: "Quarter 2",
            outcomeBadge: "Design Leader",
          },
          {
            id: "pd-y3-kyc",
            title: "Complete Verified KYC for Mentor Status",
            description:
              "Unlock Mentor Studio to publish and sell Product Design courses.",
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
    name: "Critical Thinking & Leadership",
    shortName: "Leadership",
    icon: "bulb-outline",
    accentColor: "#0891B2",
    softBg: "#ECFEFF",
    defaultCurrentRole: "Associate Analyst / Coordinator",
    defaultCurrentLevel: "Intern",
    defaultTargetRole: "Intermediate Strategy & Team Lead",
    defaultTargetLevel: "Intermediate",
    summary:
      "Develop structured reasoning, bias-free decision frameworks, stakeholder alignment, and executive communication to lead teams.",
    stages: [
      {
        stageId: "year-1",
        yearNumber: 1,
        districtName: "Foundation District",
        districtIcon: "construct-outline",
        title: "Structured Analysis & Clear Reasoning",
        transitionLabel: "Associate → Junior Strategist",
        focusSummary:
          "Separate facts from assumptions, spot fallacies early, and present crisp evidence-backed briefs.",
        targetSkills: ["First-Principles Thinking", "Argument Analysis", "Evidence Evaluation"],
        accentColor: "#0891B2",
        softBg: "#ECFEFF",
        milestones: [
          {
            id: "ct-y1-course-ct",
            title: "Complete Critical Thinking Foundations",
            description:
              "Master logic, bias recognition, and weighted decision frameworks.",
            kind: "course",
            linkedCourseId: "critical-thinking",
            estimatedEffort: "12–16 hrs",
            outcomeBadge: "Logic Mastery",
          },
          {
            id: "ct-y1-test-ct",
            title: "Pass Critical Thinking Reflections Test (≥ 70%)",
            description:
              "Verify your analytical accuracy across real scenarios.",
            kind: "test",
            linkedTestId: "criticalThinking",
            estimatedEffort: "10 mins",
            outcomeBadge: "Verified Reasoning",
          },
          {
            id: "ct-y1-work-log",
            title: "Log Current Role & Key Decisions Owned",
            description:
              "Track initiatives analyzed and measurable outcomes delivered.",
            kind: "work-log",
            minWorkEntries: 1,
            estimatedEffort: "10 mins",
            outcomeBadge: "Decision Log",
          },
        ],
      },
      {
        stageId: "year-2",
        yearNumber: 2,
        districtName: "Builder Quarter",
        districtIcon: "layers-outline",
        title: "Systems Trade-Offs & Cross-Team Delivery",
        transitionLabel: "Junior → Mid-Level Ready Lead",
        focusSummary:
          "Navigate ambiguous multi-stakeholder constraints and align execution around measurable outcomes.",
        targetSkills: ["Stakeholder Alignment", "Risk Modeling", "KPI Frameworks"],
        accentColor: "#2563EB",
        softBg: "#EFF6FF",
        milestones: [
          {
            id: "ct-y2-challenge",
            title: "Win the City Water Crisis Simulation",
            description:
              "Balance budget, public trust, and long-term sustainability under pressure.",
            kind: "challenge",
            linkedChallengeId: "1",
            estimatedEffort: "30 mins",
            outcomeBadge: "Crisis Leader",
          },
          {
            id: "ct-y2-memo",
            title: "Write 3 Executive Decision Memos with Trade-Off Matrices",
            description:
              "Establish reputation for structured clarity in leadership reviews.",
            kind: "positioning",
            estimatedEffort: "Quarter 1–3",
            outcomeBadge: "Executive Clarity",
          },
        ],
      },
      {
        stageId: "year-3",
        yearNumber: 3,
        districtName: "Architecture Hub",
        districtIcon: "compass-outline",
        title: "Strategic Authority & Mentor Impact",
        transitionLabel: "Intermediate Lead → Verified Mentor",
        focusSummary:
          "Coach emerging professionals, lead high-impact initiatives, and codify playbooks as a Mentor.",
        targetSkills: ["Coaching", "Playbook Design", "Public Thought Leadership"],
        accentColor: "#059669",
        softBg: "#ECFDF5",
        milestones: [
          {
            id: "ct-y3-playbook",
            title: "Publish an Industry Playbook & Coach 2 Peers",
            description:
              "Turn repeatable workplace frameworks into visible thought leadership.",
            kind: "positioning",
            estimatedEffort: "Quarter 1–2",
            outcomeBadge: "Playbook Author",
          },
          {
            id: "ct-y3-kyc",
            title: "Complete Verified KYC for Mentor Status",
            description:
              "Verify your identity to teach and sell Leadership courses on Knowledge City.",
            kind: "kyc",
            estimatedEffort: "5 mins",
            outcomeBadge: "Mentor Ready",
          },
        ],
      },
    ],
  },
];

export function getCareerTrack(trackId?: string | null): CareerTrackDefinition {
  return (
    CAREER_TRACKS.find((t) => t.id === trackId) || CAREER_TRACKS[0]
  );
}

export function getDefaultCareerProfile(
  trackId: CareerTrackId = "frontend-engineering"
): CareerProfile {
  const track = getCareerTrack(trackId);
  return {
    trackId: track.id,
    currentRoleTitle: track.defaultCurrentRole,
    currentLevel: track.defaultCurrentLevel,
    targetRoleTitle: track.defaultTargetRole,
    targetLevel: track.defaultTargetLevel,
    targetYears: 3,
    positioningStatement: `Positioning from ${track.defaultCurrentRole} to ${track.defaultTargetRole} within 3 years through hands-on courses, verified proof-of-work, and measurable workplace impact.`,
    completedPathwayMilestones: [],
  };
}

export function parseDateToMonths(raw?: string): number | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/present|current|now/i.test(trimmed)) {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  // Support YYYY-MM or YYYY
  const ym = trimmed.match(/^(\d{4})(?:[-/](\d{1,2}))?/);
  if (ym) {
    const year = parseInt(ym[1], 10);
    const month = ym[2] ? Math.max(0, Math.min(11, parseInt(ym[2], 10) - 1)) : 0;
    return year * 12 + month;
  }
  const parsed = Date.parse(trimmed);
  if (!Number.isNaN(parsed)) {
    const d = new Date(parsed);
    return d.getFullYear() * 12 + d.getMonth();
  }
  return null;
}

export function calculateTotalWorkExperienceYears(
  entries?: WorkExperienceEntry[]
): number {
  if (!entries || entries.length === 0) return 0;
  let totalMonths = 0;
  for (const entry of entries) {
    const start = parseDateToMonths(entry.startDate);
    const end = entry.isCurrent
      ? parseDateToMonths("Present")
      : parseDateToMonths(entry.endDate || "Present");
    if (start !== null && end !== null && end >= start) {
      totalMonths += Math.max(1, end - start + 1);
    } else {
      totalMonths += 6; // reasonable fallback when user writes free-text duration
    }
  }
  return Math.round((totalMonths / 12) * 10) / 10;
}

export interface EvaluatedMilestone extends PathwayMilestone {
  completed: boolean;
  autoTracked: boolean;
  statusLabel: string;
}

export interface EvaluatedStage extends PathwayYearStage {
  milestones: EvaluatedMilestone[];
  completedCount: number;
  totalCount: number;
  progressPct: number;
  status: "completed" | "active" | "upcoming";
  matchedCourses: Course[];
}

export interface PathwayRank {
  title: "Explorer" | "Builder" | "Practitioner" | "Verified Mentor" | "Grand Mentor";
  subtitle: string;
  color: string;
  bg: string;
}

export function computePathwayProgress(
  user: Partial<UserType> | null | undefined,
  allCourses: Course[] = []
) {
  const profile: CareerProfile = user?.careerProfile
    ? {
        ...getDefaultCareerProfile(user.careerProfile.trackId),
        ...user.careerProfile,
        completedPathwayMilestones:
          user.careerProfile.completedPathwayMilestones || [],
      }
    : getDefaultCareerProfile("frontend-engineering");

  const track = getCareerTrack(profile.trackId);
  const completedCourses = user?.completedCourses || [];
  const passedTests = (user?.passedTests || []).filter(
    (t) => (t?.percentage ?? 0) >= 70
  );
  const completedChallenges = user?.completedChallenges || [];
  const workEntries = user?.workExperience || [];
  const manualCompleted = profile.completedPathwayMilestones || [];
  const isKycVerified = Boolean(
    user?.kycVerified || user?.kycVerification?.status === "verified"
  );

  let foundActive = false;

  const evaluatedStages: EvaluatedStage[] = track.stages.map((stage) => {
    const evaluatedMilestones: EvaluatedMilestone[] = stage.milestones.map(
      (m) => {
        let completed = false;
        let autoTracked = true;
        let statusLabel = "Pending";

        if (m.kind === "course" && m.linkedCourseId) {
          const testedOut = manualCompleted.includes(m.id);
          completed = completedCourses.includes(m.linkedCourseId) || testedOut;
          statusLabel = completedCourses.includes(m.linkedCourseId)
            ? "Course Completed"
            : testedOut
            ? "Tested Out (Diagnostic)"
            : "In Catalog";
        } else if (m.kind === "test" && m.linkedTestId) {
          const match = passedTests.find((t) => t.testId === m.linkedTestId);
          const testedOut = manualCompleted.includes(m.id);
          completed = Boolean(match) || testedOut;
          statusLabel = match
            ? `Passed (${match.percentage}%)`
            : testedOut
            ? "Tested Out (Diagnostic)"
            : "Need ≥ 70%";
        } else if (m.kind === "challenge") {
          const testedOut = manualCompleted.includes(m.id);
          completed =
            testedOut ||
            (m.linkedChallengeId
              ? completedChallenges.includes(m.linkedChallengeId) ||
                completedChallenges.length > 0
              : completedChallenges.length > 0);
          statusLabel = completed
            ? testedOut
              ? "Tested Out (Diagnostic)"
              : "Challenge Solved"
            : "Ready to Solve";
        } else if (m.kind === "work-log") {
          const minNeeded = m.minWorkEntries || 1;
          completed = workEntries.length >= minNeeded;
          statusLabel = completed
            ? `${workEntries.length} Role(s) Logged`
            : "Add Experience";
        } else if (m.kind === "kyc") {
          completed = isKycVerified;
          statusLabel = completed ? "KYC Verified" : "Verify Identity";
        } else {
          autoTracked = false;
          completed = manualCompleted.includes(m.id);
          statusLabel = completed ? "Completed" : "Tap to Mark Done";
        }

        return {
          ...m,
          completed,
          autoTracked,
          statusLabel,
        };
      }
    );

    const completedCount = evaluatedMilestones.filter((m) => m.completed).length;
    const totalCount = evaluatedMilestones.length;
    const progressPct =
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    let status: "completed" | "active" | "upcoming" = "upcoming";
    if (completedCount === totalCount && totalCount > 0) {
      status = "completed";
    } else if (!foundActive) {
      status = "active";
      foundActive = true;
    }

    // Match courses mapped to this track & stage (including Mentor-published courses!)
    const linkedIds = new Set(
      stage.milestones
        .map((m) => m.linkedCourseId)
        .filter((id): id is string => Boolean(id))
    );

    const matchedCourses = allCourses.filter((course) => {
      if (linkedIds.has(course.id)) return true;
      if (
        course.careerTrack === track.id &&
        course.targetCareerStage === stage.stageId
      ) {
        return true;
      }
      return false;
    });

    return {
      ...stage,
      milestones: evaluatedMilestones,
      completedCount,
      totalCount,
      progressPct,
      status,
      matchedCourses,
    };
  });

  const totalMilestones = evaluatedStages.reduce(
    (sum, s) => sum + s.totalCount,
    0
  );
  const completedMilestones = evaluatedStages.reduce(
    (sum, s) => sum + s.completedCount,
    0
  );
  const readinessPct =
    totalMilestones > 0
      ? Math.round((completedMilestones / totalMilestones) * 100)
      : 0;

  const activeStage =
    evaluatedStages.find((s) => s.status === "active") ||
    evaluatedStages[evaluatedStages.length - 1];

  const nextMilestone =
    activeStage?.milestones.find((m) => !m.completed) ||
    evaluatedStages.flatMap((s) => s.milestones).find((m) => !m.completed) ||
    null;

  const isMentor = Boolean(user?.isLoggedIn && user?.userType === "mentor");
  const mentorCourseCount = allCourses.filter(
    (c) => c.instructorId && user?.uniqueId && c.instructorId === user.uniqueId
  ).length;

  let rank: PathwayRank;
  if (isMentor && mentorCourseCount >= 2) {
    rank = {
      title: "Grand Mentor",
      subtitle: "Authoring courses & shaping career pathways",
      color: "#B45309",
      bg: "#FEF3C7",
    };
  } else if (isMentor) {
    rank = {
      title: "Verified Mentor",
      subtitle: "Certified professional creating & selling courses",
      color: "#047857",
      bg: "#D1FAE5",
    };
  } else if (readinessPct >= 65) {
    rank = {
      title: "Practitioner",
      subtitle: "Intermediate trajectory · Preparing for Mentor status",
      color: "#6D28D9",
      bg: "#EDE9FE",
    };
  } else if (readinessPct >= 25) {
    rank = {
      title: "Builder",
      subtitle: "Shipping real projects & building career momentum",
      color: "#1D4ED8",
      bg: "#DBEAFE",
    };
  } else {
    rank = {
      title: "Explorer",
      subtitle: "Laying foundations on your multi-year pathway",
      color: "#334155",
      bg: "#E2E8F0",
    };
  }

  const workYears = calculateTotalWorkExperienceYears(workEntries);

  return {
    profile,
    track,
    stages: evaluatedStages,
    activeStage,
    nextMilestone,
    readinessPct,
    completedMilestones,
    totalMilestones,
    rank,
    workYears,
  };
}
