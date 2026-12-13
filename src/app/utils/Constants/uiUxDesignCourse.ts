const uiUxDesignCourse = {
  color: "#FCE7F3",
  description:
    "Design intuitive digital products, accessible interfaces, and scalable design systems.",
  estimatedTime: "18–22 hours",
  id: "ui-ux-design",
  intro:
    "Great product design combines deep user empathy with disciplined visual craft and engineering literacy. In this course, you will move from user discovery and information architecture to typography, WCAG accessibility, reusable design systems, and persuasive portfolio case studies.",
  level: "Beginner to Intermediate",
  title: "UI/UX Product Design",
  careerTrack: "product-design" as const,
  targetCareerStage: "year-1" as const,
  skillsTaught: [
    "User Research",
    "Information Architecture",
    "Visual Hierarchy",
    "Design Systems",
    "WCAG Accessibility",
  ],
  modules: [
    {
      id: "ui-ux-module-1",
      title: "UX Research & Problem Framing",
      summary:
        "Uncover real user pain points through interviews, journey mapping, and outcome-driven problem statements before drawing a single screen.",
      topics: [
        {
          title: "Problem Discovery & User Interviews",
          description:
            "Ask non-leading questions that reveal real behavior rather than polite opinions.",
          keyPoints: [
            "Asking about past actions instead of hypothetical future wishes",
            "Synthesizing raw interview notes into affinity clusters",
            "Separating user symptoms from underlying root problems",
            "Defining measurable UX success metrics up front",
          ],
          content: `
          # Design Starts With Listening
          The most expensive mistake in product design is polishing a beautiful screen that solves the wrong problem.

          ### Better Interview Questions
          - Weak: *"Would you use a career roadmap feature?"*
          - Strong: *"Walk me through the last time you planned your next promotion—where did you get stuck?"*

          # Why This Matters (Professional Insight)
          Teams promote designers who tie every UI change directly to validated user pain and measurable business outcomes.
          `,
          practical:
            "Write 5 non-leading interview questions to investigate why new learners drop off during their first week of an online course.",
        },
        {
          title: "User Flows & Information Architecture",
          description:
            "Organize screens, navigation hierarchy, and edge states so users never feel lost.",
          keyPoints: [
            "Mapping primary happy paths plus empty, loading, and error states",
            "Keeping top-level navigation scannable (4–6 clear groups)",
            "Progressive disclosure to reduce cognitive overload",
            "Card sorting to match users' mental models",
          ],
          content: `
          # Clarity Over Clutter
          Information architecture defines where things live and how users move between them. Every screen should answer three questions within 2 seconds:
          1. Where am I?
          2. What is the most important action here?
          3. How do I go back or move forward?

          # Why This Matters (Professional Insight)
          Designing empty states and error recovery upfront prevents awkward surprises during engineering implementation.
          `,
          practical:
            "Sketch a 5-step user flow for booking a 1-on-1 Mentor Office Hours session, including what happens if no slots are available.",
        },
        {
          title: "Wireframing & Rapid Iteration",
          description:
            "Validate layout structure with low-fidelity wireframes before investing in colors and polish.",
          keyPoints: [
            "Sketching 3 divergent layout concepts before picking one",
            "Focusing stakeholder feedback on flow and hierarchy first",
            "Timeboxing early exploration to avoid premature pixel pushing",
            "Using real content instead of Lorem Ipsum to expose overflow bugs",
          ],
          content: `
          # Think in Lo-Fi First
          Low-fidelity wireframes invite honest critique because nobody feels bad questioning a rough sketch. Always test with realistic long names and real labels so layout breaks appear early.

          # Why This Matters (Professional Insight)
          Fast iteration in wireframe stage saves days of expensive rework once code is written.
          `,
          practical:
            "Outline two competing wireframe layouts for a Mobile Course Dashboard and compare their pros and cons.",
        },
      ],
      challengePrompt:
        "Users abandon a 6-screen onboarding form at Step 2 with a 65% drop-off rate. How would you diagnose and redesign the flow?",
      challengeGuidance: [
        "Inspect analytics and interview 5 recent drop-offs to learn what caused friction.",
        "Trim non-essential fields using progressive disclosure so users reach value quickly.",
        "Prototype a streamlined 2-step flow and run usability tests measuring completion time.",
      ],
    },
    {
      id: "ui-ux-module-2",
      title: "Visual Hierarchy & UI Craft",
      summary:
        "Master typography scale, spacing grids, intentional color palettes, and visual contrast for crisp interfaces.",
      topics: [
        {
          title: "Typography Scale & Readability",
          description:
            "Create unmistakable visual hierarchy using deliberate font sizes, weights, and line heights.",
          keyPoints: [
            "Limiting layouts to 1–2 complementary font families",
            "Establishing a modular scale (eyebrow, body, heading, hero)",
            "Maintaining comfortable line lengths (50–75 characters) and 1.4–1.6 line height",
            "Using tabular numerals for prices, analytics, and KPI cards",
          ],
          content: `
          # Typography Is 80% of UI Design
          Strong hierarchy lets a user scan a screen in 3 seconds without reading every paragraph.
          - **Primary Title:** Bold, high-contrast dark slate (\`#0F172A\`)
          - **Body Copy:** Regular weight, balanced contrast (\`#475569\`)
          - **Meta / Eyebrows:** Compact uppercase tracking for instant grouping

          # Why This Matters (Professional Insight)
          When typography and spacing are dialed in, interfaces look refined even in pure monochrome.
          `,
          practical:
            "Audit one screen of your favorite app and document its exact heading, body, and caption hierarchy.",
        },
        {
          title: "8pt Spacing Grid & Layout Balance",
          description:
            "Use consistent spacing tokens and proximity rules to group related elements cleanly.",
          keyPoints: [
            "Applying an 8pt spatial system (4, 8, 12, 16, 24, 32px)",
            "Law of Proximity: tighter spacing inside groups, wider gaps between sections",
            "Giving primary content generous breathing room (whitespace)",
            "Aligning cards and controls to crisp invisible grid lines",
          ],
          content: `
          # Whitespace Creates Trust
          Crowded screens feel stressful and low-trust. Using multiples of 4px/8px eliminates visual guesswork and makes developer handoff seamless.

          # Why This Matters (Professional Insight)
          Consistent rhythm across padding and gaps immediately signals senior-level product craftsmanship.
          `,
          practical:
            "Redesign a cluttered profile card using strict 8px/16px/24px spacing intervals and clearer grouping.",
        },
        {
          title: "Color Systems & Accessibility (WCAG)",
          description:
            "Apply restrained brand accents, semantic status colors, and verified contrast ratios.",
          keyPoints: [
            "60-30-10 rule: neutral surfaces, secondary containers, 1 focused brand accent",
            "WCAG AA contrast minimum: 4.5:1 for normal text, 3:1 for large text/icons",
            "Never relying on color alone to convey error or success states",
            "Pairing status colors with clear icons and labels",
          ],
          content: `
          # Accessible By Default
          Color should guide attention, not decorate every box. Always verify contrast ratios and pair red/green indicators with explicit icons or text so color-blind users never miss critical feedback.

          # Why This Matters (Professional Insight)
          Accessible interfaces serve more customers, improve mobile sunlight readability, and meet enterprise procurement requirements.
          `,
          practical:
            "Choose a 5-color UI palette (surface, card, primary text, muted text, primary action) and verify text contrast against WCAG AA.",
        },
      ],
      challengePrompt:
        "A dashboard uses 7 bright accent colors across cards, light gray text on white backgrounds, and inconsistent padding. How do you bring visual order to it?",
      challengeGuidance: [
        "Consolidate to a neutral surface canvas with 1 primary brand accent and semantic status hues only where needed.",
        "Darken muted body text to meet WCAG AA 4.5:1 contrast.",
        "Standardize card padding and vertical gaps onto an 8pt grid.",
      ],
    },
    {
      id: "ui-ux-module-3",
      title: "Design Systems & Component Tokens",
      summary:
        "Build reusable component primitives, semantic tokens, and interactive states that scale across web and mobile.",
      topics: [
        {
          title: "Semantic Design Tokens",
          description:
            "Abstract raw hex values and pixel sizes into meaningful, themeable system tokens.",
          keyPoints: [
            "Primitive tokens (blue-600) vs. semantic tokens (action.primary.bg)",
            "Consistent border radii, shadows, and elevation levels",
            "Supporting light/dark themes without rewriting components",
            "Sharing token names directly between Figma and code",
          ],
          content: `
          # Shared Language Between Design & Code
          Instead of hardcoding \`#2563EB\` across 80 files, semantic tokens like \`color.action.primary\` let teams update branding or dark mode in one place.

          # Why This Matters (Professional Insight)
          Design systems multiply team velocity—engineers spend less time guessing pixels and more time shipping customer value.
          `,
          practical:
            "Create a semantic token table covering background, surface, border, primary text, secondary text, and primary action.",
        },
        {
          title: "Component States & Micro-Interactions",
          description:
            "Specify every interactive state so interfaces feel responsive and unambiguous.",
          keyPoints: [
            "Default, hover, pressed, focused, disabled, and loading states",
            "Accessible touch targets (minimum 44×44pt on mobile)",
            "Clear focus rings for keyboard navigation",
            "Subtle feedback animations that confirm user actions",
          ],
          content: `
          # Designing the Full Lifecycle of a Button
          A production component spec never shows just one static rectangle—it documents pressed feedback, disabled appearance, loading spinners, and long-label wrapping behavior.

          # Why This Matters (Professional Insight)
          Complete state specs cut design-to-engineering back-and-forth in half.
          `,
          practical:
            "Specify all 6 states (default, pressed, focused, loading, disabled, error) for a Submit Capstone button.",
        },
        {
          title: "Engineering Handoff & Collaboration",
          description:
            "Partner closely with frontend engineers using clean specs, constraints, and HTML/CSS literacy.",
          keyPoints: [
            "Thinking in Flexbox/Grid auto-layout when structuring frames",
            "Documenting responsive breakpoints (375px mobile → 1280px desktop)",
            "Running quick 10-minute design QA reviews on live builds",
            "Negotiating pragmatic trade-offs when timelines are tight",
          ],
          content: `
          # Designers Who Understand Constraints Ship Faster
          Using auto-layout that mirrors Flexbox and specifying exact mobile wrap rules makes engineers love collaborating with you.

          # Why This Matters (Professional Insight)
          Cross-functional partnership is the #1 trait hiring managers look for in intermediate and senior product designers.
          `,
          practical:
            "Write a concise handoff note explaining how a 3-column desktop metrics bar should adapt cleanly to a 375px phone screen.",
        },
      ],
      challengePrompt:
        "Three product squads built three slightly different buttons, modals, and badges across the same app. How do you unify them into a design system?",
      challengeGuidance: [
        "Run a UI inventory audit to identify all duplicate variants.",
        "Standardize core tokens and ship 5 high-impact shared primitives first (Button, Input, Card, Badge, Modal).",
        "Document usage guidelines and pair with frontend engineers on gradual adoption.",
      ],
    },
    {
      id: "ui-ux-module-4",
      title: "Usability Testing & Case Study Positioning",
      summary:
        "Validate prototypes with real users and craft outcome-driven portfolio case studies that land intermediate design offers.",
      topics: [
        {
          title: "Moderated Usability Testing",
          description:
            "Run lean 5-user prototype tests to spot confusing copy and broken flows early.",
          keyPoints: [
            "Writing realistic task scenarios without giving away hints",
            "Measuring task completion rate, time on task, and hesitation points",
            "Observing quietly instead of rescuing users immediately",
            "Prioritizing usability fixes by severity and frequency",
          ],
          content: `
          # Testing With Just 5 Users Uncovers ~85% of Major Issues
          Give participants a goal (*"Find a mentor in Frontend Engineering and book a Thursday slot"*) and watch where they hesitate. Silence is your best research tool.

          # Why This Matters (Professional Insight)
          Evidence from real usability sessions resolves subjective design debates immediately.
          `,
          practical:
            "Draft 3 realistic usability test tasks and success criteria for the Knowledge City Career Growth Hub.",
        },
        {
          title: "Measuring Product & UX Impact",
          description:
            "Connect design iterations to activation, retention, task speed, and error reduction.",
          keyPoints: [
            "Tracking conversion funnel drop-off before and after redesign",
            "Capturing qualitative delight alongside quantitative KPIs",
            "Avoiding vanity metrics that don't reflect real user success",
            "Partnering with PMs and engineers to instrument key events",
          ],
          content: `
          # From Pretty Screens to Business Outcomes
          Saying *"Redesigned the checkout modal"* is junior framing. Saying *"Streamlined course checkout from 4 steps to 2, increasing enrollment completion by 22%"* is intermediate/senior positioning.

          # Why This Matters (Professional Insight)
          Quantified outcomes prove your design decisions drive measurable value.
          `,
          practical:
            "Define 3 quantitative metrics that would prove a Career Map redesign improved learner engagement.",
        },
        {
          title: "Crafting Standout UX Case Studies",
          description:
            "Structure your portfolio stories around problem, constraints, iterations, and measurable results.",
          keyPoints: [
            "Opening with a crisp 30-second executive summary & impact highlight",
            "Showing messy iterations and rejected options (not just final mockups)",
            "Explaining engineering constraints and trade-offs navigated",
            "Closing with honest reflections on what you'd improve next",
          ],
          content: `
          # How Hiring Managers Read Portfolios
          Recruiters spend 60–90 seconds scanning your case study first. Lead with the problem, your specific role, the final artifact, and the measurable result—then unpack the journey clearly underneath.

          # Why This Matters (Professional Insight)
          Storytelling clarity transforms the exact same project into a compelling argument for hiring or promoting you.
          `,
          practical:
            "Outline a 5-section UX case study for a project you have built or redesigned, starting with a 2-sentence impact hook.",
        },
      ],
      challengePrompt:
        "Your portfolio shows final high-fidelity screenshots, yet recruiters rarely advance you past initial review. How do you reposition your case studies?",
      challengeGuidance: [
        "Add a scannable top summary stating problem, your exact role, timeline, and measurable outcome.",
        "Show key user research insights and 2 concrete trade-offs you navigated during iteration.",
        "Include accessibility checks and developer handoff artifacts to demonstrate real production readiness.",
      ],
    },
  ],
  outcomes: [
    "Conduct unbiased user discovery interviews and map clear user flows",
    "Apply typography scale, 8pt spacing grids, and WCAG AA accessibility",
    "Architect semantic design tokens and complete multi-state UI components",
    "Run lean 5-user usability tests and measure product design impact",
    "Present outcome-driven UX case studies ready for intermediate interviews",
  ],
};

export default uiUxDesignCourse;
