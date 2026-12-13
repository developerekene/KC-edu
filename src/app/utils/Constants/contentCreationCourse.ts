const contentCreationCourse = {
  color: "#FEF3C7",
  description:
    "Plan, script, shoot, edit, and grow high-retention educational videos, livestreams, and creator brands.",
  estimatedTime: "16–20 hours",
  id: "content-creation",
  intro:
    "Great creators turn complex ideas into compelling stories people watch to the end and share. Whether you are building a tech education channel, hosting live talks on Backpack, or growing a personal brand, this course teaches storytelling frameworks, mobile/studio lighting and audio, retention editing, and sustainable publishing systems.",
  level: "Beginner to Intermediate",
  title: "Content Creation & Video Storytelling",
  careerTrack: "product-design" as const,
  targetCareerStage: "year-1" as const,
  skillsTaught: [
    "Content Strategy",
    "Hook & Scriptwriting",
    "Camera, Lighting & Audio",
    "Video Editing & Pacing",
    "Live Streaming & Audience Growth",
  ],
  modules: [
    {
      id: "content-module-1",
      title: "Audience Positioning & Storytelling Frameworks",
      summary:
        "Define a distinct creator niche, craft irresistible opening hooks, and structure scripts that hold viewer attention.",
      topics: [
        {
          title: "Finding Your Niche & Content Pillars",
          description:
            "Position your channel around a clear audience transformation instead of random uploads.",
          keyPoints: [
            "Defining your ideal viewer's current struggle and desired outcome",
            "Selecting 3–4 repeatable content pillars (Tutorials, Breakdowns, Behind-the-Scenes, Live Talks)",
            "Packaging ideas BEFORE filming (title + thumbnail concept first)",
            "Building trust through authentic expertise rather than clickbait",
          ],
          content: `
          # Clarity Wins the Feed
          Viewers decide whether to subscribe within 10 seconds of seeing your profile. Answer clearly: **Who is this for, and what will they gain by following?**

          ### The 3-Pillar Rule
          - **Discovery Content:** Broad, high-curiosity problems that bring new viewers in.
          - **Depth Content:** Tutorials, walkthroughs, and live talks that build deep authority.
          - **Community Content:** Q&As, case studies, and personal lessons that build loyalty.

          # Why This Matters (Professional Insight)
          Strong positioning turns casual viewers into long-term community members, clients, and course students.
          `,
          practical:
            "Write a 1-sentence channel positioning statement and brainstorm 3 video titles + thumbnail concepts for your niche.",
        },
        {
          title: "Hooks, Open Loops & Story Arcs",
          description:
            "Capture attention in the first 5 seconds and keep viewers watching through the final payoff.",
          keyPoints: [
            "Starting immediately with tension, outcome, or a sharp question—no slow intros",
            "Matching your first 5 seconds visually and verbally to your title/thumbnail",
            "Using the Setup → Conflict/Process → Payoff narrative arc",
            "Placing mini open loops between chapters to prevent mid-video drop-off",
          ],
          content: `
          # Win the First Five Seconds
          Avoid *"Hey guys, welcome back to my channel, today we're going to talk about..."* Instead, open directly inside the value: *"This one CSS bug broke our checkout page for 40% of mobile users—here is how we fixed it in 3 lines."*

          # Why This Matters (Professional Insight)
          Improving first-30-second retention by just 15% can multiply a video's organic reach several times over.
          `,
          practical:
            "Rewrite a dull 20-second introduction into 3 punchy 5-second hooks (a Curiosity Hook, a Result Hook, and a Mistake Hook).",
        },
        {
          title: "Short-Form vs. Long-Form Scripting",
          description:
            "Adapt pacing, visual beats, and calls-to-action cleanly across 45-second reels and 12-minute deep dives.",
          keyPoints: [
            "Writing for spoken delivery (short sentences, active verbs, natural breath)",
            "Scripting visual cues alongside spoken lines (A-roll, B-roll, screen shares)",
            "Using bullet-point outlines for natural on-camera energy",
            "Crafting seamless transitions into one clear call-to-action",
          ],
          content: `
          # Write for the Ear, Not the Essay
          Always read scripts aloud before hitting record. If you stumble over a sentence while reading it, simplify the wording immediately.

          # Why This Matters (Professional Insight)
          Clear spoken structure makes you sound confident and authoritative both in recorded videos and live sessions.
          `,
          practical:
            "Draft a 60-second vertical script teaching one useful skill from your field using Hook (5s) → 3 Concrete Steps (45s) → Clear Takeaway (10s).",
        },
      ],
      challengePrompt:
        "Your tutorial videos have great information, yet analytics show 60% of viewers leave within the first 25 seconds. How do you diagnose and fix the opening?",
      challengeGuidance: [
        "Cut generic logo animations and long greetings; show the finished result or problem within 5 seconds.",
        "Confirm the opening directly delivers on the promise made in the title and thumbnail.",
        "Add visual pattern interrupts (screen preview or clear on-screen outline) before diving into Step 1.",
      ],
    },
    {
      id: "content-module-2",
      title: "Production Craft: Audio, Lighting & Framing",
      summary:
        "Achieve studio-grade look and sound using affordable gear or even just a smartphone and natural light.",
      topics: [
        {
          title: "Audio First: Clear Voice in Any Room",
          description:
            "Understand why viewers forgive average video far faster than echoey or muffled audio.",
          keyPoints: [
            "Keeping the microphone close (6–10 inches) to maximize voice-to-room ratio",
            "Taming room echo using soft surfaces (curtains, rugs, bookshelves)",
            "Monitoring audio levels to prevent harsh clipping (-12dB to -6dB target)",
            "Cleaning background hum gently without making voice sound robotic",
          ],
          content: `
          # Audio Is 60% of Perceived Video Quality
          A $50 microphone positioned close to your mouth in a carpeted room sounds vastly better than a $3,000 camera using its built-in mic from across a bare room.

          # Why This Matters (Professional Insight)
          Crisp audio reduces listener fatigue and instantly elevates your credibility during talks, podcasts, and livestreams.
          `,
          practical:
            "Record two 15-second voice tests—one at arm's length and one 6 inches away facing soft fabric—and compare clarity and echo.",
        },
        {
          title: "Lighting & Composition Essentials",
          description:
            "Use key light, eye-level framing, and clean backgrounds to look cinematic anywhere.",
          keyPoints: [
            "Placing your main light (window or softbox) at a 45° angle slightly above eye level",
            "Keeping camera lens at eye level—never looking up from a laptop on your lap",
            "Rule of thirds and clean headroom for natural framing",
            "Creating depth by separating yourself 4–6 feet from the background wall",
          ],
          content: `
          # Light Shapes Depth
          Never sit directly with a bright window behind you—it turns you into a dark silhouette. Face the window at a 45° angle instead for soft, flattering natural lighting for free.

          # Why This Matters (Professional Insight)
          Good framing and lighting make viewers feel like they are sitting across from a trusted mentor.
          `,
          practical:
            "Set up your desk or phone recording spot using a single window or desk lamp at 45° and check eye-level lens placement.",
        },
        {
          title: "Screen Recording & Live Broadcast Setup",
          description:
            "Prepare crystal-clear demos, slides, and screen shares for tutorials and Backpack Live talks.",
          keyPoints: [
            "Zooming code editors and slides to 125–150% so mobile viewers can read effortlessly",
            "Hiding personal notifications, bookmarks, and desktop clutter before sharing",
            "Structuring live talks with clear visual checkpoints every 3–5 minutes",
            "Checking mic, camera, and lighting in a 60-second pre-flight routine",
          ],
          content: `
          # Design Your Screen for Mobile Viewers
          Over half of online learners watch on phones. Increase font sizes, clean up browser tabs, and use high-contrast slides so every walkthrough looks intentional and readable.

          # Why This Matters (Professional Insight)
          Smooth, legible demos turn live talks and tutorials into high-converting showcase moments.
          `,
          practical:
            "Create a 6-item pre-flight checklist you run before every screen recording or Go Live session on Backpack.",
        },
      ],
      challengePrompt:
        "You need to host a live technical workshop from a small apartment bedroom with overhead yellow lighting and loud hallway noise. How do you optimize your setup in 15 minutes?",
      challengeGuidance: [
        "Turn off harsh overhead bulbs and face a window or diffused lamp at 45°.",
        "Elevate your laptop/phone to eye level and tidy the visible background frame.",
        "Use a directional/headset mic close to your mouth, mute system alerts, and enable push-to-mute during pauses.",
      ],
    },
    {
      id: "content-module-3",
      title: "Editing, Pacing & Visual Storytelling",
      summary:
        "Transform raw footage into tight, engaging stories using clean cuts, B-roll, captions, and purposeful sound design.",
      topics: [
        {
          title: "Cutting for Clarity & Rhythm",
          description:
            "Trim dead air, filler words, and repetitive tangents while preserving natural human warmth.",
          keyPoints: [
            "Doing a fast 'radio edit' (story cut) before touching graphics or music",
            "Using J-cuts and L-cuts so audio flows smoothly across visual transitions",
            "Varying shot scale (subtle 10% punch-ins) to punctuate key points",
            "Respecting viewers' time: every clip must advance the story or lesson",
          ],
          content: `
          # Story First, Polish Second
          Start every edit by assembling the cleanest spoken narrative from start to finish. If the video works with just voice and cuts, adding visuals and music will make it shine.

          # Why This Matters (Professional Insight)
          Tight pacing keeps viewers engaged without exhausting them with frantic over-editing.
          `,
          practical:
            "Take a 2-minute unedited explanation clip and trim it down to a crisp 75-second story cut without losing any core insight.",
        },
        {
          title: "B-Roll, Motion Graphics & Captions",
          description:
            "Illustrate abstract ideas visually so concepts stick effortlessly.",
          keyPoints: [
            "Showing what you describe (screen zoom, diagram, real-world footage)",
            "Keeping on-screen text large, concise, and away from UI safe zones",
            "Adding accurate captions for accessibility and silent-scroll viewers",
            "Using consistent typography and brand colors across every upload",
          ],
          content: `
          # Show the Concept, Don't Just Say It
          Whenever you mention a metric, workflow, or comparison, reinforce it with a crisp diagram, highlight box, or quick B-roll clip. Visual anchoring doubles comprehension.

          # Why This Matters (Professional Insight)
          Captioned, visually clear videos dramatically outperform plain talking-head clips on mobile feeds.
          `,
          practical:
            "Plan 5 visual B-roll or graphic callouts to pair with the 60-second script you drafted in Module 1.",
        },
        {
          title: "Sound Design & Music Mixing",
          description:
            "Use subtle background music and sound cues to guide emotion without competing with your voice.",
          keyPoints: [
            "Ducking background music to -24dB to -28dB beneath spoken narration",
            "Matching music tempo and mood to each story beat (problem vs. breakthrough)",
            "Using brief silence before major reveals for dramatic emphasis",
            "Choosing properly licensed royalty-free tracks to avoid copyright claims",
          ],
          content: `
          # Subtlety Sounds Professional
          If viewers consciously notice your background music during an explanation, it is probably too loud. Keep voice crystal-clear and let music sit gently underneath as emotional glue.

          # Why This Matters (Professional Insight)
          Clean audio mixing separates amateur clips from broadcast-ready educational media.
          `,
          practical:
            "Mix a 30-second voiceover with licensed background music and test playback on both phone speakers and headphones.",
        },
      ],
      challengePrompt:
        "A 12-minute coding tutorial feels sluggish in the middle even though the code is useful. How would you restructure the edit to boost completion rate?",
      challengeGuidance: [
        "Speed up or trim repetitive typing and show only key decision points with zoomed-in highlights.",
        "Add clear chapter titles and visual diagrams summarizing the architecture before coding.",
        "Mix subtle chapter transition sound cues and remove redundant explanations.",
      ],
    },
    {
      id: "content-module-4",
      title: "Distribution, Analytics & Creator Sustainability",
      summary:
        "Build a repeatable publishing workflow, interpret retention analytics honestly, and monetize your expertise.",
      topics: [
        {
          title: "Reading Retention Graphs & CTR",
          description:
            "Use viewer data to improve one concrete craft skill with every single publish.",
          keyPoints: [
            "Click-Through Rate (CTR) measures packaging (title + thumbnail appeal)",
            "Audience retention curve pinpoints exact moments viewers lose interest or rewind",
            "Tracking comments and saves as high-intent trust signals",
            "Focusing on 1% improvement per video instead of obsessing over viral spikes",
          ],
          content: `
          # Data Is Honest Feedback
          High CTR with low retention means your title/thumbnail was compelling, but the delivery drifted. Low CTR with high retention means your video is great—repackage the title and thumbnail!

          # Why This Matters (Professional Insight)
          Creators who read retention curves systematically compound their audience every quarter.
          `,
          practical:
            "Define a post-publish scorecard tracking CTR, 30-second retention, average view duration, and one lesson to apply next week.",
        },
        {
          title: "Repurposing Systems & Multi-Platform Reach",
          description:
            "Turn one flagship live talk or long video into a week of tailored multi-format content.",
          keyPoints: [
            "Hosting a 30-minute live talk or tutorial as your weekly anchor asset",
            "Clipping 3–5 self-contained 45-second insight reels from key moments",
            "Turning the outline into a newsletter, carousel, or written guide",
            "Batching filming and editing to avoid daily burnout",
          ],
          content: `
          # Create Once, Distribute Thoughtfully
          You don't need 20 brand-new ideas every week. One well-researched live session or deep tutorial naturally fuels short clips, written takeaways, and community discussions.

          # Why This Matters (Professional Insight)
          Sustainable systems keep you shipping consistently long after short-term motivation fades.
          `,
          practical:
            "Design a weekly 4-hour creator production schedule built around one anchor video or Backpack Live session.",
        },
        {
          title: "Monetizing Knowledge & Community",
          description:
            "Build ethical, durable creator revenue through courses, mentorship, sponsorships, and digital products.",
          keyPoints: [
            "Why audience trust is more valuable than raw view counts",
            "Packaging your highest-demand topics into structured courses and workshops",
            "Evaluating brand partnerships for genuine audience alignment",
            "Owning direct channels (email list, community, mentorship studio)",
          ],
          content: `
          # Small, High-Trust Audiences Out-Earn Viral Noise
          A focused audience of 2,000 dedicated learners who trust your teaching can sustain a thriving mentorship and course business—far more reliably than chasing unpredictable ad views.

          # Why This Matters (Professional Insight)
          Combining content creation with real subject-matter mastery creates rare, defensible career leverage.
          `,
          practical:
            "Outline a value ladder from free short clips → free live Backpack Q&A → paid structured course or 1-on-1 mentorship.",
        },
      ],
      challengePrompt:
        "You want to publish weekly educational content while working a full-time job, but each video currently takes 18 hours and leads to burnout. How do you redesign your workflow?",
      challengeGuidance: [
        "Switch to a repeatable template (bullet outline, fixed lighting/desk setup, saved editing presets).",
        "Use live talks or single-take screen walkthroughs as anchor content and repurpose clips.",
        "Timebox scripting, filming, and editing into a realistic 5-hour weekly sprint.",
      ],
    },
  ],
  outcomes: [
    "Position a focused creator brand with clear content pillars and compelling hooks",
    "Record crisp audio, balanced natural lighting, and legible screen demos on any budget",
    "Edit videos with clean pacing, purposeful B-roll, captions, and balanced sound mixing",
    "Diagnose packaging vs. delivery using CTR and audience retention analytics",
    "Run a sustainable multi-format publishing and live-talk system without burnout",
  ],
};

export default contentCreationCourse;
