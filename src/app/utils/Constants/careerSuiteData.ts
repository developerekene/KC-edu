import {
  CareerStageId,
  CareerTrackId,
} from "../TypesAndInterface/TypesAndInterface";

// ---------------------------------------------------------------------------
// 1. VERIFIED MENTORS FOR 1-ON-1 OFFICE HOURS & PORTFOLIO REVIEWS
// ---------------------------------------------------------------------------
export interface MentorDirectoryItem {
  id: string;
  name: string;
  initials: string;
  title: string;
  company: string;
  trackId: CareerTrackId;
  rating: number;
  sessionsCompleted: number;
  rateUsd: number;
  specialties: string[];
  bio: string;
  availableSlots: { dateLabel: string; timeSlot: string }[];
}

export const MENTOR_DIRECTORY: MentorDirectoryItem[] = [
  {
    id: "mentor-amara",
    name: "Amara Okafor",
    initials: "AO",
    title: "Staff Frontend Engineer",
    company: "PayStack Cloud",
    trackId: "frontend-engineering",
    rating: 4.9,
    sessionsCompleted: 142,
    rateUsd: 35,
    specialties: [
      "Intern → Intermediate Promotion Strategy",
      "React & TypeScript Architecture Review",
      "Frontend Portfolio & GitHub Audit",
    ],
    bio: "8+ years scaling design systems and web applications. Has coached 60+ intern and junior engineers into mid-level and senior roles.",
    availableSlots: [
      { dateLabel: "Tomorrow", timeSlot: "10:00 AM" },
      { dateLabel: "Thu", timeSlot: "2:30 PM" },
      { dateLabel: "Sat", timeSlot: "11:00 AM" },
    ],
  },
  {
    id: "mentor-daniel",
    name: "Daniel Chen",
    initials: "DC",
    title: "Principal Full-Stack Architect",
    company: "LinearScale Systems",
    trackId: "fullstack-engineering",
    rating: 4.8,
    sessionsCompleted: 98,
    rateUsd: 40,
    specialties: [
      "API & Database Design Mock Interview",
      "End-to-End Capstone Code Review",
      "System Design Trade-Off Coaching",
    ],
    bio: "Specializes in TypeScript, distributed APIs, and helping early-career developers ship production-grade full-stack services.",
    availableSlots: [
      { dateLabel: "Wed", timeSlot: "4:00 PM" },
      { dateLabel: "Fri", timeSlot: "1:00 PM" },
      { dateLabel: "Sat", timeSlot: "3:00 PM" },
    ],
  },
  {
    id: "mentor-sofia",
    name: "Sofia Alvarez",
    initials: "SA",
    title: "Lead Product Designer",
    company: "Forma Studio",
    trackId: "product-design",
    rating: 5.0,
    sessionsCompleted: 115,
    rateUsd: 30,
    specialties: [
      "UX Case Study Storytelling",
      "Design Systems & Accessibility Critique",
      "Design-to-Engineering Handoff",
    ],
    bio: "Guides interns and junior designers on turning visual projects into outcome-driven case studies that land intermediate offers.",
    availableSlots: [
      { dateLabel: "Tomorrow", timeSlot: "1:30 PM" },
      { dateLabel: "Fri", timeSlot: "10:30 AM" },
      { dateLabel: "Mon", timeSlot: "5:00 PM" },
    ],
  },
  {
    id: "mentor-kwame",
    name: "Kwame Mensah",
    initials: "KM",
    title: "VP of Product Strategy & Leadership",
    company: "Meridian Civic Tech",
    trackId: "critical-thinking-leadership",
    rating: 4.9,
    sessionsCompleted: 84,
    rateUsd: 45,
    specialties: [
      "Executive Communication & RFC Writing",
      "Structured Decision Frameworks",
      "Career Positioning & Mentor Readiness",
    ],
    bio: "Helps technical professionals elevate from individual contributors to high-trust team leads and verified Knowledge City Mentors.",
    availableSlots: [
      { dateLabel: "Thu", timeSlot: "11:00 AM" },
      { dateLabel: "Sat", timeSlot: "9:30 AM" },
      { dateLabel: "Tue", timeSlot: "6:00 PM" },
    ],
  },
];

// ---------------------------------------------------------------------------
// 2. QUARTERLY PROMOTION RUBRIC DIMENSIONS
// ---------------------------------------------------------------------------
export interface RubricDimension {
  id: string;
  label: string;
  description: string;
  gapAction: string;
}

