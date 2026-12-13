const dataAnalyticsCourse = {
  color: "#E0F2FE",
  description:
    "Query relational datasets with SQL, analyze product metrics, and build executive KPI insights.",
  estimatedTime: "20–25 hours",
  id: "data-analytics-sql",
  intro:
    "Every high-performing tech team relies on trustworthy data to make product, growth, and engineering decisions. In this course, you will master SQL querying, multi-table joins, cohort aggregations, data cleaning, and clear metric storytelling.",
  level: "Beginner to Intermediate",
  title: "Data Analytics & SQL",
  careerTrack: "fullstack-engineering" as const,
  targetCareerStage: "year-2" as const,
  skillsTaught: [
    "SQL Queries",
    "Joins & Aggregations",
    "Window Functions",
    "KPI & Cohort Analytics",
    "Data Storytelling",
  ],
  modules: [
    {
      id: "data-sql-module-1",
      title: "SQL Querying Essentials",
      summary:
        "Retrieve, filter, sort, and inspect structured datasets accurately using core SQL statements.",
      topics: [
        {
          title: "SELECT, WHERE & Filtering Logic",
          description:
            "Extract targeted rows cleanly using comparison operators, IN lists, and NULL-safe filters.",
          keyPoints: [
            "Selecting explicit columns instead of SELECT * in production queries",
            "Filtering with AND, OR, BETWEEN, IN, and LIKE patterns",
            "Handling NULL correctly using IS NULL / IS NOT NULL",
            "Sorting and limiting outputs with ORDER BY and LIMIT",
          ],
          content: `
          # Speaking the Language of Data
          SQL lets you answer real business questions directly from the source of truth in seconds.

          \`\`\`sql
          SELECT id, title, price_usd
          FROM courses
          WHERE is_published = TRUE AND price_usd > 0
          ORDER BY price_usd DESC
          LIMIT 10;
          \`\`\`

          # Why This Matters (Professional Insight)
          Knowing why \`column = NULL\` fails (and using \`IS NULL\` instead) prevents silent reporting bugs in financial and growth dashboards.
          `,
          practical:
            "Write a SQL query returning the top 5 most recently enrolled learners in the frontend-engineering track.",
        },
        {
          title: "Aggregations, GROUP BY & HAVING",
          description:
            "Summarize thousands of rows into revenue totals, averages, and active learner counts.",
          keyPoints: [
            "Using COUNT(*), COUNT(DISTINCT), SUM, AVG, MIN, and MAX",
            "Grouping metrics by category, track, or calendar month",
            "Difference between WHERE (before grouping) and HAVING (after grouping)",
            "Avoiding double-counting traps with DISTINCT",
          ],
          content: `
          # Turning Rows Into KPIs
          \`\`\`sql
          SELECT career_track, COUNT(DISTINCT user_id) AS active_learners
          FROM enrollments
          WHERE enrolled_at >= '2026-01-01'
          GROUP BY career_track
          HAVING COUNT(DISTINCT user_id) >= 10;
          \`\`\`

          # Why This Matters (Professional Insight)
          Understanding the execution order (\`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY\`) makes complex analytics queries intuitive.
          `,
          practical:
            "Write a query calculating total gross revenue and enrollment count per course, filtering to courses earning over $500.",
        },
        {
          title: "Data Cleaning & CASE Expressions",
          description:
            "Normalize messy strings, bucket numeric ranges, and handle missing values cleanly inside SQL.",
          keyPoints: [
            "Categorizing scores and tiers with CASE WHEN ... END",
            "Replacing NULL values safely with COALESCE()",
            "Standardizing text with LOWER(), TRIM(), and date truncation",
            "Validating row counts before and after cleanup steps",
          ],
          content: `
          # Real-World Data Is Always Messy
          \`\`\`sql
          SELECT
            user_id,
            CASE
              WHEN score >= 85 THEN 'Distinction'
              WHEN score >= 70 THEN 'Passed'
              ELSE 'Needs Review'
            END AS grade_band
          FROM test_attempts;
          \`\`\`

          # Why This Matters (Professional Insight)
          Analysts who check for duplicates, NULLs, and timezone mismatches build executive trust quickly.
          `,
          practical:
            "Use a CASE expression to classify learners into Explorer (<25%), Builder (25–64%), and Practitioner (65%+) based on readiness_pct.",
        },
      ],
      challengePrompt:
        "An executive report shows inflated enrollment revenue because refunded orders and duplicate webhook rows were included. How do you audit and fix the SQL query?",
      challengeGuidance: [
        "Filter explicitly for status = 'completed' and exclude refunded records.",
        "Deduplicate by unique order_id using COUNT(DISTINCT order_id) or a CTE.",
        "Reconcile total revenue against the payment processor ledger before publishing.",
      ],
    },
    {
      id: "data-sql-module-2",
      title: "Joins, CTEs & Multi-Table Analysis",
      summary:
        "Combine normalized tables safely without fanning out counts, and organize multi-step logic with readable CTEs.",
      topics: [
        {
          title: "INNER, LEFT & Anti-Joins",
          description:
            "Merge user, course, and assessment tables accurately while preserving unmatched records when needed.",
          keyPoints: [
            "INNER JOIN for matched records vs. LEFT JOIN to keep zero-activity rows",
            "Finding inactive users via LEFT JOIN ... WHERE right.id IS NULL",
            "Preventing accidental fan-out multiplication in many-to-many joins",
            "Using clear table aliases for readability",
          ],
          content: `
          # Answering Cross-Table Questions
          Want to find learners who signed up but haven't enrolled in any course yet? Use a **LEFT JOIN anti-join**:
          \`\`\`sql
          SELECT u.id, u.email
          FROM users u
          LEFT JOIN enrollments e ON e.user_id = u.id
          WHERE e.id IS NULL;
          \`\`\`

          # Why This Matters (Professional Insight)
          Accidental join fan-out is the #1 cause of wildly inflated SUM() totals in analytics dashboards.
          `,
          practical:
            "Write a LEFT JOIN query listing all courses alongside their enrollment count, including courses with 0 enrollments.",
        },
        {
          title: "Common Table Expressions (CTEs)",
          description:
            "Break intricate analytics questions into clean, step-by-step named query blocks using WITH.",
          keyPoints: [
            "Structuring multi-stage pipelines with WITH step_1 AS (...)",
            "Pre-aggregating tables inside CTEs before joining to prevent fan-out",
            "Replacing unreadable deeply nested subqueries",
            "Testing each CTE stage independently",
          ],
          content: `
          # Readable SQL Scales Across Teams
          \`\`\`sql
          WITH course_sales AS (
            SELECT course_id, COUNT(*) AS sales, SUM(amount_usd) AS gross
            FROM payments
            WHERE status = 'paid'
            GROUP BY course_id
          )
          SELECT c.title, COALESCE(cs.sales, 0) AS sales, COALESCE(cs.gross, 0) AS gross
          FROM courses c
          LEFT JOIN course_sales cs ON cs.course_id = c.id;
          \`\`\`

          # Why This Matters (Professional Insight)
          Pre-aggregating inside a CTE before joining guarantees clean, bug-free numbers and self-documenting code.
          `,
          practical:
            "Refactor a nested subquery into two clear CTEs: one summarizing passed tests per user, and one joining to the users table.",
        },
        {
          title: "Window Functions for Rankings & Trends",
          description:
            "Compute running totals, top-N per group, and period-over-period growth without collapsing rows.",
          keyPoints: [
            "ROW_NUMBER(), RANK(), and DENSE_RANK() with PARTITION BY",
            "Running cumulative revenue with SUM() OVER (ORDER BY month)",
            "Month-over-month deltas using LAG() and LEAD()",
            "Selecting the latest record per user cleanly",
          ],
          content: `
          # Analytics Superpowers With OVER()
          Window functions calculate across related rows while preserving row-level detail:
          \`\`\`sql
          SELECT
            month,
            monthly_revenue,
            SUM(monthly_revenue) OVER (ORDER BY month) AS cumulative_revenue
          FROM monthly_summary;
          \`\`\`

          # Why This Matters (Professional Insight)
          Window functions unlock retention curves, leaderboards, and funnel analysis in a fraction of the code.
          `,
          practical:
            "Use ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY passed_at DESC) to retrieve each learner's most recent Reflections score.",
        },
      ],
      challengePrompt:
        "You need to report each Mentor's top-performing course by net revenue alongside their cumulative monthly revenue growth. How do you structure the query?",
      challengeGuidance: [
        "Build a base CTE aggregating paid orders by mentor_id, course_id, and month.",
        "Use RANK() OVER (PARTITION BY mentor_id ORDER BY net_revenue DESC) to pick the #1 course.",
        "Use SUM() OVER (PARTITION BY mentor_id ORDER BY month) for cumulative growth.",
      ],
    },
    {
      id: "data-sql-module-3",
      title: "Product Metrics, Funnels & Cohorts",
      summary:
        "Define North Star metrics, measure conversion funnels, and track cohort retention over time.",
      topics: [
        {
          title: "Conversion Funnel Analysis",
          description:
            "Measure step-by-step drop-off from signup to course completion and Mentor graduation.",
          keyPoints: [
            "Defining unambiguous funnel steps and conversion windows",
            "Pinpointing the single largest drop-off bottleneck",
            "Segmenting funnels by acquisition channel or career track",
            "Pairing funnel numbers with qualitative user feedback",
          ],
          content: `
          # Finding Highest-Leverage Growth Wins
          If 1,000 members sign up, 600 start a course, and 180 finish Module 1, improving the **Start → Module 1** rate from 30% to 45% yields far bigger gains than tweaking the landing page color.

          # Why This Matters (Professional Insight)
          Product-minded analysts focus teams on the exact step where the most user value is leaking.
          `,
          practical:
            "Compute step-to-step conversion rates for a 4-stage funnel: Signup (500) → Pathway Set (350) → Course Started (210) → Test Passed (105).",
        },
        {
          title: "Cohort Retention & Engagement",
          description:
            "Group learners by signup month to see whether product improvements actually keep people returning.",
          keyPoints: [
            "Why blended retention hides churn behind new signup growth",
            "Reading a Month-0 / Month-1 / Month-3 cohort retention matrix",
            "Identifying 'aha moment' behaviors correlated with retention",
            "Tracking Weekly Active Learners vs. total registered accounts",
          ],
          content: `
          # Measuring True Product Health
          Total signups only go up—that makes it a vanity metric. **Cohort retention** reveals whether learners from March are still progressing in June.

          # Why This Matters (Professional Insight)
          Cohort analysis is essential for evaluating whether a new feature truly improved long-term learning outcomes.
          `,
          practical:
            "Explain how you would test whether joining a Study Cohort correlates with higher 30-day course completion.",
        },
        {
          title: "A/B Experimentation Basics",
          description:
            "Evaluate feature changes rigorously using control vs. treatment groups and guardrail metrics.",
          keyPoints: [
            "Forming a clear falsifiable hypothesis before launching",
            "Random assignment and avoiding peeking too early",
            "Monitoring guardrail metrics (latency, error rate, refunds)",
            "Distinguishing statistical significance from practical impact",
          ],
          content: `
          # Decisions Backed by Evidence
          A clean experiment defines one primary success metric (e.g., Diagnostic completion rate) and two guardrail metrics (e.g., signup drop-off, support tickets) before traffic splits 50/50.

          # Why This Matters (Professional Insight)
          Experiment rigor prevents teams from celebrating random noise as a win.
          `,
          practical:
            "Write an A/B test hypothesis, primary metric, and guardrail metric for adding a Skill Radar Diagnostic banner on HomeScreen.",
        },
      ],
      challengePrompt:
        "Weekly signups grew 40% this month, yet course completions stayed flat. How do you investigate what is happening?",
      challengeGuidance: [
        "Break down the Signup → First Lesson → Module 1 funnel by weekly signup cohort.",
        "Segment by track and device type to spot broken flows or mismatched audience traffic.",
        "Present the biggest drop-off step with 2 concrete product recommendations.",
      ],
    },
    {
      id: "data-sql-module-4",
      title: "Dashboards & Executive Data Storytelling",
      summary:
        "Choose clear chart types, eliminate visual clutter, and present actionable recommendations to stakeholders.",
      topics: [
        {
          title: "Choosing the Right Visual Chart",
          description:
            "Match data relationships to line charts, bar charts, tables, and funnel visuals.",
          keyPoints: [
            "Line charts for time-series trends; horizontal bars for category rankings",
            "Avoiding cluttered pie charts with more than 3–4 slices",
            "Starting bar chart axes at zero to avoid misleading visual distortion",
            "Highlighting one key takeaway with clear titles and annotations",
          ],
          content: `
          # Clarity Beats Decoration
          Title your chart with the insight (*"Year 1 Completion Rose 18% After Adding Sandbox Labs"*) rather than a generic label (*"Completion Chart"*).

          # Why This Matters (Professional Insight)
          Stakeholders remember clear stories with concrete recommendations, not raw spreadsheets.
          `,
          practical:
            "Select the best chart type for (a) monthly Mentor payouts over 12 months, (b) enrollments by track, and (c) 4-step conversion funnel.",
        },
        {
          title: "Writing Crisp Executive Summaries",
          description:
            "Lead with the bottom-line recommendation, supporting evidence, risks, and next steps.",
          keyPoints: [
            "Pyramid Principle: answer first, supporting data second",
            "Quantifying opportunity size in users, hours, or dollars",
            "Explicitly noting data caveats and sample limitations",
            "Assigning clear owners and next-quarter review checkpoints",
          ],
          content: `
          # The 3-Part Executive Memo
          1. **Headline Finding:** What changed and why it matters.
          2. **Evidence:** 2–3 clean verified metrics with timeframe.
          3. **Recommended Action:** Specific next step with expected impact.

          # Why This Matters (Professional Insight)
          Strong communication turns technical SQL skills into strategic influence across the entire organization.
          `,
          practical:
            "Write a 4-sentence executive summary recommending which Knowledge City course needs an interactive lab next based on drop-off data.",
        },
        {
          title: "Data Quality & Metric Governance",
          description:
            "Keep dashboards trustworthy with documented metric definitions and automated freshness checks.",
          keyPoints: [
            "Maintaining a single shared definition for 'Active Learner' and 'Net Revenue'",
            "Adding automated alerts for missing daily pipeline runs or sudden 0-row drops",
            "Peer-reviewing critical SQL models just like application code",
            "Respecting user privacy by aggregating PII before sharing reports",
          ],
          content: `
          # Trust Takes Months to Build and One Bad Number to Lose
          Document metric formulas in version control and never expose raw personal emails or KYC IDs inside analytics exports.

          # Why This Matters (Professional Insight)
          Reliable, privacy-conscious analytics practices are essential for senior data and engineering leadership.
          `,
          practical:
            "Write a 3-point data quality checklist to verify before sending a monthly revenue report to leadership.",
        },
      ],
      challengePrompt:
        "Marketing and Finance report two different numbers for 'Monthly Active Mentors' in the same board meeting. How do you resolve this permanently?",
      challengeGuidance: [
        "Compare both SQL definitions side by side (date timezone, activity event criteria, status filters).",
        "Align stakeholders on one canonical definition stored in a single shared view/table.",
        "Add automated daily reconciliation checks and document the formula clearly.",
      ],
    },
  ],
  outcomes: [
    "Write clean, accurate SQL queries using filters, aggregations, and CASE logic",
    "Combine multi-table datasets safely with JOINs, CTEs, and window functions",
    "Analyze product funnels, cohort retention, and A/B experiments",
    "Design uncluttered KPI dashboards and executive data recommendations",
    "Enforce metric consistency, data quality, and learner privacy standards",
  ],
};

export default dataAnalyticsCourse;
