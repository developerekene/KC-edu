export type VideoLibrary = {
  [courseKey: string]: {
    [moduleKey: string]: string[]; // array of YouTube video IDs per topic
  };
};

export const VIDEO_LIBRARY: VideoLibrary = {
  html: {
    "getting-started": [
      "ok-plXXHlWw", // What is HTML?
      "hJHvdBlSxug", // How the web works
      "ZEZOrZLLoW0", // HTML Document structure
      "UTuW-7D7Z9M", // HTML Editors & Development Tools
      "-USAeFpVf_A", // Creating Your First HTML Page
    ],
    "core-elements": [
      "YPzFPoqwTmI", // HTML elements Explained
      "DuIr0whfFRA", // HTML Attributes & Best Practices
      "UfaDJ8QyBSM", // Headings & Content Hierarchy
      "Crh63Zed0YA", // Paragraphs & Text Flow
      "cTPzNDwxugQ", // Text Formatting & Emphasis
      "wI40AxTfbho", // Quotations & Citations
    ],
    "styling-&-media": [
      "MaLSXxwlYno", // Inline styles and when to avoid them
      "DviCC1ofgq8", // HTML Colors & Visual Meaning
      "DiSvq5SgLMI", // Links & Navigation
      "IdgeA0KanBI", // Image & Media Embedding
      "8ELxvmNm5WA", // Image Accessibilty (alt text & SEO)
    ],
    "lists,-tables-&-forms": [
      "qiT-ol-VRW0", // Ordered & Unordered Lists
      "6uA_Nc4UDS4", // Tables for structured data
      "O14Wb3N4wDQ", // Forms & User input
      "hbPly-L02n8", // HTML input Types
      "Mt-e0DpxGXE", // Form labels, validation & Accessibility
    ],
  },

  css: {
    "css-fundamentals": [
      "yfoY53QXEnI", // What is CSS
      "uyew1a8ToHQ", // CSS Syntax & Rules
      "1h5StQJ8hww", // Selectors & Targeting Elements
      "JYKizzvy1yc", // Specificity & Cascade
      "-cW1Ud36lcw", // CSS Comments & Organization
    ],
    "visual-styling": [
      "4Ypuns-Jq20", // Color Theory & Usage
      "cWgb42tUYPA", // Backgrounds & Gradients
      "8SeFSmvx3AA", // Border & Shadows
      "EhbZGV2dqZ4", // Margins & Padding
      "Y5TYDo9Qcv4", // Text Styling
      "GTIblRyol3Q", // Fonts & Readability
    ],
    "layout-systems": [
      "rIO5326FgPE", // CSS Box Model
      "9T8uxp5hQ60", // Dispay Property
      "7ZXsPj43heo", // Positioning Elements
      "phWxA89Dy94", // Flexbox Layout System
      "8p0OblRuhd0", // CSS Grid Layout
    ],
    "responsive-design": [
      "n9yI6fjkrfE", // Media queries
      "N5wpD9Ov_To", // Responsive Units (%, rem, vh,vw)
      "p3k_IrXLNRc", // Mobile First Design Principles
    ],
  },

  javascript: {
    "programming-basics": [
      "upDLs1sn7g4", // What is JavaScript
      "XgSjoHgy3Rk", // Variables & Constants
      "fD0t_DKREbE", // JavaScript Data Types
      "mesu75PTDC8", // Operators & Expressions
      "hYmMBiw720w", // Comments & Code Readability
    ],
    "control-flow": [
      "IsG4Xd6LlsM", // Conditional Statements (if/else)
      "s9wW2PpJsmQ", // Loops (for, while, do-while)
      "-L41L0IZuv4", // Logical Operators
    ],
    "functions-&-data": [
      "N8ap4k_1QEQ", // Functions & Reusability
      "e-_mDyqm2oU", // Parameters & Return Values
      "oigfaZ5ApsM", // Arrays & Collections
      "rLPwCAqyCAE", // Objects & Data Modeling
    ],
    "interactivity-&-dom": [
      "XF1_MlZ5l6M", // Events & Event Listeners
      "VW8kNAous88", // DOM Selection Methods
      "y17RuWkWdn8", // DOM Manipulation
      "cFTFtuEQ-10", // Basic Error Handling
      "NCwa_xi0Uuc", // Introduction to ES6 Features
    ],
  },

  "critical-thinking": {
    "foundations-of-critical-thinking": [
      "-eEBuqwY-nE", // What is Critical Thinking?
      "BB9-csCiooU", // Thinking vs. Reacting
      "AmAbX3PxhGs", // Questions That Drive Thinking
      "TQcqjN1lZi0", // Clarity, Accuracy & Relevance
      "TY-DzKMRekc", // Intellectual Curiosity
    ],
    "logic-&-reasoning": [
      "NUetb_Tsz2E", // Arguments & Conclusions
      "jX3OXwpEpl8", // Deductive vs. Inductive Reasoning
      "U-_f8RQIIiw", // Cause vs. Correlation
      "vwjXF-KFpXU", // Recognizing Weak Arguments
    ],
    "biases-&-logical-fallacies": [
      "vKB0RCyICKE", // Cognitive Biases
      "o7T3wDcFpGI", // Emotional Reasoning
      "L1kbrlZRDvU", // Common Logical Fallacies
      "L1kbrlZRDvU", // Social Influence & Groupthink
    ],
    "problem-solving-&-decision-making": [
      "NKEhdsnKKHs", // Defining the Real Problem
      "RB7odSPMSXA", // Evaluating Evidence
      "Unzc731iCUY", // Weighing Options & Trade-Offs
      "Unzc731iCUY", // Decision-Making Frameworks
      "Unzc731iCUY", // Reflecting & Learning from Outcomes
    ],
  },

  "python-&-backend": {
    "python-core-foundations": [
      "kqtD5dpn9C8", // Python Syntax & Execution Model
      "W8KRzm-HUcc", // Lists, Dictionaries & Sets
      "NIWwJbo-9_8", // Error Handling & Modular Services
    ],
    "restful-api-architecture": [
      "-MTSQjw5DrM", // HTTP Methods & Resource Naming
      "0sOvCWFmrtA", // Request Validation & Serialization
      "iN84S-33p0s", // Async Workflows & Background Jobs
    ],
    "databases-&-data-modeling": [
      "ztHopE5Wnpc", // Relational Schemas & Foreign Keys
      "HubezeeeUs4", // Indexing & Query Performance
      "P80JsXtmcS8", // Transactions & Safe Migrations
    ],
    "authentication,-security-&-deployment": [
      "7Q17ubqLfaM", // Authentication & Role-Based Access
      "cHYq1MRoyI0", // Automated API Testing
      "1xo-0gCVhTU", // Environment Config & Production Readiness
    ],
  },

  "ui/ux-product-design": {
    "ux-research-&-problem-framing": [
      "c9Wg6Cb_YlU", // Problem Discovery & User Interviews
      "Ovj4hFxko7c", // User Flows & Information Architecture
      "qpH7-KFWZRI", // Wireframing & Rapid Iteration
    ],
    "visual-hierarchy-&-ui-craft": [
      "agbh1wbfJt8", // Typography Scale & Readability
      "9ElrcTtAxzA", // 8pt Spacing Grid & Layout Balance
      "eXcKOqviLE0", // Color Systems & Accessibility (WCAG)
    ],
    "design-systems-&-component-tokens": [
      "wc5krC28ynQ", // Semantic Design Tokens
      "FTFaQWZBqQ8", // Component States & Micro-Interactions
      "1pW_sk-2y40", // Engineering Handoff & Collaboration
    ],
    "usability-testing-&-case-study-positioning": [
      "0YL0xoSmyZI", // Moderated Usability Testing
      "nC1fF6R4l9k", // Measuring Product & UX Impact
      "3K3_bI2n2xU", // Crafting Standout UX Case Studies
    ],
  },

  "data-analytics-&-sql": {
    "sql-querying-essentials": [
      "HXV3zeQKqGY", // SELECT, WHERE & Filtering Logic
      "7S_tz1z_5bA", // Aggregations, GROUP BY & HAVING
      "zsjvFFKOm3c", // Data Cleaning & CASE Expressions
    ],
    "joins,-ctes-&-multi-table-analysis": [
      "9yeOJ0ZMUYw", // INNER, LEFT & Anti-Joins
      "K1WeoKxLZ5o", // Common Table Expressions (CTEs)
      "Ww71knvhQ-s", // Window Functions for Rankings & Trends
    ],
    "product-metrics,-funnels-&-cohorts": [
      "r-uOLxNrNk8", // Conversion Funnel Analysis
      "ua-CiDNNj30", // Cohort Retention & Engagement
      "zFMgpxG-chM", // A/B Experimentation Basics
    ],
    "dashboards-&-executive-data-storytelling": [
      "N6BghzuFLIg", // Choosing the Right Visual Chart
      "8EMW7io4rSI", // Writing Crisp Executive Summaries
      "GPVsHOlRBBI", // Data Quality & Metric Governance
    ],
  },

  "cloud-&-devops": {
    "linux,-cli-&-git-workflows": [
      "ZtqBQ68cfJc", // Essential Linux Server Commands
      "RGOj5yH7evk", // Git Branching & Code Review Discipline
      "iYM2zFP3Zn0", // Networking, DNS & HTTPS Essentials
    ],
    "containers-&-docker-packaging": [
      "Gjnup-PuquQ", // Why Containers Solve 'Works on My Machine'
      "3c-iBn73dDE", // Multi-Stage Dockerfiles & Security
      "HG6yIjZapSA", // Local Multi-Service Stacks
    ],
    "ci/cd-pipelines-&-automated-releases": [
      "scEDHsr3APg", // Continuous Integration Quality Gates
      "Awv2G1_e9iM", // Zero-Downtime Deployment Strategies
      "l5k1ai_GBDE", // Infrastructure as Code (IaC)
    ],
    "cloud-architecture-&-observability": [
      "M988_fsOSWo", // Autoscaling, Caching & CDN Layers
      "r8_UbUSEBzA", // The Three Pillars of Observability
      "k7sM3x-zL3A", // Incident Response & Blameless Postmortems
    ],
  },

  cybersecurity: {
    "security-mindset-&-threat-modeling": [
      "inWWhr5tnEA", // The CIA Triad & Defense in Depth
      "3Kq1MIfTWCE", // STRIDE Threat Modeling
      "bPVaOlJ6ln0", // Supply Chain & Dependency Security
    ],
    "owasp-top-10-web-defenses": [
      "ciNHn38EyRc", // Stopping Injection (SQLi & Command Injection)
      "EoaDgUgS6QA", // Preventing XSS & CSRF Attacks
      "2_lswM1S264", // Broken Access Control & SSRF Defense
    ],
    "authentication,-sessions-&-cryptography": [
      "8ZtInClXe1Q", // Password Hashing & Multi-Factor Auth
      "jhXCTbFnK8o", // Encryption in Transit & at Rest
      "996OiexHze0", // OAuth 2.0 & Session Hygiene
    ],
    "cloud-security,-privacy-&-incident-readiness": [
      "U_P23SqJaDc", // Database Rules & Cloud IAM Least Privilege
      "hXSFdwOOfnE", // Security Logging & Anomaly Detection
      "1-2m4wP0r_w", // Security Incident Response Lifecycle
    ],
  },
};

// Helper to get a video ID safely
export const getVideoId = (
  courseKey: string,
  moduleKey: string,
  topicIndex: number,
): string => {
  const course = VIDEO_LIBRARY[courseKey.trim().toLowerCase()];
  if (!course) return "gmuTjeQUbTM"; // fallback

  const moduleVideos = course[moduleKey.trim().toLowerCase()];
  if (!moduleVideos) return "gmuTjeQUbTM"; // fallback

  return moduleVideos[topicIndex] ?? moduleVideos[0];
};

// ── Build iframe HTML for WebView
export const buildIframeHtml = (videoId: string): string => `
  <!DOCTYPE html>
  <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; background: #000; }
        iframe { width: 100%; height: 100vh; border: none; display: block; }
      </style>
    </head>
    <body>
      <iframe
        src="https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </body>
  </html>
`;