export const PROMOTION_RUBRIC_DIMENSIONS: RubricDimension[] = [
  {
    id: "technicalExecution",
    label: "Technical Execution & Speed",
    description: "Delivering reliable features and bug fixes independently with minimal rework.",
    gapAction: "Complete 2 timed coding labs and ship 1 end-to-end feature independently this quarter.",
  },
  {
    id: "architectureScope",
    label: "Architecture & System Thinking",
    description: "Breaking ambiguous requirements into clean, modular components and data flows.",
    gapAction: "Author a 1-page technical design doc (RFC) before writing code on your next project.",
  },
  {
    id: "qualityTesting",
    label: "Quality, Accessibility & Testing",
    description: "Writing edge-case tests, accessible markup, and proactive performance checks.",
    gapAction: "Pass Reflections tests (≥ 70%) and add automated unit tests to your capstone project.",
  },
  {
    id: "impactMetrics",
    label: "Measurable Workplace Impact",
    description: "Tracking concrete metrics (load time, conversion, reliability) in your work history.",
    gapAction: "Update Work Experience with 2 quantified impact bullets (e.g., % speedup or error reduction).",
  },
  {
    id: "visibilityMentorship",
    label: "Positioning, Visibility & Mentorship",
    description: "Sharing clear documentation, giving helpful PR reviews, and guiding newer learners.",
    gapAction: "Join an Accountability Cohort, share 2 technical takeaways, and book a Mentor portfolio review.",
  },
];

// ---------------------------------------------------------------------------
// 3. ADAPTIVE DIAGNOSTIC QUESTIONS PER TRACK
// ---------------------------------------------------------------------------
export interface DiagnosticQuestion {
  id: string;
  skillArea: string;
  question: string;
  options: string[];
  correctIndex: number;
  stageWeight: CareerStageId;
}

