const aiPromptingCourse = {
  color: "#EDE9FE",
  description:
    "Master structured AI prompting, system instructions, reasoning workflows, and production prompt evaluation.",
  estimatedTime: "16–20 hours",
  id: "ai-prompting",
  intro:
    "Prompt engineering is a core modern superpower across engineering, design, research, and content creation. In this hands-on course, you will learn how large language models interpret instructions, design reliable multi-step prompt architectures, prevent hallucinations with grounding, and build repeatable evaluation rubrics for real work.",
  level: "Beginner to Intermediate",
  title: "AI Prompt Engineering",
  careerTrack: "fullstack-engineering" as const,
  targetCareerStage: "year-1" as const,
  skillsTaught: [
    "Prompt Architecture",
    "System Instructions",
    "Few-Shot Learning",
    "Structured Outputs",
    "AI Evaluation & Grounding",
  ],
  modules: [
    {
      id: "ai-prompt-module-1",
      title: "Foundations of Prompt Architecture",
      summary:
        "Understand how modern AI models process context, tokens, and instructions—and turn vague requests into high-precision prompts.",
      topics: [
        {
          title: "How LLMs Read Context & Instructions",
          description:
            "Learn how tokens, context windows, and attention shape every response an AI model generates.",
          keyPoints: [
            "Why clear role, context, task, and constraints dramatically improve accuracy",
            "How context windows and token limits affect long conversations",
            "Understanding temperature and determinism for creative vs. analytical work",
            "Separating instructions from raw user data using clear delimiters",
          ],
          content: `
          # Precision Beats Length
          Large Language Models predict the most probable continuation of your context. When a prompt is vague, the model has to guess your audience, format, and depth.

          ### The 5-Part Prompt Blueprint (R-C-T-F-C)
          1. **Role:** Who should the model act as? (e.g., *Senior Frontend Accessibility Reviewer*)
          2. **Context:** What background facts, audience, or constraints apply?
          3. **Task:** What exact action must be performed?
          4. **Format:** Bullet list, JSON schema, Markdown table, or 3-sentence summary?
          5. **Constraints:** Word limits, tone, excluded topics, and citation rules.

          # Why This Matters (Professional Insight)
          Teams save hours every week when they standardize reusable prompt blueprints instead of re-explaining context from scratch.
          `,
          practical:
            "Take a vague prompt like 'Explain CSS Grid' and rewrite it using the 5-part R-C-T-F-C blueprint tailored for an intern frontend engineer building a dashboard.",
        },
        {
          title: "Zero-Shot vs. Few-Shot Prompting",
          description:
            "Show models concrete input-output examples to lock in tone, structure, and edge-case handling.",
          keyPoints: [
            "When zero-shot instructions are enough vs. when examples are essential",
            "Designing 2–4 diverse few-shot examples covering edge cases",
            "Preventing bias by balancing example categories",
            "Using XML tags or Markdown headers to separate examples cleanly",
          ],
          content: `
          # Show, Don't Just Tell
          Describing a writing style or classification rule in words takes paragraphs. Providing **3 concrete Input → Output examples** aligns the model immediately.

          ### Example Structure
          \`\`\`
          Classify each customer message into [Billing, Technical, Feature Request].

          Input: "My card was charged twice this month."
          Output: Billing

          Input: "Can we export reports to CSV?"
          Output: Feature Request
          \`\`\`

          # Why This Matters (Professional Insight)
          Few-shot prompting is the fastest way to achieve consistent output formatting without fine-tuning a custom model.
          `,
          practical:
            "Write a 3-shot prompt that converts messy meeting notes into standardized action items containing Owner, Deliverable, and Due Date.",
        },
        {
          title: "System Prompts & Persona Guardrails",
          description:
            "Define persistent behavioral boundaries, safety rules, and refusal patterns at the system layer.",
          keyPoints: [
            "Separating high-priority system instructions from untrusted user input",
            "Defining what the assistant should NOT do or invent",
            "Handling missing information gracefully ('Ask a clarifying question instead of guessing')",
            "Maintaining consistent brand voice across multi-turn chats",
          ],
          content: `
          # Setting Ground Rules Once
          System instructions establish the persistent contract for an AI assistant. Always specify fallback behavior: *"If required data is missing from the provided document, state what is missing rather than fabricating numbers."*

          # Why This Matters (Professional Insight)
          Well-crafted system guardrails turn fragile prototypes into dependable internal tools and customer-facing features.
          `,
          practical:
            "Draft a system prompt for a Knowledge City Career Coach that reviews work experience bullets without inventing fake metrics.",
        },
      ],
      challengePrompt:
        "Your team's AI assistant keeps writing overly long, generic answers that ignore your company's tone and occasionally invent product features. How do you redesign the prompt?",
      challengeGuidance: [
        "Introduce a strict system prompt defining role, concise length limits, and explicit 'do not invent features' guardrails.",
        "Add 3 concrete few-shot examples demonstrating ideal tone and refusal when info is missing.",
        "Separate reference product documentation from user questions using clear delimiters.",
      ],
    },
    {
      id: "ai-prompt-module-2",
      title: "Reasoning, Decomposition & Prompt Chaining",
      summary:
        "Tackle complex analytical, coding, and writing tasks by breaking them into verifiable reasoning steps and modular prompt chains.",
      topics: [
        {
          title: "Step-by-Step Reasoning & Problem Decomposition",
          description:
            "Guide models to analyze constraints and plan before producing final answers.",
          keyPoints: [
            "Breaking multi-constraint tasks into Plan → Draft → Critique → Final",
            "Asking for explicit assumptions before calculations or architecture choices",
            "Separating reasoning scratchpads from customer-ready output",
            "Spotting logical leaps in generated arguments",
          ],
          content: `
          # Think First, Answer Second
          When asked to solve a complex math, physics, or architecture problem in one shot, models often commit to an early mistake. Instructing the model to list assumptions, compare two approaches, and verify edge cases dramatically improves accuracy.

          # Why This Matters (Professional Insight)
          Structured decomposition mirrors how senior engineers and analysts work—and makes errors easy to spot and fix.
          `,
          practical:
            "Design a two-stage prompt that first audits a React component for accessibility bugs and then rewrites only the affected sections.",
        },
        {
          title: "Modular Prompt Chaining",
          description:
            "Connect focused single-purpose prompts into reliable multi-step workflows.",
          keyPoints: [
            "Why 3 focused prompts outperform 1 giant mega-prompt",
            "Passing structured summaries cleanly from Step 1 to Step 2",
            "Adding a dedicated 'Critic / Verifier' pass to catch flaws",
            "Reducing latency and cost by choosing the right model per step",
          ],
          content: `
          # Pipelines Over Monoliths
          Instead of asking one prompt to *"Research competitors, design a curriculum, write 10 lessons, and generate quiz questions,"* build a chain:
          1. **Prompt 1:** Extract key learning gaps into a structured outline.
          2. **Prompt 2:** Draft one module at a time from that outline.
          3. **Prompt 3:** Verify clarity, accuracy, and reading level against a rubric.

          # Why This Matters (Professional Insight)
          Chained workflows are modular, debuggable, and far easier to automate in real applications.
          `,
          practical:
            "Map out a 3-step prompt chain that turns a raw 30-minute video transcript into a blog post, 5 social hooks, and a 3-question quiz.",
        },
        {
          title: "Structured JSON & Schema-Driven Outputs",
          description:
            "Force deterministic data structures so AI outputs integrate cleanly with apps, spreadsheets, and APIs.",
          keyPoints: [
            "Defining explicit field names, types, enums, and null rules",
            "Validating generated JSON before rendering or saving to databases",
            "Using schemas for tagging, scoring rubrics, and entity extraction",
            "Handling schema parse retries gracefully",
          ],
          content: `
          # Bridging AI and Software Engineering
          Free-form prose is hard for software to parse. Defining an explicit JSON schema—with exact field types and allowed enum values—lets you plug AI directly into dashboards, forms, and workflows.

          # Why This Matters (Professional Insight)
          Structured outputs are the foundation of production AI apps, agents, and automated data pipelines.
          `,
          practical:
            "Write a prompt and JSON schema that extracts job title, required skills, seniority level, and missing skills from any job description.",
        },
      ],
      challengePrompt:
        "A single 900-word mega-prompt that summarizes legal contracts and flags risks misses clauses 30% of the time. How would you re-architect it?",
      challengeGuidance: [
        "Split the workflow into Clause Extraction (JSON) → Risk Evaluation per Clause → Executive Summary.",
        "Add a verification step that quotes the exact source paragraph for every flagged risk.",
        "Require an explicit 'No Risk Found' enum rather than letting the model skip sections silently.",
      ],
    },
    {
      id: "ai-prompt-module-3",
      title: "Grounding, Multimodal & Domain Prompting",
      summary:
        "Eliminate hallucinations with source grounding and apply specialized prompting patterns for code, visuals, design, and learning.",
      topics: [
        {
          title: "Grounding & Anti-Hallucination Patterns",
          description:
            "Anchor responses strictly to verified documents, data tables, and citations.",
          keyPoints: [
            "Closed-book vs. open-book (RAG / document-grounded) prompting",
            "Requiring inline quotes or source IDs for every factual claim",
            "Teaching models to output 'Not found in provided sources' reliably",
            "Cross-checking numerical calculations with code or explicit steps",
          ],
          content: `
          # Trust Through Evidence
          AI hallucinations happen when a model fills knowledge gaps with plausible-sounding guesses. Always supply authoritative reference excerpts and instruct: *"Answer ONLY using the provided context. Cite the section title for every claim."*

          # Why This Matters (Professional Insight)
          Grounded prompts are mandatory in education, finance, healthcare, legal, and enterprise engineering workflows.
          `,
          practical:
            "Create a document-grounded Q&A prompt that answers student syllabus questions strictly from pasted course notes with section citations.",
        },
        {
          title: "Prompting for Code, Debugging & UI Design",
          description:
            "Accelerate software development and design exploration without introducing subtle bugs.",
          keyPoints: [
            "Providing stack versions, file interfaces, and error logs for accurate debugging",
            "Requesting edge-case unit tests alongside implementation code",
            "Generating design critiques, microcopy variants, and WCAG audits",
            "Reviewing every AI-generated diff like a human PR",
          ],
          content: `
          # Pair Programming With Precision
          Great technical prompts specify the exact language, framework version, types, and constraints (*"TypeScript React functional component, no external libraries, handle empty array and loading state"*).

          # Why This Matters (Professional Insight)
          Engineers who prompt clearly and verify rigorously ship higher-quality code faster—without accumulating hidden technical debt.
          `,
          practical:
            "Draft a debugging prompt template that captures expected behavior, actual output, minimal reproduction snippet, and environment details.",
        },
        {
          title: "Visual & Creative Direction Prompting",
          description:
            "Direct AI image, video, and storytelling tools with art-director clarity.",
          keyPoints: [
            "Specifying subject, composition, lighting, color palette, and camera framing",
            "Avoiding generic buzzwords in favor of concrete visual references",
            "Maintaining consistent brand aesthetics across a content campaign",
            "Iterating one visual variable at a time for predictable refinement",
          ],
          content: `
          # Prompting Like an Art Director
          Strong creative prompts describe concrete visual structure: **Subject + Action + Setting + Composition/Angle + Lighting + Palette + Medium**.

          # Why This Matters (Professional Insight)
          Creative directors and content creators who articulate visual intent clearly produce standout campaign assets in minutes.
          `,
          practical:
            "Write a detailed visual direction prompt for a clean, modern course thumbnail for an Applied Physics course.",
        },
      ],
      challengePrompt:
        "A student uses AI to study for technical interviews, but the AI gives outdated API syntax and subtly wrong explanations. What prompting system fixes this?",
      challengeGuidance: [
        "Paste official documentation excerpts into the prompt as grounded source truth.",
        "Instruct the model to quiz the student actively and explain trade-offs rather than dumping answers.",
        "Require runnable verification examples and explicit version numbers.",
      ],
    },
    {
      id: "ai-prompt-module-4",
      title: "Prompt Evaluation, Safety & Career Positioning",
      summary:
        "Test prompts systematically with golden datasets, defend against prompt injection, and build an AI workflow portfolio.",
      topics: [
        {
          title: "Building Golden Test Sets & Rubrics",
          description:
            "Measure prompt quality objectively instead of relying on 'vibes' from a single run.",
          keyPoints: [
            "Creating 15–30 representative test cases including tricky edge cases",
            "Scoring outputs on Accuracy, Completeness, Format, and Tone",
            "Version-controlling prompt iterations and tracking score improvements",
            "Comparing cost, latency, and quality across prompt versions",
          ],
          content: `
          # If You Don't Measure It, You're Guessing
          Professional AI practitioners treat prompts like production code. Whenever you edit a prompt to fix one case, run your full **golden test set** to verify you didn't break five other cases.

          # Why This Matters (Professional Insight)
          Evaluation discipline is the #1 differentiator between hobbyist AI users and hired AI Product / Prompt Engineers.
          `,
          practical:
            "Design a 5-criterion scoring rubric (1–5 scale) and 5 edge-case test inputs for an AI resume bullet improver.",
        },
        {
          title: "Prompt Security & Injection Defense",
          description:
            "Protect AI-powered workflows from prompt injection, data leakage, and unsafe actions.",
          keyPoints: [
            "Recognizing direct and indirect prompt injection attacks",
            "Treating all external user text and web pages as untrusted data",
            "Enforcing least-privilege tool permissions and human-in-the-loop approvals",
            "Never placing secrets or private keys inside prompts",
          ],
          content: `
          # Security-First AI Workflows
          Never rely on a polite sentence in your prompt as your only security barrier. Enforce permissions, data access checks, and validation in deterministic application code outside the model.

          # Why This Matters (Professional Insight)
          Companies urgently need builders who combine AI capability with responsible security engineering.
          `,
          practical:
            "Identify 3 ways an attacker could manipulate an AI support bot with access to user emails, and specify deterministic code safeguards for each.",
        },
        {
          title: "Packaging Reusable AI Playbooks for Your Career",
          description:
            "Document measurable productivity gains and showcase AI workflows in your portfolio.",
          keyPoints: [
            "Turning ad-hoc prompts into documented team playbooks",
            "Quantifying time saved, error reduction, or quality gains",
            "Building a public showcase of evaluated AI workflows",
            "Staying adaptable as models evolve",
          ],
          content: `
          # From User to AI Workflow Architect
          Document your best prompt chains with before/after benchmarks, evaluation results, and failure modes handled. Sharing reusable playbooks positions you as a force multiplier on any team.

          # Why This Matters (Professional Insight)
          Every field—engineering, design, marketing, physics, and education—rewards professionals who build reliable AI systems.
          `,
          practical:
            "Create a 1-page AI Playbook for your target career track detailing the problem, prompt architecture, test cases, and measured outcome.",
        },
      ],
      challengePrompt:
        "You improved a customer-support prompt and it looks great on 2 sample tickets, so leadership wants to deploy it immediately to 50,000 users. What steps do you take first?",
      challengeGuidance: [
        "Run the updated prompt against a diverse golden dataset of at least 30 real historical tickets, including edge cases and angry/ambiguous messages.",
        "Score factual grounding, schema validity, and injection resilience before shipping.",
        "Roll out gradually with human review on flagged low-confidence responses.",
      ],
    },
  ],
  outcomes: [
    "Design high-precision prompts using Role, Context, Task, Format, and Constraints",
    "Apply few-shot prompting, prompt chaining, and structured JSON schemas reliably",
    "Prevent hallucinations with source grounding and citation-backed workflows",
    "Evaluate prompt iterations systematically using golden datasets and rubrics",
    "Defend AI workflows against prompt injection and package career-ready playbooks",
  ],
};

export default aiPromptingCourse;
