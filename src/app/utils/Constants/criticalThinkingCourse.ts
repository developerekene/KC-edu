const criticalThinkingCourse = {
  color: "#ECFEFF",
  description:
    "Analyze arguments clearly, spot cognitive biases, and make sound decisions under pressure.",
  estimatedTime: "12–16 hours",
  id: "critical-thinking",
  intro:
    "Critical thinking is the disciplined skill of questioning assumptions, evaluating evidence objectively, and reasoning through complex problems before jumping to conclusions. In this course, you’ll learn how to separate emotion from logic, dissect deductive and inductive arguments, recognize common cognitive biases and fallacies, and apply structured frameworks to real-world decisions.",
  level: "Beginner",
  title: "Critical Thinking",
  careerTrack: "critical-thinking-leadership" as const,
  targetCareerStage: "year-3" as const,
  skillsTaught: ["Logic & Reasoning", "Bias Detection", "Decision Frameworks", "Root-Cause Analysis"],
  modules: [
    {
      id: "critical-thinking-module-1",
      title: "Foundations of Critical Thinking",
      summary:
        "Discover what sets deliberate reasoning apart from snap reactions. This module introduces essential intellectual standards, powerful questioning habits, and curiosity-driven inquiry.",
      topics: [
        {
          title: "What is Critical Thinking?",
          description:
            "Define critical thinking as objective, evidence-based evaluation rather than cynicism or overthinking.",
          keyPoints: [
            "Analyzing claims before accepting or rejecting them",
            "Difference between critical thinking and simply being negative",
            "Key traits: open-mindedness, intellectual humility, and evidence focus",
            "Separating facts, interpretations, and personal opinions",
          ],
          content: `
          # Clear Thinking in a Noisy World
          Every day we encounter headlines, advice, metrics, and urgent requests. **Critical thinking** is the intentional habit of pausing to examine *why* a claim might be true—or flawed—before acting on it.

          ### Critical Thinking Is NOT:
          - Arguing just to win or look smart
          - Rejecting every idea automatically
          - Relying solely on gut instinct

          ### What Critical Thinkers Do Instead
          1. **Clarify the claim:** What exactly is being asserted?
          2. **Check the evidence:** Is it backed by verifiable facts or anecdote?
          3. **Consider alternatives:** What else could explain the same outcome?

          # Why This Matters (Professional Insight)
          Whether debugging a software outage, evaluating a business pitch, or managing a city crisis simulation, structured thinking prevents costly rushed mistakes.
          `,
          practical:
            "Pick one bold claim from today's news or social media. Write down (1) the exact claim, (2) what evidence is offered, and (3) what evidence is missing.",
        },
        {
          title: "Thinking vs. Reacting",
          description:
            "Recognize fast, automatic reactions and create space for deliberate analytical reasoning.",
          keyPoints: [
            "Fast intuitive reactions (System 1) vs. deliberate analysis (System 2)",
            "Triggers that push people into reactive decisions (urgency, fear, ego)",
            "Practical pause techniques before responding under pressure",
            "Turning emotional signals into questions rather than impulses",
          ],
          content: `
          # Slowing Down When Stakes Are High
          Human brains evolved to react quickly to immediate threats. While fast reactions help in physical emergencies, they often misfire in complex modern problems.

          ### Reaction vs. Response
          - **Reacting:** Immediate, defensive, based on habit or first impression
          - **Thinking:** Paused, curious, weighs second-order consequences

          ### The 10-Second Reset
          Before committing to a major decision, ask:
          *"Am I responding to the actual evidence in front of me, or am I reacting to pressure?"*

          # Why This Matters (Professional Insight)
          In leadership and engineering, the first loud alarm is rarely the root cause. Pausing long enough to verify facts saves teams from fixing the wrong problem.
          `,
          practical:
            "Recall a recent hasty decision or reply you wish you had handled differently. Write down what triggered the reaction and one question that would have slowed you down.",
        },
        {
          title: "Questions That Drive Thinking",
          description:
            "Use targeted Socratic questions to uncover hidden assumptions and blind spots.",
          keyPoints: [
            "Clarifying questions ('What do we mean by...?')",
            "Probing assumptions ('What are we taking for granted?')",
            "Evidence questions ('How do we know this is reliable?')",
            "Consequence questions ('What happens six months after this choice?')",
          ],
          content: `
          # Better Questions Unlock Better Answers
          Great thinkers don't just have quick answers—they ask sharper questions that expose weak spots early.

          ### Four High-Leverage Questions
          1. **Clarity:** "Can you give a concrete example?"
          2. **Assumptions:** "What would have to be true for this plan to fail?"
          3. **Evidence:** "What data supports this vs. what is guesswork?"
          4. **Perspective:** "Who disagrees, and what is their strongest point?"

          # Why This Matters (Professional Insight)
          Asking calm, clarifying questions elevates every team discussion—without turning conversations into ego battles.
          `,
          practical:
            "Take a current goal or project plan and write one assumption you're making without proof, plus one question to test whether that assumption holds.",
        },
        {
          title: "Clarity, Accuracy & Relevance",
          description:
            "Apply core intellectual standards to test whether information actually helps solve the problem.",
          keyPoints: [
            "Clarity: Removing ambiguity and vague buzzwords",
            "Accuracy: Verifying whether statements match reality",
            "Relevance: Filtering out distracting facts that don't affect the decision",
            "Precision: Seeking measurable numbers rather than 'better' or 'lots'",
          ],
          content: `
          # Quality Filters for Information
          A statement can be 100% true and still completely useless if it is irrelevant to the decision at hand.

          ### Three Essential Filters
          - **Clarity:** Replace "improve engagement" with "increase weekly module completions by 15%."
          - **Accuracy:** Check primary sources before repeating a statistic.
          - **Relevance:** Ask whether a piece of information actually changes your decision.

          # Why This Matters (Professional Insight)
          Clear specifications and relevant metrics keep meetings short, code focused, and strategies measurable.
          `,
          practical:
            "Rewrite a vague statement like 'Users don't like the app' into a clear, accurate, and measurable problem statement.",
        },
        {
          title: "Intellectual Curiosity",
          description:
            "Cultivate the willingness to explore unfamiliar viewpoints and revise beliefs when evidence changes.",
          keyPoints: [
            "Curiosity over defensiveness when proven wrong",
            "Steelmanning: understanding the strongest version of an opposing view",
            "Seeking disconfirming evidence actively",
            "Updating conclusions gracefully as new facts arrive",
          ],
          content: `
          # Treating Changing Your Mind as Progress
          True intellectual strength isn't defending your first opinion forever—it's caring more about getting the truth right than looking right initially.

          ### The Steelman Habit
          Before dismissing an opposing idea, summarize the **strongest, fairest version** of that viewpoint until the other person would say, *"Yes, that's what I mean."*

          # Why This Matters (Professional Insight)
          Curious learners adapt fastest in technology and business because they test new ideas honestly instead of clinging to outdated habits.
          `,
          practical:
            "Choose a topic you hold a strong opinion on and write two fair sentences summarizing the best argument from the other side.",
        },
      ],
      challengePrompt:
        "During a Water Supply Crisis, an official demands immediate city-wide rationing without checking pipeline leak data. Which foundational critical thinking habits should guide your response?",
      challengeGuidance: [
        "Pause fast panic reactions and ask clarifying questions about where water loss occurs",
        "Separate emotional urgency from verifiable reservoir and pipe leakage data",
        "Check whether pipe repairs are more relevant to long-term supply than rationing alone",
        "Compare second-order impacts on both public trust and sustainability",
      ],
    },
    {
      id: "critical-thinking-module-2",
      title: "Logic & Reasoning",
      summary:
        "Learn the structural anatomy of sound arguments. You’ll distinguish premises from conclusions, compare deductive and inductive reasoning, separate correlation from causation, and spot weak claims.",
      topics: [
        {
          title: "Arguments & Conclusions",
          description:
            "Break any persuasive claim into its supporting premises and final conclusion.",
          keyPoints: [
            "Identifying conclusion indicator words (therefore, thus, so)",
            "Identifying premise indicator words (because, since, given that)",
            "Distinguishing unsupported assertions from structured arguments",
            "Spotting hidden or unstated premises",
          ],
          content: `
          # The Anatomy of an Argument
          In critical thinking, an **argument** isn't a shouting match—it is a set of reasons (**premises**) offered to support a claim (**conclusion**).

          ### Example Breakdown
          - **Premise 1:** Broken pipes lose 35% of our treated water daily.
          - **Premise 2:** Fixing leaks permanently stops that loss without angering residents.
          - **Conclusion:** Therefore, repairing pipelines should be prioritized first.

          # Why This Matters (Professional Insight)
          Once you map premises and conclusions clearly, you can verify each premise independently instead of debating vague feelings.
          `,
          practical:
            "Read a short opinion paragraph and underline the main conclusion, then list the premises used to support it.",
        },
        {
          title: "Deductive vs. Inductive Reasoning",
          description:
            "Understand when logic guarantees a conclusion vs. when evidence makes a conclusion probable.",
          keyPoints: [
            "Deductive reasoning: general rules applied to specific cases (certainty if valid)",
            "Inductive reasoning: patterns from observations generalized to predictions (probability)",
            "Valid vs. sound deductive arguments",
            "How sample size and diversity affect inductive strength",
          ],
          content: `
          # Certainty vs. Probability
          Not all reasoning works the same way:

          ### 1. Deductive Reasoning (Top-Down)
          If the rules are true and the structure is valid, the conclusion **must** follow:
          - All verified Mentors have passed at least one skill test.
          - Maya is a verified Mentor.
          - Therefore, Maya passed at least one skill test.

          ### 2. Inductive Reasoning (Bottom-Up)
          Draws likely conclusions from observed patterns:
          - Every student who practiced coding daily scored over 80%.
          - Therefore, daily coding practice probably improves scores.

          # Why This Matters (Professional Insight)
          Software logic is strictly deductive, while user research and forecasting are inductive. Mixing them up leads to either overconfidence in small samples or rigid thinking where uncertainty exists.
          `,
          practical:
            "Write one everyday example of a deductive conclusion and one example of an inductive generalization based on observation.",
        },
        {
          title: "Cause vs. Correlation",
          description:
            "Avoid mistaking two events that happen together for proof that one caused the other.",
          keyPoints: [
            "Why two trends moving together doesn't prove causation",
            "Hidden third variables (confounders) explaining both trends",
            "Reverse causation pitfalls",
            "Controlled comparisons and testing mechanisms",
          ],
          content: `
          # Moving Together ≠ Causing Each Other
          Ice cream sales and sunburns both spike in July—not because ice cream causes sunburns, but because a **third variable** (hot summer weather) drives both!

          ### Three Checks Before Claiming Cause
          1. Did the proposed cause actually happen *before* the effect?
          2. Could a hidden factor explain both measurements?
          3. Is there a testable mechanism linking A to B?

          # Why This Matters (Professional Insight)
          Teams waste huge budgets chasing coincidences in analytics dashboards unless they test for confounding factors first.
          `,
          practical:
            "Think of two metrics that rise at the same time (e.g., umbrella sales and traffic delays) and identify the true underlying cause.",
        },
        {
          title: "Recognizing Weak Arguments",
          description:
            "Evaluate premise truth, relevance, and sufficiency to filter out fragile reasoning.",
          keyPoints: [
            "Checking whether premises are actually true",
            "Testing whether premises genuinely support the conclusion",
            "Spotting cherry-picked anecdotes presented as general proof",
            "Demanding proportional evidence for extraordinary claims",
          ],
          content: `
          # How Good Arguments Hold Up
          A strong argument passes two checks:
          1. **True & reliable premises**
          2. **Logical connection** strong enough to warrant the conclusion

          Watch out for **anecdotal cherry-picking**—highlighting one dramatic success story while ignoring 99 quiet failures.

          # Why This Matters (Professional Insight)
          Evaluating argument strength protects you from persuasive presentations that sound confident but lack solid backing.
          `,
          practical:
            "Inspect a product review or ad claim and list two ways its reasoning could be strengthened with better evidence.",
        },
      ],
      challengePrompt:
        "A dashboard shows that users who complete Course 1 also stay active longer—so a teammate concludes Course 1 causes retention and wants to force every user through it. How do you evaluate that claim?",
      challengeGuidance: [
        "Separate correlation (completion + retention appearing together) from proven causation",
        "Identify confounding variables such as highly motivated users naturally doing both",
        "Inspect the sample size and compare against users who picked other courses first",
        "Suggest testing a small change instead of rolling out a city-wide mandate on assumptions",
      ],
    },
    {
      id: "critical-thinking-module-3",
      title: "Biases & Logical Fallacies",
      summary:
        "Uncover the invisible mental shortcuts and persuasive traps that distort judgment. Learn how cognitive biases, emotions, fallacies, and group pressure influence decisions—and how to counter them.",
      topics: [
        {
          title: "Cognitive Biases",
          description:
            "Spot subtle mental shortcuts like confirmation bias and anchoring before they skew decisions.",
          keyPoints: [
            "Confirmation bias: noticing evidence that confirms existing beliefs",
            "Anchoring bias: over-relying on the very first number heard",
            "Availability heuristic: judging likelihood by vivid recent memories",
            "Practical debiasing checklists",
          ],
          content: `
          # Mental Shortcuts With Hidden Costs
          Even smart, experienced people fall into predictable **cognitive biases**—systematic patterns where intuition drifts away from reality.

          ### Three Everyday Biases
          - **Confirmation Bias:** Searching only for proof you're right while ignoring red flags.
          - **Anchoring:** Letting an initial price tag or estimate skew all later negotiations.
          - **Sunk Cost Fallacy:** Continuing a failing strategy simply because you already invested time or money.

          # Why This Matters (Professional Insight)
          You can't eliminate human bias by willpower alone—you counter it with structured checklists and diverse feedback.
          `,
          practical:
            "Write down one decision you're facing this week and list one piece of evidence you might be overlooking because of confirmation bias.",
        },
        {
          title: "Emotional Reasoning",
          description:
            "Separate genuine emotional signals from misleading conclusions ('I feel anxious, so it must fail').",
          keyPoints: [
            "What emotional reasoning is and why feelings aren't proof",
            "How stress narrows perspective and exaggerates worst-case outcomes",
            "Naming emotions calmly to reduce their grip on analysis",
            "Validating feelings while testing facts independently",
          ],
          content: `
          # Feelings Are Signals, Not Verdicts
          Fear, excitement, and frustration tell you what matters to you—but they are unreliable gauges of probability or truth.

          - *"I feel nervous about presenting, so my presentation will fail"* → **Emotional reasoning**
          - *"I feel nervous because this matters to me; let me review my outline objectively"* → **Balanced thinking**

          # Why This Matters (Professional Insight)
          Leaders and engineers who separate emotional intensity from objective risk make calmer calls during crises.
          `,
          practical:
            "Notice one anxious or frustrated thought you had recently and rewrite it separating the feeling from the verifiable facts.",
        },
        {
          title: "Common Logical Fallacies",
          description:
            "Identify classic reasoning errors including strawman, false dilemma, and ad hominem attacks.",
          keyPoints: [
            "Ad Hominem: attacking the person instead of their argument",
            "Strawman: distorting an opponent's position to knock it down easily",
            "False Dilemma: claiming only two extreme options exist",
            "Appeal to Popularity / Authority without supporting evidence",
          ],
          content: `
          # Spotting Flawed Reasoning Traps
          A **logical fallacy** is an argument pattern that feels persuasive on the surface while failing logically underneath:

          - **False Dilemma:** *"Either we ban all cars today or the city collapses."* (Ignores phased transit options)
          - **Strawman:** Misrepresenting someone's careful suggestion as an absurd extreme.
          - **Ad Hominem:** Dismissing an idea based on who said it rather than its merits.

          # Why This Matters (Professional Insight)
          Recognizing fallacies helps you keep discussions focused on real solutions instead of getting sidetracked by false choices or personal jabs.
          `,
          practical:
            "Spot one fallacy (false dilemma, strawman, or ad hominem) in a debate clip or article and write how a balanced response would reframe it.",
        },
        {
          title: "Social Influence & Groupthink",
          description:
            "Recognize conformity pressure in teams and encourage healthy constructive dissent.",
          keyPoints: [
            "Why cohesive teams suppress doubts to keep harmony (groupthink)",
            "The Asch conformity effect and silence in meetings",
            "Assigning a 'Devil's Advocate' or pre-mortem review",
            "Psychological safety for surfacing risks early",
          ],
          content: `
          # When Everyone Agrees Too Quickly
          **Groupthink** happens when the desire for harmony or speed silences valid doubts. Nobody speaks up, and a whole group walks straight into an avoidable failure.

          ### Antidotes to Groupthink
          - Collect anonymous or written ideas *before* open discussion
          - Ask explicitly: *"What haven't we considered that could break this plan?"*
          - Welcome respectful dissent as protection, not disloyalty

          # Why This Matters (Professional Insight)
          High-performing engineering and policy teams reward the person who catches a flaw early—even when everyone else loves the idea.
          `,
          practical:
            "Before your next group decision, run a 3-minute 'Pre-Mortem': imagine the plan failed a year from now and ask everyone to write why.",
        },
      ],
      challengePrompt:
        "During a tense meeting, everyone backs a popular idea immediately while dismissing the only skeptic as 'negative.' Which biases or social traps are present, and how would you intervene?",
      challengeGuidance: [
        "Spot groupthink and potential ad hominem dismissal of the skeptic",
        "Redirect attention from the speaker's tone back to the concrete risk raised",
        "Ask everyone to write down two potential failure points independently",
        "Evaluate trade-offs using agreed evidence criteria",
      ],
    },
    {
      id: "critical-thinking-module-4",
      title: "Problem Solving & Decision Making",
      summary:
        "Bring every critical thinking skill together in action. Define root problems accurately, weigh competing trade-offs objectively, apply repeatable frameworks, and turn outcomes into lasting judgment.",
      topics: [
        {
          title: "Defining the Real Problem",
          description:
            "Distinguish surface symptoms from root causes before brainstorming solutions.",
          keyPoints: [
            "Why solving symptoms creates recurring headaches",
            "Using the '5 Whys' root-cause technique",
            "Framing problems neutrally without baking in one premature solution",
            "Setting clear constraints (budget, time, impact)",
          ],
          content: `
          # A Well-Defined Problem Is Half-Solved
          If you frame a problem as *"We need more water trucks,"* you lock yourself into one narrow fix. Framing it as *"How do we stabilize clean water supply for all neighborhoods within budget?"* opens far smarter options like repairing leaking pipes.

          ### The 5 Whys Habit
          Ask *"Why?"* repeatedly until you move past surface symptoms down to the root system bottleneck.

          # Why This Matters (Professional Insight)
          Teams spend months building features or policies that solve the wrong problem because nobody paused for 15 minutes to define the root cause first.
          `,
          practical:
            "Take a recurring challenge in your studies or work and apply '5 Whys' to trace from the visible symptom down to its root cause.",
        },
        {
          title: "Evaluating Evidence",
          description:
            "Rank information sources by reliability, recency, sample quality, and potential conflicts of interest.",
          keyPoints: [
            "Primary data vs. secondhand summaries",
            "Checking sample size, bias, and recency",
            "Recognizing conflicts of interest and sponsorships",
            "Triangulating across multiple independent sources",
          ],
          content: `
          # Not All Evidence Carries Equal Weight
          Good decision makers weigh evidence carefully rather than counting every claim equally.

          ### Evidence Quality Checklist
          - **Source:** Is this direct measurement or third-hand rumor?
          - **Recency:** Has the situation changed since this data was collected?
          - **Independence:** Do two unrelated sources confirm the same finding?

          # Why This Matters (Professional Insight)
          Strong evidence filtering saves time and keeps high-stakes decisions grounded in reality.
          `,
          practical:
            "Compare two sources on the same topic—one promotional blog and one independent research summary—and score each on source quality and independence.",
        },
        {
          title: "Weighing Options & Trade-Offs",
          description:
            "Compare alternatives fairly across cost, risk, speed, and long-term sustainability.",
          keyPoints: [
            "Avoiding single-option tunnel vision (always generate 3+ options)",
            "Comparing short-term relief vs. long-term resilience",
            "Second-order thinking ('And then what?')",
            "Using simple weighted decision matrices",
          ],
          content: `
          # Every Choice Has a Trade-Off
          In complex systems—like running a city or architecting software—almost no choice gives 100% upside with zero downside.

          ### Second-Order Thinking
          - **First-order result:** Immediate strict penalties cut water use today.
          - **Second-order result:** Citizens lose trust, protest, and stop cooperating next month.

          Mapping both immediate and delayed impacts reveals which option holds up over time.

          # Why This Matters (Professional Insight)
          Great strategists evaluate options against second-order effects, not just whichever option looks easiest in the next five minutes.
          `,
          practical:
            "For an upcoming choice, list 3 alternatives and write both the 1-week consequence and the 6-month consequence for each.",
        },
        {
          title: "Decision-Making Frameworks",
          description:
            "Apply structured models like Decision Matrices and Reversible vs. Irreversible sorting.",
          keyPoints: [
            "Two-way doors (reversible experiments) vs. one-way doors (hard to undo)",
            "Building a weighted pros/criteria matrix",
            "Setting clear decision deadlines to avoid analysis paralysis",
            "Defining measurable success criteria before launch",
          ],
          content: `
          # Repeatable Frameworks Under Pressure
          Frameworks protect your judgment when stakes or stress run high:

          ### 1. Reversible vs. Irreversible Doors
          - **Reversible:** Decide fast, test small, learn, and adjust.
          - **Irreversible:** Slow down, gather stronger evidence, and review second-order effects.

          ### 2. Simple Criteria Matrix
          Score each option (1–5) across key priorities like **Cost**, **Impact**, and **Sustainability** so trade-offs become visible at a glance.

          # Why This Matters (Professional Insight)
          Frameworks give teams a shared, transparent language to resolve disagreements fairly.
          `,
          practical:
            "Score 3 study strategies or weekend project ideas on Impact, Effort, and Enjoyment (1–5 each) to see which ranks highest.",
        },
        {
          title: "Reflecting & Learning from Outcomes",
          description:
            "Review decisions after they play out without hindsight bias to sharpen future judgment.",
          keyPoints: [
            "Judging decision quality vs. lucky/unlucky outcomes",
            "Avoid hindsight bias ('I knew that would happen')",
            "Writing brief post-decision reflection notes",
            "Turning past mistakes into reusable rules of thumb",
          ],
          content: `
          # Closing the Learning Loop
          A good decision can occasionally have an unlucky outcome, and a reckless guess can occasionally get lucky. True growth comes from reviewing **how** you reasoned with the information available at the time.

          ### Three Reflection Questions
          1. What happened vs. what we expected?
          2. Which assumption turned out wrong—or right?
          3. What early signal will we watch next time?

          # Why This Matters (Professional Insight)
          Structured reflection transforms every challenge—even mistakes—into permanent wisdom you carry into the next decision.
          `,
          practical:
            "After completing a Challenge in Knowledge City (Game Mode or Coding Mode), write a 3-sentence reflection on which move had the biggest long-term effect and why.",
        },
      ],
      challengePrompt:
        "You must stabilize Knowledge City's water reserve with limited budget and falling public trust. How do you combine root-cause analysis, trade-off mapping, and a decision framework?",
      challengeGuidance: [
        "Define the root problem (leaking pipes + usage demand) instead of picking one rushed fix",
        "Generate at least three options balancing budget, trust, and sustainability",
        "Trace second-order impacts on citizen trust before committing",
        "Choose measurable targets and review results after each decision turn",
      ],
    },
  ],
  outcomes: [
    "Separate objective evidence from assumptions, hype, and impulse",
    "Break down complex arguments into clear premises and conclusions",
    "Distinguish deductive certainty, inductive patterns, and true causation",
    "Recognize and counter cognitive biases, logical fallacies, and groupthink",
    "Apply structured decision frameworks under uncertainty and pressure",
    "Reflect systematically on outcomes to sharpen everyday judgment",
  ],
};

export default criticalThinkingCourse;