export const DIAGNOSTIC_BANKS: Record<CareerTrackId, DiagnosticQuestion[]> = {
  "frontend-engineering": [
    {
      id: "diag-fe-1",
      skillArea: "HTML & Accessibility",
      question: "Which HTML element provides the clearest semantic landmark for primary page navigation?",
      options: ["<div class='nav'>", "<nav>", "<section>", "<aside>"],
      correctIndex: 1,
      stageWeight: "year-1",
    },
    {
      id: "diag-fe-2",
      skillArea: "CSS & Layout",
      question: "When should CSS Grid be preferred over Flexbox?",
      options: [
        "Only for coloring buttons",
        "When aligning items simultaneously in two dimensions (rows and columns)",
        "Only for mobile devices",
        "When you don't want responsive behavior",
      ],
      correctIndex: 1,
      stageWeight: "year-1",
    },
    {
      id: "diag-fe-3",
      skillArea: "JavaScript Core",
      question: "What does strict equality (===) check that loose equality (==) does not?",
      options: [
        "Only object references",
        "Both value and data type without implicit coercion",
        "Whether variables are declared with var",
        "Only numeric values",
      ],
      correctIndex: 1,
      stageWeight: "year-1",
    },
    {
      id: "diag-fe-4",
      skillArea: "DOM & Events",
      question: "Why is event delegation on a parent container often preferred for long dynamic lists?",
      options: [
        "It disables keyboard navigation",
        "It attaches one listener instead of hundreds and handles dynamically added rows automatically",
        "It prevents CSS from loading",
        "It replaces the need for functions",
      ],
      correctIndex: 1,
      stageWeight: "year-2",
    },
    {
      id: "diag-fe-5",
      skillArea: "Architecture & State",
      question: "In modern component architecture, what is the main benefit of lifting shared state to the closest common parent?",
      options: [
        "It guarantees a single source of truth so sibling components stay synchronized",
        "It removes all props",
        "It makes every component global",
        "It prevents TypeScript checks",
      ],
      correctIndex: 0,
      stageWeight: "year-2",
    },
    {
      id: "diag-fe-6",
      skillArea: "Performance & Positioning",
      question: "Which metric best measures how quickly the largest visible hero element renders for a user?",
      options: [
        "LCP (Largest Contentful Paint)",
        "DNS TTL",
        "CSS Specificity",
        "LocalStorage quota",
      ],
      correctIndex: 0,
      stageWeight: "year-3",
    },
  ],
  "fullstack-engineering": [
    {
      id: "diag-fs-1",
      skillArea: "Web & HTTP",
      question: "Which HTTP status code indicates a resource was successfully created on the server?",
      options: ["200 OK", "201 Created", "302 Found", "403 Forbidden"],
      correctIndex: 1,
      stageWeight: "year-1",
    },
    {
      id: "diag-fs-2",
      skillArea: "JavaScript Core",
      question: "Which array method returns a new array containing only items that satisfy a predicate?",
      options: ["map()", "forEach()", "filter()", "push()"],
      correctIndex: 2,
      stageWeight: "year-1",
    },
    {
      id: "diag-fs-3",
      skillArea: "Security & APIs",
      question: "What is the primary purpose of parameterized database queries?",
      options: [
        "Preventing SQL injection by separating query structure from untrusted input",
        "Increasing JSON payload sizes",
        "Removing authentication tokens",
        "Disabling database indexes",
      ],
      correctIndex: 0,
      stageWeight: "year-2",
    },
    {
      id: "diag-fs-4",
      skillArea: "System Reliability",
      question: "Why should an API endpoint be designed as idempotent for payment retries?",
      options: [
        "So retrying the same request after a network timeout does not double-charge the customer",
        "So it skips validation",
        "So it returns random results",
        "To avoid HTTPS",
      ],
      correctIndex: 0,
      stageWeight: "year-3",
    },
  ],
  "product-design": [
    {
      id: "diag-pd-1",
      skillArea: "Accessibility",
      question: "Why is sufficient color contrast (WCAG AA 4.5:1 for normal text) critical in product UI?",
      options: [
        "It ensures readability for users with low vision and in bright glare conditions",
        "It increases image file size",
        "It only matters in dark mode",
        "It replaces clear typography",
      ],
      correctIndex: 0,
      stageWeight: "year-1",
    },
    {
      id: "diag-pd-2",
      skillArea: "Design Systems",
      question: "What is the main advantage of semantic design tokens (e.g., color.surface.primary) over raw hex codes?",
      options: [
        "Consistent theming, faster engineering handoff, and safer global visual updates",
        "They disable responsive CSS",
        "They prevent Figma prototyping",
        "They eliminate user testing",
      ],
      correctIndex: 0,
      stageWeight: "year-2",
    },
    {
      id: "diag-pd-3",
      skillArea: "Research & Strategy",
      question: "What separates an intermediate product designer's case study from a beginner portfolio?",
      options: [
        "Explaining user problem discovery, trade-offs tested, and measurable business/user outcomes",
        "Using the most gradients possible",
        "Hiding early wireframes",
        "Avoiding engineering constraints",
      ],
      correctIndex: 0,
      stageWeight: "year-3",
    },
  ],
  "critical-thinking-leadership": [
    {
      id: "diag-ct-1",
      skillArea: "Logical Reasoning",
      question: "What makes a deductive argument valid?",
      options: [
        "Its conclusion necessarily follows if its premises are true",
        "It uses emotional stories",
        "Most people agree with it",
        "It is repeated three times",
      ],
      correctIndex: 0,
      stageWeight: "year-1",
    },
    {
      id: "diag-ct-2",
      skillArea: "Bias Detection",
      question: "Which cognitive bias causes teams to keep investing in a failing feature solely because of past effort spent?",
      options: [
        "Sunk Cost Fallacy",
        "Availability Heuristic",
        "Halo Effect",
        "Recency Bias",
      ],
      correctIndex: 0,
      stageWeight: "year-2",
    },
    {
      id: "diag-ct-3",
      skillArea: "Decision Frameworks",
      question: "Why should a team define weighted decision criteria before comparing competing proposals?",
      options: [
        "To prevent post-hoc rationalization and align stakeholders around objective priorities",
        "To slow down every meeting",
        "To ignore budget constraints",
        "To avoid writing documentation",
      ],
      correctIndex: 0,
      stageWeight: "year-3",
    },
  ],
};

