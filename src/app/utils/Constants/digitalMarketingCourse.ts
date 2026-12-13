const digitalMarketingCourse = {
  color: "#FFEDD5",
  description:
    "Drive measurable brand growth using positioning, SEO, conversion copywriting, paid campaigns, and funnel analytics.",
  estimatedTime: "16–20 hours",
  id: "digital-marketing",
  intro:
    "Even the best product or personal brand fails if the right audience never discovers it. In this practical course, you will learn how to craft sharp value propositions, build organic SEO and content flywheels, write high-converting landing pages and emails, run disciplined paid experiments, and measure true ROI.",
  level: "Beginner to Intermediate",
  title: "Digital Marketing & Growth",
  careerTrack: "data-analytics" as const,
  targetCareerStage: "year-1" as const,
  skillsTaught: [
    "Brand Positioning",
    "Conversion Copywriting",
    "SEO & Organic Growth",
    "Email & Lifecycle Funnels",
    "Marketing Analytics & ROI",
  ],
  modules: [
    {
      id: "marketing-module-1",
      title: "Positioning, Messaging & Customer Psychology",
      summary:
        "Clarify your target audience, craft persuasive value propositions, and write copy that converts.",
      topics: [
        {
          title: "Ideal Customer Profiles (ICP) & Value Propositions",
          description:
            "Focus your messaging on specific customer desires, objections, and measurable outcomes.",
          keyPoints: [
            "Moving from broad demographics to specific triggers, pains, and goals",
            "Features (what it has) vs. Benefits (what life looks like after using it)",
            "Crafting a 1-sentence value proposition anyone grasps in 5 seconds",
            "Gathering Voice-of-Customer phrases directly from reviews and interviews",
          ],
          content: `
          # Speak Your Customer's Exact Words
          The best marketing copy isn't invented in a boardroom—it is borrowed directly from how real customers describe their frustration before finding your product and their relief afterward.

          ### Feature vs. Benefit
          - Feature: *"14 structured courses and a 3-year milestone tracker."*
          - Benefit: *"Follow a clear step-by-step plan to move from intern to intermediate engineer without guessing what to learn next."*

          # Why This Matters (Professional Insight)
          Sharp positioning lowers customer acquisition costs across every single channel—organic and paid alike.
          `,
          practical:
            "Build a 1-page Ideal Customer Profile for an early-career developer and write 3 distinct hero headlines speaking directly to their biggest goal.",
        },
        {
          title: "High-Converting Landing Page Anatomy",
          description:
            "Structure pages to build immediate clarity, proof, and action without friction.",
          keyPoints: [
            "Above-the-fold clarity: Headline, subhead, clear CTA, and visual proof",
            "Answering top objections proactively with honest specifics and social proof",
            "Keeping one focused conversion goal per landing page",
            "Optimizing mobile load speed and tap targets for ad traffic",
          ],
          content: `
          # Clarity Converts Better Than Cleverness
          Visitors leave confusing pages in under 8 seconds. Show **what it is**, **who it's for**, **why it's credible**, and **what happens when they click the button** immediately above the fold.

          # Why This Matters (Professional Insight)
          Lifting landing page conversion from 2% to 4% doubles your marketing output without spending an extra dollar on ads.
          `,
          practical:
            "Wireframe the 5 core sections of a landing page for a free live AI Prompting workshop and write the exact CTA button copy.",
        },
        {
          title: "Persuasive Copywriting Frameworks (PAS & AIDA)",
          description:
            "Write crisp emails, social posts, and ads using proven narrative structures.",
          keyPoints: [
            "PAS: Problem → Agitate (real cost of inaction) → Solution",
            "AIDA: Attention → Interest → Desire → Action",
            "Replacing vague hype ('revolutionary, best-in-class') with concrete specifics",
            "Editing ruthlessly: cut 30% of filler words from every first draft",
          ],
          content: `
          # Specifics Build Instant Trust
          *"Learn faster with our amazing platform"* sounds like background noise. *"Complete 4 hands-on SQL labs in 14 days and publish a verified portfolio case study"* feels tangible and believable.

          # Why This Matters (Professional Insight)
          Clear, honest copywriting compounds results across landing pages, newsletters, sales outreach, and creator launches.
          `,
          practical:
            "Write two short promotional posts using the PAS framework—one for an Applied Physics course and one for Backpack Live sessions.",
        },
      ],
      challengePrompt:
        "A SaaS landing page gets 5,000 monthly visits from search, yet only 0.6% sign up for the free trial. How do you audit and improve conversion?",
      challengeGuidance: [
        "Check message match between top search queries and the landing page hero headline.",
        "Replace abstract jargon with a concrete outcome headline, visual product preview, and low-friction CTA.",
        "Address top buyer objections (pricing transparency, setup time, trust proof) and test one focused change at a time.",
      ],
    },
    {
      id: "marketing-module-2",
      title: "SEO, Content Loops & Organic Growth",
      summary:
        "Capture high-intent search demand and build compounding organic distribution engines.",
      topics: [
        {
          title: "Search Intent & Keyword Research",
          description:
            "Target the exact questions buyers ask right before they choose a solution.",
          keyPoints: [
            "Informational, Commercial, and Transactional search intent",
            "Prioritizing high-intent long-tail keywords where newer brands can realistically rank",
            "Mapping 1 primary topic per page to avoid keyword cannibalization",
            "Analyzing top-ranking pages to see what formats users actually expect",
          ],
          content: `
          # Answer the Question Better Than Anyone Else
          Modern SEO is not about stuffing keywords—it is about matching **search intent** completely with clean structure, original examples, and genuine helpfulness.

          # Why This Matters (Professional Insight)
          Organic search articles and free tools keep bringing qualified visitors for years after publication.
          `,
          practical:
            "List 6 high-intent search queries a junior developer would type when looking for a career growth roadmap, grouped by intent.",
        },
        {
          title: "On-Page & Technical SEO Fundamentals",
          description:
            "Structure titles, headings, internal links, and page performance for search engines and humans alike.",
          keyPoints: [
            "Crafting compelling title tags (≤ 60 chars) and meta descriptions (≤ 155 chars)",
            "Clean H1 → H2 → H3 semantic hierarchy and descriptive image alt text",
            "Building logical internal link clusters around core topic pillars",
            "Core Web Vitals: fast load time, mobile usability, and clean URLs",
          ],
          content: `
          # Technical Hygiene Unlocks Content Value
          Even brilliant articles struggle if pages load slowly on mobile or lack clear title tags and internal links. Good HTML semantics and fast performance make both Google and human readers happy.

          # Why This Matters (Professional Insight)
          Collaborating fluently with engineers on technical SEO makes marketers twice as effective.
          `,
          practical:
            "Write an optimized SEO title tag, meta description, URL slug, and H2 outline for an article on 'How to Go From Intern to Intermediate Frontend Engineer'.",
        },
        {
          title: "Organic Social & Community Flywheels",
          description:
            "Turn educational posts, live events, and member wins into repeatable word-of-mouth growth.",
          keyPoints: [
            "Building share-worthy utility: templates, checklists, calculators, and live demos",
            "Engaging authentically in niche communities before ever promoting a link",
            "Turning student/customer wins into authentic spotlight stories",
            "Designing natural referral moments right after a user achieves a milestone",
          ],
          content: `
          # Generosity Drives Word of Mouth
          People share resources that make them look smart and helpful to their peers. Publishing free checklists, career maps, and live talks earns organic shares ads can rarely replicate.

          # Why This Matters (Professional Insight)
          Community-led growth builds durable brand equity that survives social algorithm changes.
          `,
          practical:
            "Design a 3-step community growth loop using Knowledge City's shareable certificates and Backpack Live talks.",
        },
      ],
      challengePrompt:
        "A brand publishes 4 blog posts a week for 6 months, yet organic traffic stays flat. How do you diagnose why the content strategy isn't compounding?",
      challengeGuidance: [
        "Audit search intent and competition—shift from generic high-competition posts to specific, high-intent problems.",
        "Check technical indexing, mobile speed, title CTR, and internal linking between pillar pages.",
        "Upgrade fewer, deeper flagship guides with original frameworks and active distribution.",
      ],
    },
    {
      id: "marketing-module-3",
      title: "Lifecycle Email, Retention & Paid Acquisition",
      summary:
        "Nurture subscribers into loyal customers with automated email sequences and disciplined paid campaign testing.",
      topics: [
        {
          title: "Email Onboarding & Lifecycle Sequences",
          description:
            "Build automated welcome and re-engagement flows that guide users to their first real win.",
          keyPoints: [
            "Day 0 Welcome email: deliver promised value immediately and set expectations",
            "Behavioral triggers based on user actions (e.g., started course vs. stalled)",
            "Writing clear subject lines and concise 1-CTA emails people actually open",
            "List hygiene and permission-first practices to protect deliverability",
          ],
          content: `
          # Own Your Direct Audience Channel
          Social platforms rent you reach; email gives you a direct, reliable line to your community. Keep every email genuinely useful so readers look forward to seeing your name in their inbox.

          # Why This Matters (Professional Insight)
          Well-crafted onboarding emails routinely lift product activation by 15–30%.
          `,
          practical:
            "Outline a 4-email 14-day onboarding sequence for new Knowledge City members covering Day 0, Day 3, Day 7, and Day 14.",
        },
        {
          title: "Paid Social & Search Campaign Structure",
          description:
            "Test ad creatives and audiences methodically without wasting budget.",
          keyPoints: [
            "Search ads (capturing existing demand) vs. Social ads (creating new demand)",
            "Testing 3 distinct creative angles against 1 clear offer before scaling spend",
            "Keeping ad visuals, copy, and destination landing page 100% aligned",
            "Setting hard daily test budgets and clear pause rules upfront",
          ],
          content: `
          # Creative Is the New Targeting
          Modern ad platforms rely heavily on strong creative hooks to find the right buyers. Test distinctly different angles (Pain Point, Outcome Story, Quick Demo) rather than tiny button-color tweaks.

          # Why This Matters (Professional Insight)
          Structured testing discipline protects budgets and uncovers scalable acquisition channels quickly.
          `,
          practical:
            "Plan a $300 starter ad test with 3 distinct creative angles, target landing page, and clear pass/fail metrics.",
        },
        {
          title: "Unit Economics: CAC, LTV & Payback",
          description:
            "Evaluate marketing profitability using real business math instead of vanity impressions.",
          keyPoints: [
            "Customer Acquisition Cost (CAC) = Total Marketing Spend / New Paying Customers",
            "Customer Lifetime Value (LTV) = Average Revenue × Retention Duration × Gross Margin",
            "Healthy SaaS / EdTech benchmark: LTV ≥ 3 × CAC",
            "Tracking conversion rates at every funnel hop (Click → Lead → Customer)",
          ],
          content: `
          # Profitable Growth Requires Real Math
          A campaign with cheap $0.40 clicks is still losing money if nobody converts. Conversely, $4.00 search clicks can be wildly profitable if 15% become high-LTV subscribers.

          # Why This Matters (Professional Insight)
          Marketers who speak the language of CAC, LTV, and payback period earn seats at the leadership table.
          `,
          practical:
            "Calculate CAC and LTV:CAC ratio if $1,200 in ad spend produces 400 clicks, 80 signups, and 12 paid enrollments at $150 each (80% margin).",
        },
      ],
      challengePrompt:
        "Your paid social campaign has a strong 3.2% click-through rate, but cost per acquisition (CAC) is double your target. Where in the funnel do you look first?",
      challengeGuidance: [
        "Inspect post-click metrics: landing page load time, bounce rate, and signup completion rate.",
        "Check whether the ad promise attracts curiosity clicks rather than buyers ready for the offer.",
        "Test tighter audience qualification in the ad copy and simplify the checkout/onboarding flow.",
      ],
    },
    {
      id: "marketing-module-4",
      title: "Marketing Analytics, Attribution & Growth Systems",
      summary:
        "Instrument clean tracking, run weekly growth sprints, and communicate clear ROI to leadership.",
      topics: [
        {
          title: "UTM Tagging & Funnel Instrumentation",
          description:
            "Know exactly which campaigns, posts, and channels generate real signups and revenue.",
          keyPoints: [
            "Standardizing utm_source, utm_medium, and utm_campaign naming conventions",
            "Tracking end-to-end conversion events instead of just pageviews",
            "Understanding first-touch, last-touch, and self-reported ('How did you hear about us?') attribution",
            "Respecting user privacy and transparent consent practices",
          ],
          content: `
          # Clean Data Beats Complex Tools
          Consistent lowercase UTM tags plus a simple *"How did you hear about us?"* onboarding question give you 90% of the attribution clarity most teams need—without bloated tracking scripts.

          # Why This Matters (Professional Insight)
          Self-reported attribution captures dark-social channels like podcasts, live talks, and private group chats that links miss.
          `,
          practical:
            "Create a clean UTM naming sheet for 4 channels: YouTube video description, email newsletter, Backpack Live link, and LinkedIn post.",
        },
        {
          title: "Running Weekly Growth Experiments",
          description:
            "Operate a high-velocity Hypothesis → Experiment → Analyze → Double-Down loop.",
          keyPoints: [
            "Maintaining a prioritized backlog of growth ideas scored by ICE (Impact, Confidence, Ease)",
            "Shipping 1–2 clean experiments per week with clear owners and timelines",
            "Documenting every experiment's result in a shared growth log",
            "Doubling down aggressively on proven winners while pruning low-ROI channels",
          ],
          content: `
          # Compounding Beats Silver Bullets
          World-class growth teams rarely rely on one lucky stunt. They run dozens of disciplined small experiments, learn fast from misses, and stack the 20% that work into an unstoppable engine.

          # Why This Matters (Professional Insight)
          A structured growth log is one of the strongest artifacts you can showcase in marketing interviews.
          `,
          practical:
            "Write 3 growth experiment cards (Hypothesis, Setup, Metric, Timeline) to double attendance at weekly Backpack Live talks.",
        },
        {
          title: "Executive Reporting & Career Growth in Marketing",
          description:
            "Present channel performance clearly and transition from Specialist to Growth Lead.",
          keyPoints: [
            "Leading reports with Revenue, Qualified Leads, CAC, and Key Learnings—not raw impressions",
            "Recommending clear budget reallocations backed by evidence",
            "Developing T-shaped skills: deep mastery in 1–2 channels plus fluency across the full funnel",
            "Building a measurable growth portfolio from real projects and campaigns",
          ],
          content: `
          # Report Outcomes, Not Activity
          Executives don't just want to know *"We published 12 posts and sent 4 emails."* They want to see *"Lifecycle emails drove 140 course starts (+22% MoM), so next month we're adding a Day-5 milestone nudge."*

          # Why This Matters (Professional Insight)
          T-shaped marketers who connect creative storytelling with hard analytics are among the highest-leverage hires in any company.
          `,
          practical:
            "Draft a concise 1-page monthly Growth Executive Summary highlighting Top Win, Biggest Bottleneck, Channel ROI, and Next Month's 3 Bets.",
        },
      ],
      challengePrompt:
        "You have a $2,000 monthly marketing budget for an EdTech startup and need to grow qualified active learners in 90 days. How do you allocate budget and effort?",
      challengeGuidance: [
        "Invest Month 1 in landing page clarity, UTM tracking, onboarding emails, and 2 organic pillars (SEO + live talks).",
        "Allocate small controlled paid tests ($500–$800) to validate messaging and high-intent search terms.",
        "Reallocate Month 2–3 spend strictly toward channels proving the best activated-learner CAC.",
      ],
    },
  ],
  outcomes: [
    "Craft clear Ideal Customer Profiles, value propositions, and persuasive copy",
    "Build compounding SEO, content, and community-led organic acquisition loops",
    "Design high-converting landing pages and behavioral lifecycle email flows",
    "Plan disciplined paid ad tests grounded in real CAC, LTV, and funnel math",
    "Instrument UTM tracking and run weekly experiment-driven growth sprints",
  ],
};

export default digitalMarketingCourse;
