const productManagementCourse = {
  color: "#DCFCE7",
  description:
    "Lead product discovery, roadmapping, PRDs, metrics, and cross-functional launches from idea to adoption.",
  estimatedTime: "18–22 hours",
  id: "product-management",
  intro:
    "Product Managers sit at the intersection of user needs, engineering execution, and business viability. This course teaches you how to validate customer problems, prioritize high-leverage roadmaps, write crisp PRDs, align engineers and designers, and measure real product-market impact.",
  level: "Beginner to Intermediate",
  title: "Product Management & Strategy",
  careerTrack: "critical-thinking-leadership" as const,
  targetCareerStage: "year-2" as const,
  skillsTaught: [
    "Product Discovery",
    "Prioritization & Roadmaps",
    "PRD Writing",
    "Product Metrics & Funnels",
    "Go-To-Market Launches",
  ],
  modules: [
    {
      id: "pm-module-1",
      title: "Product Strategy & Customer Discovery",
      summary:
        "Identify high-value customer problems, map competitive positioning, and validate hypotheses before writing code.",
      topics: [
        {
          title: "Problem-First Product Thinking",
          description:
            "Avoid feature factories by anchoring every initiative to a validated user pain and business goal.",
          keyPoints: [
            "Outputs (shipping features) vs. Outcomes (changing user behavior & metrics)",
            "Jobs-to-Be-Done (JTBD): understanding what users 'hire' your product to accomplish",
            "Mapping user segments, pain intensity, and willingness to adopt",
            "Recognizing the 4 product risks: Value, Usability, Feasibility, Viability",
          ],
          content: `
          # Fall in Love With the Problem, Not Your First Solution
          Great PMs don't measure success by how many tickets closed this sprint—they measure whether users completed their goal faster, retained longer, or upgraded willingly.

          # Why This Matters (Professional Insight)
          Outcome-oriented PMs earn executive trust quickly because engineering capacity is always finite and expensive.
          `,
          practical:
            "Write a Jobs-to-Be-Done statement and identify all 4 product risks for a live peer-mentorship feature inside Knowledge City.",
        },
        {
          title: "Continuous Discovery & Validation",
          description:
            "Combine customer interviews, support logs, and cheap prototypes to de-risk big bets.",
          keyPoints: [
            "Building an Opportunity Solution Tree linking goals to user opportunities",
            "Testing riskiest assumptions first using clickable prototypes or concierge MVPs",
            "Synthesizing qualitative interviews with quantitative usage patterns",
            "Avoiding confirmation bias when listening to users",
          ],
          content: `
          # Validate Cheaply, Build Confidently
          Spending 3 days testing a prototype with 8 target users can save 3 months of engineering effort building a feature nobody activates.

          # Why This Matters (Professional Insight)
          Discovery discipline prevents costly product pivots after launch.
          `,
          practical:
            "List the 3 riskiest assumptions behind launching a paid AI career-review add-on and design a 1-week experiment to test the biggest one.",
        },
        {
          title: "Competitive Positioning & Differentiation",
          description:
            "Define why users should choose your product over existing alternatives and workarounds.",
          keyPoints: [
            "Remembering your biggest competitor is often spreadsheets or doing nothing",
            "Identifying an unfair advantage (workflow integration, community, speed, or trust)",
            "Crafting a crisp 1-paragraph product vision and strategy narrative",
            "Deciding explicitly what you will NOT build right now",
          ],
          content: `
          # Strategy Is Saying No to Good Ideas
          Trying to copy every competitor feature creates bloated, confusing software. Sharp strategy picks a clear wedge where your product is 10× better for a specific user journey.

          # Why This Matters (Professional Insight)
          Clear strategic trade-offs keep small teams focused and out-executing larger rivals.
          `,
          practical:
            "Write a 3-point differentiation matrix comparing Knowledge City's structured 3-year career pathway against generic video-only course libraries.",
        },
      ],
      challengePrompt:
        "Sales requests 6 different custom enterprise features for different prospects, while engineering only has capacity for 1 major project this quarter. How do you decide?",
      challengeGuidance: [
        "Uncover the shared underlying problem behind the 6 requests rather than treating them as isolated custom builds.",
        "Evaluate strategic fit, recurring revenue impact, and engineering effort across the entire customer base.",
        "Align leadership transparently on the chosen bet and explain what is intentionally deferred.",
      ],
    },
    {
      id: "pm-module-2",
      title: "Prioritization, Roadmaps & Crisp PRDs",
      summary:
        "Turn strategy into clear quarterly roadmaps, lightweight specs, and unambiguous user stories.",
      topics: [
        {
          title: "Prioritization Frameworks (RICE, MoSCoW, Impact/Effort)",
          description:
            "Make transparent, defensible trade-offs across competing initiatives.",
          keyPoints: [
            "Using RICE (Reach × Impact × Confidence / Effort) to expose hidden assumptions",
            "Balancing quick wins, strategic bets, and engineering tech-debt paydown",
            "Scoping an MVP cleanly using Must-Have vs. Later boundaries",
            "Why frameworks inform judgment rather than replacing strategic thinking",
          ],
          content: `
          # Make Trade-Offs Visible
          Prioritization frameworks work best as conversation tools—when two stakeholders disagree on Impact or Confidence, you immediately discover where you need data before building.

          # Why This Matters (Professional Insight)
          Transparent prioritization builds cross-functional trust and stops last-minute scope thrashing.
          `,
          practical:
            "Score 4 candidate product ideas using RICE and defend which single initiative should ship first in a 4-week sprint.",
        },
        {
          title: "Writing Clear Product Requirements Documents (PRDs)",
          description:
            "Create concise, scannable specs that empower designers and engineers without micromanaging them.",
          keyPoints: [
            "Structuring a 1–2 page PRD: Problem, Goals/Metrics, User Stories, Scope, Edge Cases, Rollout",
            "Defining explicit Non-Goals so scope creep stays out",
            "Documenting acceptance criteria and empty/error states clearly",
            "Collaborating early with Engineering & Design during spec drafts",
          ],
          content: `
          # Clarity Over Bureaucracy
          Nobody reads a 30-page stale Word doc. A sharp 2-page PRD gives engineers the exact **why**, **who**, **success metric**, and **edge-case constraints**—leaving them room to propose the smartest technical architecture.

          # Why This Matters (Professional Insight)
          Great PRDs cut mid-sprint ambiguity and prevent costly misunderstandings right before launch.
          `,
          practical:
            "Draft a crisp 1-page PRD for a 'Weekly Study Goal & Reminder' feature including 1 primary metric, 3 acceptance criteria, and 2 explicit non-goals.",
        },
        {
          title: "Outcome-Driven Roadmaps",
          description:
            "Communicate Now / Next / Later priorities clearly to executives and customers without overpromising rigid dates.",
          keyPoints: [
            "Now (committed), Next (in discovery), Later (directional bets)",
            "Grouping roadmap themes by customer outcomes rather than laundry lists of features",
            "Updating roadmaps smoothly when new market data arrives",
            "Aligning design, engineering, marketing, and support milestones",
          ],
          content: `
          # Roadmaps Communicate Intent, Not Rigid Contracts
          Organizing a roadmap around themes (*"Increase Week-1 Course Activation from 35% to 55%"*) keeps teams rallied around real impact even if specific feature solutions evolve during testing.

          # Why This Matters (Professional Insight)
          Outcome-based roadmaps make quarterly planning collaborative rather than defensive.
          `,
          practical:
            "Build a Now / Next / Later roadmap for a mobile learning app focused on helping junior engineers land intermediate roles.",
        },
      ],
      challengePrompt:
        "Two weeks into a 4-week sprint, an executive asks to squeeze a 'small' analytics dashboard into the release. How do you handle the scope change?",
      challengeGuidance: [
        "Quantify the hidden trade-off clearly: what gets delayed or cut if the dashboard enters now.",
        "Ask what decision the executive needs the data for—often a lightweight export or query solves the immediate need without derailing the sprint.",
        "Document the agreed priority explicitly so engineering stays focused.",
      ],
    },
    {
      id: "pm-module-3",
      title: "Metrics, Analytics & Experimentation",
      summary:
        "Define North Star metrics, diagnose funnel drop-offs, and run disciplined A/B experiments.",
      topics: [
        {
          title: "North Star Metrics & Guardrails",
          description:
            "Choose metrics that capture genuine delivered customer value—not hollow vanity counts.",
          keyPoints: [
            "North Star Metric: reflects sustained value exchange (e.g., Weekly Active Learners Completing Modules)",
            "Input metrics you can directly move (Activation, Retention, Engagement)",
            "Guardrail metrics that protect trust (Error rate, Unsubscribes, Support tickets)",
            "Why total signups alone is a dangerous vanity metric",
          ],
          content: `
          # Measure Real Value Delivered
          A million signups mean nothing if 95% never return on Day 7. Pair every growth metric with a quality guardrail so teams never game short-term clicks at the expense of long-term trust.

          # Why This Matters (Professional Insight)
          Metric fluency is tested in virtually every Product Manager interview and executive review.
          `,
          practical:
            "Define 1 North Star metric, 2 input metrics, and 2 guardrail metrics for the Backpack Live Talks feature.",
        },
        {
          title: "Funnel & Cohort Retention Analysis",
          description:
            "Pinpoint where users succeed or drop off across Acquisition, Activation, Retention, Referral, and Revenue.",
          keyPoints: [
            "Mapping AARRR pirate metrics across the user lifecycle",
            "Reading Day-1, Day-7, and Day-30 retention curves to check product-market fit",
            "Segmenting cohorts by acquisition channel or career track to find hidden winners",
            "Fixing activation bottlenecks before pouring budget into paid acquisition",
          ],
          content: `
          # Plug the Leaky Bucket First
          If only 15% of new users complete onboarding, doubling ad spend just burns money twice as fast. Fixing activation lifts every future user cohort permanently.

          # Why This Matters (Professional Insight)
          Cohort retention charts reveal truth that blended monthly averages hide.
          `,
          practical:
            "Analyze a 4-step funnel (Signup 1,000 → Profile Setup 620 → Start Module 1 280 → Complete Module 1 190) and identify the highest-leverage step to optimize.",
        },
        {
          title: "Designing Trustworthy A/B Tests",
          description:
            "Formulate crisp hypotheses, avoid premature peeking, and interpret statistical significance responsibly.",
          keyPoints: [
            "Writing a clear hypothesis: 'If we change X, metric Y will move by Z because...'",
            "Estimating required sample size and running tests across full weekly cycles",
            "Avoiding false wins from stopping tests too early",
            "Recognizing when qualitative testing is better than A/B testing (low traffic)",
          ],
          content: `
          # Experiments Generate Learning—Even When Variant B Loses
          A losing A/B test that disproves a weak assumption before a global rollout is a win for the business. Always pre-commit your primary success metric before launching the experiment.

          # Why This Matters (Professional Insight)
          Disciplined experimentation separates data-informed product teams from guesswork cultures.
          `,
          practical:
            "Write a complete A/B test brief for testing a guided onboarding career selector vs. skipping straight to the home feed.",
        },
      ],
      challengePrompt:
        "After launching a redesigned course page, signups rose 18% but 7-day course completion dropped 12%. How do you investigate and decide whether to keep or roll back?",
      challengeGuidance: [
        "Segment the drop by new vs. returning users and device type to spot broken mobile UX or mismatched expectations.",
        "Check funnel steps between signup and Module 1 completion plus support logs/session feedback.",
        "Decide based on net retained active learners rather than raw top-of-funnel signups.",
      ],
    },
    {
      id: "pm-module-4",
      title: "Execution, Stakeholder Alignment & Launches",
      summary:
        "Partner smoothly with engineering and design, orchestrate crisp launches, and communicate like a senior product leader.",
      topics: [
        {
          title: "Leading Without Direct Authority",
          description:
            "Influence engineers, designers, marketers, and executives through clarity, context, and empathy.",
          keyPoints: [
            "Sharing customer recordings and data so the whole team feels the 'why'",
            "Respecting engineering complexity and design craft instead of dictating solutions",
            "Running tight, decision-oriented meetings with written pre-reads",
            "Giving credit publicly when launches succeed and owning mistakes transparently",
          ],
          content: `
          # Context Builds Alignment
          Product Managers rarely manage engineers directly. Your real superpower is bringing unmistakable customer clarity and removing organizational blockers so builders can do their best work.

          # Why This Matters (Professional Insight)
          Engineers and designers actively seek out PMs who communicate clearly and protect focus.
          `,
          practical:
            "Write a concise 5-bullet weekly stakeholder update summarizing Progress, Metrics, Risks, Decisions Needed, and Next Steps.",
        },
        {
          title: "Go-To-Market (GTM) & Feature Rollouts",
          description:
            "Coordinate beta tests, feature flags, help docs, and launch messaging so great features actually get adopted.",
          keyPoints: [
            "Phased rollouts: Internal dogfooding → 10% Beta → 100% General Availability",
            "Preparing in-app onboarding cues, release notes, and support FAQs",
            "Defining clear rollback criteria and monitoring dashboards on launch day",
            "Running a post-launch review at Day 14 to measure real impact",
          ],
          content: `
          # Shipping Code Is Only Half the Launch
          A brilliant feature buried without clear positioning, onboarding hints, or team enablement goes unnoticed. Treat Go-To-Market as part of the product itself.

          # Why This Matters (Professional Insight)
          Smooth, well-monitored launches build organizational confidence in your product leadership.
          `,
          practical:
            "Build a 10-point Go-To-Market checklist for launching 'Go Live on Backpack' to all Knowledge City members.",
        },
        {
          title: "Product Sense & PM Career Positioning",
          description:
            "Ace product sense reviews, showcase shipped outcomes, and grow from Associate PM to Product Lead.",
          keyPoints: [
            "Structuring product critiques: Target User → Pain → Strengths → Top 2 Improvements",
            "Documenting shipped case studies around Business Impact, not just feature lists",
            "Building technical and design fluency to collaborate at senior levels",
            "Mentoring peers through structured product reviews",
          ],
          content: `
          # Think in Systems and Outcomes
          Practice breaking down one product you use every week: who is the core user, what keeps them coming back, what is its biggest friction point, and how would you validate a fix?

          # Why This Matters (Professional Insight)
          Sharp product sense paired with execution proof accelerates promotion across both startups and global tech firms.
          `,
          practical:
            "Write a 1-page product teardown of your favorite mobile app covering North Star metric, biggest retention lever, and 1 high-impact improvement.",
        },
      ],
      challengePrompt:
        "You are launching a major new social feature in 10 days, and QA discovers two medium-severity UX bugs on small screens while marketing already scheduled an announcement. What is your launch plan?",
      challengeGuidance: [
        "Assess user impact honestly: fix any trust-breaking or flow-blocking bug before broad launch; defer purely cosmetic polish to a fast-follow patch.",
        "Use a staged rollout (beta cohort first) to verify stability before opening 100%.",
        "Communicate options and a clear recommendation proactively to Marketing and Engineering leadership.",
      ],
    },
  ],
  outcomes: [
    "Run outcome-driven product discovery using JTBD and Opportunity Solution Trees",
    "Prioritize roadmaps transparently with RICE and write crisp, actionable PRDs",
    "Define North Star metrics, diagnose cohort funnels, and design clean A/B tests",
    "Coordinate phased Go-To-Market launches across engineering, design, and marketing",
    "Communicate product strategy clearly in stakeholder reviews and PM interviews",
  ],
};

export default productManagementCourse;