// ---------------------------------------------------------------------------
// 4. REAL-WORLD CAPSTONE PROJECTS PER TRACK & STAGE
// ---------------------------------------------------------------------------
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
    title: "Year 1 Capstone: Accessible Multi-Page Product Landing & Interactive Filter",
    brief:
      "Build and deploy a responsive, WCAG-compliant web application with semantic HTML, CSS Grid/Flexbox, and vanilla JavaScript search/filter state.",
    deliverables: [
      "Live deployed URL or public GitHub repository",
      "Zero layout overflow across 375px mobile & 1280px desktop",
      "README documenting layout decisions & accessibility checks",
    ],
    rubricCriteria: [
      "Semantic HTML & Accessibility",
      "Responsive CSS Architecture",
      "JavaScript State & Interactivity",
      "Documentation & Positioning",
    ],
  },
  {
    id: "cap-fe-y2",
    trackId: "frontend-engineering",
    stageId: "year-2",
    title: "Year 2 Capstone: Production Component Library & Data Dashboard",
    brief:
      "Architect a typed React/TypeScript dashboard featuring reusable UI primitives, error boundaries, loading skeletons, and automated unit tests.",
    deliverables: [
      "Repository with TypeScript strict mode & modular components",
      "Unit test coverage on core state logic",
      "Performance audit summary (before/after render optimization)",
    ],
    rubricCriteria: [
      "Component Modularity & Types",
      "State & Async Error Handling",
      "Testing & Performance",
      "Engineering Case Study Clarity",
    ],
  },
  {
    id: "cap-fe-y3",
    trackId: "frontend-engineering",
    stageId: "year-3",
    title: "Year 3 Capstone: Frontend Architecture RFC & Mentorship Playbook",
    brief:
      "Write a production-grade Architecture RFC proposing a scalable design-system or micro-frontend migration, plus a teaching guide for junior engineers.",
    deliverables: [
      "Structured RFC with weighted trade-off matrix & rollback plan",
      "Reference prototype demonstrating key architectural pattern",
      "Peer/junior review rubric ready for Mentor Studio",
    ],
    rubricCriteria: [
      "Architectural Trade-Off Rigor",
      "Scalability & Risk Mitigation",
      "Executive Communication",
      "Mentorship & Teaching Readiness",
    ],
  },
  {
    id: "cap-fs-y1",
    trackId: "fullstack-engineering",
    stageId: "year-1",
    title: "Year 1 Capstone: Authenticated Full-Stack Task & Resource API",
    brief:
      "Ship a full-stack application with clean REST endpoints, input validation, persistent database records, and responsive frontend views.",
    deliverables: [
      "Working deployed app or GitHub repo with setup docs",
      "Validated CRUD API + error handling",
      "Architecture diagram & data schema notes",
    ],
    rubricCriteria: [
      "API & Schema Design",
      "Frontend Integration",
      "Validation & Error Handling",
      "Deployment & Docs",
    ],
  },
  {
    id: "cap-pd-y1",
    trackId: "product-design",
    stageId: "year-1",
    title: "Year 1 Capstone: End-to-End Mobile Onboarding Redesign Case Study",
    brief:
      "Research user drop-off points, prototype an accessible onboarding flow, validate with 5 users, and present quantified usability improvements.",
    deliverables: [
      "Interactive prototype link",
      "Before/after usability metrics & research synthesis",
      "Accessible color & typography token sheet",
    ],
    rubricCriteria: [
      "Problem Framing & Research",
      "Visual Hierarchy & Accessibility",
      "Iteration & Usability Proof",
      "Case Study Storytelling",
    ],
  },
  {
    id: "cap-ct-y1",
    trackId: "critical-thinking-leadership",
    stageId: "year-1",
    title: "Year 1 Capstone: Executive Decision Memo & Trade-Off Matrix",
    brief:
      "Analyze a complex real-world organizational dilemma using root-cause analysis, bias checks, and a weighted decision framework.",
    deliverables: [
      "2-page structured executive brief",
      "Weighted criteria comparison across 3 options",
      "Risk mitigation & measurable 90-day success KPIs",
    ],
    rubricCriteria: [
      "Problem Definition & Root Cause",
      "Evidence Quality & Bias Audit",
      "Decision Matrix Rigor",
      "Clarity & Actionability",
    ],
  },
];

// ---------------------------------------------------------------------------
// 5. INTERACTIVE CODING SANDBOX LABS WITH AUTOMATED TEST CASES
// ---------------------------------------------------------------------------
export interface SandboxTestCase {
  name: string;
  args: any[];
  expected: any;
}

export interface CodingSandboxLab {
  id: string;
  title: string;
  difficulty: "Year 1" | "Year 2" | "Year 3";
  trackId: CareerTrackId;
  skills: string[];
  description: string;
  functionName: string;
  starterCode: string;
  hint: string;
  solutionCode: string;
  tests: SandboxTestCase[];
}

export const CODING_SANDBOX_LABS: CodingSandboxLab[] = [
  {
    id: "lab-breakpoint",
    title: "Responsive Breakpoint Classifier",
    difficulty: "Year 1",
    trackId: "frontend-engineering",
    skills: ["JavaScript", "Conditionals", "Responsive UI"],
    description:
      'Write a function classifyViewport(width) that returns "mobile" if width < 640, "tablet" if width >= 640 and width < 1024, and "desktop" if width >= 1024.',
    functionName: "classifyViewport",
    starterCode: `function classifyViewport(width) {
  // Return "mobile", "tablet", or "desktop"
  if (width < 640) return "mobile";
  return "desktop";
}`,
    hint: 'Add an explicit check: if (width < 1024) return "tablet"; right after the mobile check.',
    solutionCode: `function classifyViewport(width) {
  if (width < 640) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}`,
    tests: [
      { name: "375px is mobile", args: [375], expected: "mobile" },
      { name: "640px is tablet", args: [640], expected: "tablet" },
      { name: "900px is tablet", args: [900], expected: "tablet" },
      { name: "1280px is desktop", args: [1280], expected: "desktop" },
    ],
  },
  {
    id: "lab-readiness",
    title: "Career Readiness Percentage Calculator",
    difficulty: "Year 1",
    trackId: "frontend-engineering",
    skills: ["Arrays", "Filter", "Math Rounding"],
    description:
      "Write calculateReadiness(milestones) where milestones is an array of booleans (true = completed). Return the rounded integer percentage (0 to 100). Return 0 for an empty array.",
    functionName: "calculateReadiness",
    starterCode: `function calculateReadiness(milestones) {
  if (!milestones || milestones.length === 0) return 0;
  // Count completed (true) items and return Math.round((done / total) * 100)
  return 0;
}`,
    hint: "Use milestones.filter(Boolean).length divided by milestones.length, multiplied by 100, then Math.round(...).",
    solutionCode: `function calculateReadiness(milestones) {
  if (!milestones || milestones.length === 0) return 0;
  const done = milestones.filter(Boolean).length;
  return Math.round((done / milestones.length) * 100);
}`,
    tests: [
      { name: "Empty list returns 0", args: [[]], expected: 0 },
      { name: "2 of 4 returns 50", args: [[true, false, true, false]], expected: 50 },
      { name: "2 of 3 rounds to 67", args: [[true, true, false]], expected: 67 },
      { name: "All complete returns 100", args: [[true, true, true]], expected: 100 },
    ],
  },
  {
    id: "lab-mentor-revenue",
    title: "Mentor Net Payout Calculator",
    difficulty: "Year 2",
    trackId: "fullstack-engineering",
    skills: ["Array Reduce", "Objects", "Business Logic"],
    description:
      "Write computeMentorNet(courses) where each course has { price, sales }. Compute total gross revenue, deduct a 15% platform fee, and return the net payout rounded to 2 decimal places.",
    functionName: "computeMentorNet",
    starterCode: `function computeMentorNet(courses) {
  // Each course is { price: number, sales: number }
  // Net payout = gross * 0.85, rounded to 2 decimals
  return 0;
}`,
    hint: "Sum price * sales with reduce, multiply by 0.85, and wrap with Math.round(val * 100) / 100.",
    solutionCode: `function computeMentorNet(courses) {
  const gross = courses.reduce((sum, c) => sum + c.price * c.sales, 0);
  return Math.round(gross * 0.85 * 100) / 100;
}`,
    tests: [
      {
        name: "Single paid course",
        args: [[{ price: 20, sales: 5 }]],
        expected: 85,
      },
      {
        name: "Multiple courses mixed free & paid",
        args: [[{ price: 0, sales: 12 }, { price: 40, sales: 3 }]],
        expected: 102,
      },
      {
        name: "Empty catalog returns 0",
        args: [[]],
        expected: 0,
      },
    ],
  },
  {
    id: "lab-decision-matrix",
    title: "Weighted Decision Matrix Scorer",
    difficulty: "Year 3",
    trackId: "critical-thinking-leadership",
    skills: ["Systems Thinking", "Weighted Scoring", "ES6+"],
    description:
      "Write pickBestOption(options) where each option is { name, impact, effort } (1–10). Score = impact * 2 - effort. Return the name of the highest-scoring option.",
    functionName: "pickBestOption",
    starterCode: `function pickBestOption(options) {
  // Score each option: impact * 2 - effort
  // Return the winning option's name
  return "";
}`,
    hint: "Track bestOption and bestScore in a loop (or reduce) comparing o.impact * 2 - o.effort.",
    solutionCode: `function pickBestOption(options) {
  let best = options[0];
  for (const opt of options) {
    const score = opt.impact * 2 - opt.effort;
    const bestScore = best.impact * 2 - best.effort;
    if (score > bestScore) best = opt;
  }
  return best.name;
}`,
    tests: [
      {
        name: "Picks highest weighted value",
        args: [
          [
            { name: "Quick Patch", impact: 4, effort: 2 },
            { name: "Design System", impact: 9, effort: 6 },
            { name: "Full Rewrite", impact: 8, effort: 10 },
          ],
        ],
        expected: "Design System",
      },
      {
        name: "Handles tie by preserving first option",
        args: [
          [
            { name: "Option A", impact: 7, effort: 4 },
            { name: "Option B", impact: 6, effort: 2 },
          ],
        ],
        expected: "Option A",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// 6. ACCOUNTABILITY COHORTS & STUDY GUILDS
// ---------------------------------------------------------------------------
export interface StudyCohortDefinition {
  id: string;
  name: string;
  trackId: CareerTrackId;
  stageLabel: string;
  memberCount: number;
  weeklyTheme: string;
  sprints: { id: string; label: string; points: number }[];
  leaderboard: { name: string; streakDays: number; xp: number }[];
  seedPosts: { id: string; author: string; role: string; message: string; createdAt: string }[];
}

export const STUDY_COHORTS: StudyCohortDefinition[] = [
  {
    id: "cohort-fe-y1",
    name: "Year 1 Frontend Builders Guild",
    trackId: "frontend-engineering",
    stageLabel: "Intern → Junior",
    memberCount: 184,
    weeklyTheme: "Semantic HTML, Flexbox/Grid Layouts & JS DOM Drills",
    sprints: [
      { id: "sp-fe1-1", label: "Finish 2 course modules this week", points: 100 },
      { id: "sp-fe1-2", label: "Pass 1 Coding Sandbox lab with 100% tests", points: 150 },
      { id: "sp-fe1-3", label: "Share 1 portfolio progress update in guild", points: 75 },
    ],
    leaderboard: [
      { name: "Tobi A.", streakDays: 14, xp: 1420 },
      { name: "Maya L.", streakDays: 11, xp: 1290 },
      { name: "Chidi E.", streakDays: 9, xp: 1110 },
    ],
    seedPosts: [
      {
        id: "seed-1",
        author: "Tobi A.",
        role: "Intern Frontend · Year 1",
        message: "Just passed the Responsive Breakpoint lab and updated my portfolio README with mobile screenshots!",
        createdAt: "2h ago",
      },
      {
        id: "seed-2",
        author: "Maya L.",
        role: "Junior Frontend · Year 1",
        message: "Anyone pairing on the CSS Reflections test tonight? Aiming for ≥ 85%.",
        createdAt: "5h ago",
      },
    ],
  },
  {
    id: "cohort-fe-y2",
    name: "Year 2 Architecture & TypeScript Squad",
    trackId: "frontend-engineering",
    stageLabel: "Junior → Intermediate",
    memberCount: 112,
    weeklyTheme: "Component State Patterns, Testing & Core Web Vitals",
    sprints: [
      { id: "sp-fe2-1", label: "Log 1 quantified performance metric at work", points: 150 },
      { id: "sp-fe2-2", label: "Complete Year 2 Capstone architecture draft", points: 200 },
      { id: "sp-fe2-3", label: "Review a peer's PR or capstone link", points: 100 },
    ],
    leaderboard: [
      { name: "Elena R.", streakDays: 19, xp: 2180 },
      { name: "Samir K.", streakDays: 15, xp: 1940 },
      { name: "Ngozi O.", streakDays: 12, xp: 1760 },
    ],
    seedPosts: [
      {
        id: "seed-3",
        author: "Elena R.",
        role: "Frontend Engineer · Year 2",
        message: "Cut our checkout bundle by 24% using route-level code splitting—logged it in my Work Experience timeline.",
        createdAt: "3h ago",
      },
    ],
  },
  {
    id: "cohort-mentor-summit",
    name: "Year 3 Systems & Grand Mentor Circle",
    trackId: "critical-thinking-leadership",
    stageLabel: "Intermediate → Mentor",
    memberCount: 64,
    weeklyTheme: "RFC Writing, Bias-Free Trade-Offs & Course Creation",
    sprints: [
      { id: "sp-m3-1", label: "Complete Critical Thinking Reflections (≥ 70%)", points: 150 },
      { id: "sp-m3-2", label: "Outline a 3-minute Mentor pitch script", points: 150 },
      { id: "sp-m3-3", label: "Complete Quarterly Promotion Check-In", points: 100 },
    ],
    leaderboard: [
      { name: "David N.", streakDays: 24, xp: 3120 },
      { name: "Priya S.", streakDays: 18, xp: 2890 },
    ],
    seedPosts: [
      {
        id: "seed-4",
        author: "David N.",
        role: "Senior Engineer · Mentor Candidate",
        message: "Drafting my first Year 2 React Architecture course for Knowledge City—happy to swap pitch video feedback!",
        createdAt: "1d ago",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// 7. SAMPLE JOB DESCRIPTIONS & SKILL EXTRACTION TAXONOMY FOR JOB GAP MATCHER
// ---------------------------------------------------------------------------
export const SAMPLE_JOB_DESCRIPTIONS = [
  {
    id: "jd-fe-mid",
    title: "Intermediate Frontend Engineer",
    company: "NovaPay Fintech",
    text: "We are hiring an Intermediate Frontend Engineer with strong HTML5, CSS Grid, Flexbox, JavaScript ES6+, TypeScript, React, Accessibility, Git, Automated Testing, Web Performance, API Integration, and Critical Thinking for architectural trade-offs.",
  },
  {
    id: "jd-fs-jr",
    title: "Junior Full-Stack Developer",
    company: "CloudLedger",
    text: "Looking for a Full-Stack Developer skilled in HTML, CSS, JavaScript, Node.js, REST APIs, Database Design, Authentication, Git, Testing, and Problem Solving.",
  },
  {
    id: "jd-pd-mid",
    title: "Intermediate Product Designer",
    company: "Forma Labs",
    text: "Seeking a Product Designer experienced in UI Systems, Design Systems, Accessibility, Prototyping, Usability Testing, HTML & CSS Literacy, Critical Thinking, and Product Strategy.",
  },
];

export const SKILL_TAXONOMY: { label: string; patterns: string[]; courseId?: string }[] = [
  { label: "Semantic HTML5", patterns: ["html", "html5", "semantic"], courseId: "html-css" },
  { label: "CSS Grid & Flexbox", patterns: ["css", "flexbox", "grid", "responsive"], courseId: "html-css" },
  { label: "Accessibility (WCAG)", patterns: ["accessibility", "wcag", "a11y"], courseId: "html-css" },
  { label: "JavaScript ES6+", patterns: ["javascript", "es6", "dom", "js"], courseId: "javascript" },
  { label: "TypeScript", patterns: ["typescript", "ts"], courseId: "javascript" },
  { label: "React / Component Architecture", patterns: ["react", "component", "hooks", "frontend"], courseId: "javascript" },
  { label: "API Integration & REST", patterns: ["api", "rest", "http", "json", "node"], courseId: "javascript" },
  { label: "Automated Testing", patterns: ["testing", "unit test", "jest", "qa"], courseId: "javascript" },
  { label: "Web Performance", patterns: ["performance", "vitals", "optimization"], courseId: "html-css" },
  { label: "Git & Code Reviews", patterns: ["git", "github", "code review", "pr"], courseId: "javascript" },
  { label: "Database & Auth", patterns: ["database", "sql", "firestore", "auth", "authentication"], courseId: "javascript" },
  { label: "Design Systems & UI", patterns: ["design system", "ui", "ux", "prototyping", "usability"], courseId: "html-css" },
  { label: "Critical Thinking & Architecture", patterns: ["critical thinking", "trade-off", "architecture", "problem solving", "strategy", "leadership"], courseId: "critical-thinking" },
];
