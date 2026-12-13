const graphicDesignCourse = {
  color: "#FFE4E6",
  description:
    "Master visual composition, brand identity, typography, color psychology, and print-to-digital design craft.",
  estimatedTime: "16–22 hours",
  id: "graphic-design",
  intro:
    "Graphic design shapes how people perceive brands in a split second—from logos, pitch decks, and social graphics to packaging and product visuals. This course gives you the core visual principles, typographic craft, color systems, and brand identity workflows needed to create bold, cohesive, client-ready designs.",
  level: "Beginner",
  title: "Graphic Design & Visual Branding",
  careerTrack: "product-design" as const,
  targetCareerStage: "year-1" as const,
  skillsTaught: [
    "Visual Composition",
    "Brand Identity Systems",
    "Typography & Pairing",
    "Color Theory",
    "Vector & Social Asset Design",
  ],
  modules: [
    {
      id: "graphic-module-1",
      title: "Core Principles of Visual Composition",
      summary:
        "Arrange shapes, imagery, and text with intentional balance, contrast, alignment, and negative space.",
      topics: [
        {
          title: "Contrast, Hierarchy & Focal Points",
          description:
            "Control the exact order in which the viewer's eye travels across any layout.",
          keyPoints: [
            "Creating one unmistakable focal point on every poster, card, or slide",
            "Using scale, weight, and tonal contrast to separate primary from secondary info",
            "The 'Squint Test': verifying hierarchy at a glance",
            "Why emphasizing everything emphasizes nothing",
          ],
          content: `
          # Direct the Eye Deliberately
          Before placing elements on a canvas, rank your message: **1st Read** (headline or hero visual), **2nd Read** (subhead or benefit), **3rd Read** (date, URL, or CTA). Size and contrast must reflect that exact priority order.

          # Why This Matters (Professional Insight)
          Strong visual hierarchy makes ads, pitch decks, and thumbnails instantly readable even on small mobile screens.
          `,
          practical:
            "Take an event announcement with 6 text details and design a clear 3-tier hierarchy showing what reads first, second, and third.",
        },
        {
          title: "Grids, Alignment & Proximity",
          description:
            "Use invisible grid geometry and margins to make layouts feel crisp and authoritative.",
          keyPoints: [
            "Establishing consistent outer margins so designs never feel cramped",
            "Grouping related items tightly (Proximity) and separating distinct ideas",
            "Aligning every element to an intentional column or baseline grid",
            "Knowing when to break the grid purposefully for visual energy",
          ],
          content: `
          # Alignment Creates Effortless Order
          Randomly nudging text boxes creates subtle visual tension viewers immediately sense as amateurish. Snapping elements to a 4-, 6-, or 12-column grid brings instant studio polish.

          # Why This Matters (Professional Insight)
          Clean grid discipline scales seamlessly from print posters to web landing pages and social carousels.
          `,
          practical:
            "Redesign a cluttered 4-slide presentation deck using a strict 2-column grid and uniform outer margins.",
        },
        {
          title: "Balance & Negative Space",
          description:
            "Harness whitespace as an active design element that signals quality and clarity.",
          keyPoints: [
            "Symmetrical balance (formal, calm) vs. asymmetrical balance (dynamic, modern)",
            "Leaving 30–40% breathing room around hero visuals and headlines",
            "Visual weight: dark, saturated, or textured shapes feel heavier than light ones",
            "Resisting the urge to fill every empty corner with decorative clutter",
          ],
          content: `
          # Whitespace Is Luxury
          Look at luxury brands and leading tech products: they never cram every inch of a canvas. Generous negative space makes your core message feel confident and memorable.

          # Why This Matters (Professional Insight)
          Clients frequently ask to 'fill the empty space'—learning to explain how negative space drives comprehension makes you a persuasive designer.
          `,
          practical:
            "Create two versions of a promotional card—one packed edge-to-edge and one with 40% intentional negative space—and compare visual impact.",
        },
      ],
      challengePrompt:
        "A client hands you a flyer containing 4 paragraphs, 3 logos, 5 bright colors, and zero margins, complaining it 'doesn't pop.' How do you redesign it?",
      challengeGuidance: [
        "Distill copy down to one bold headline, 3 scannable key details, and one clear call-to-action.",
        "Introduce generous outer margins, a clean alignment grid, and a single dominant focal visual.",
        "Restrict the palette to 1 primary brand color plus clean neutrals so contrast actually stands out.",
      ],
    },
    {
      id: "graphic-module-2",
      title: "Typography & Color Psychology",
      summary:
        "Select expressive typeface pairings and build harmonious color palettes that reinforce brand personality.",
      topics: [
        {
          title: "Typeface Anatomy & Smart Font Pairing",
          description:
            "Match serif, sans-serif, and monospace voices to the emotional tone of a brand.",
          keyPoints: [
            "Sans-serif (modern, clean), Serif (editorial, authoritative), Display (expressive headlines)",
            "Pairing fonts by contrast (e.g., geometric display heading + neutral readable body)",
            "Never using more than 2 font families in a single brand system",
            "Fine-tuning tracking (letter-spacing) and leading (line-height) for polish",
          ],
          content: `
          # Type Has a Voice
          Choosing a typeface is like casting an actor for a brand. Tight letter-spacing works well on bold large headlines; slightly open tracking improves small uppercase eyebrows.

          # Why This Matters (Professional Insight)
          Mastery of typography alone elevates posters, websites, and brand guidelines from average to unforgettable.
          `,
          practical:
            "Select 3 distinct font pairings—one for a fintech startup, one for a boutique coffee roaster, and one for a physics science magazine.",
        },
        {
          title: "Color Theory & Palette Systems",
          description:
            "Construct balanced palettes using hue, saturation, luminance, and cultural context.",
          keyPoints: [
            "Complementary, analogous, and split-complementary color harmonies",
            "Controlling saturation so colors look refined rather than neon-harsh",
            "Designing neutral light/dark surface scales around 1–2 brand colors",
            "Understanding RGB (screens) vs. CMYK (print) color profiles",
          ],
          content: `
          # Tame Saturation for Modern Taste
          Beginners often pick 100% saturated primary colors straight off the color wheel. Slightly tinting neutrals and balancing saturation creates sophisticated palettes that stay readable everywhere.

          # Why This Matters (Professional Insight)
          Always verify CMYK print conversions early—vibrant RGB blues and greens shift noticeably on paper if unchecked.
          `,
          practical:
            "Build a 6-swatch brand palette (Primary, Secondary Accent, Dark Ink, Muted Ink, Light Canvas, Soft Tint) with hex codes and usage rules.",
        },
        {
          title: "Legibility Over Photography & Textures",
          description:
            "Keep text crisp and scannable when placed over real photos or busy backgrounds.",
          keyPoints: [
            "Using subtle dark scrim gradients behind light text",
            "Choosing photos with natural clean negative space for copy placement",
            "Testing contrast ratios on small phone screens in bright daylight",
            "Avoiding thin font weights over textured imagery",
          ],
          content: `
          # Never Make Readers Struggle
          If text sits across a busy photograph, add a gentle linear gradient scrim (\`rgba(15, 23, 42, 0.72)\` fading to transparent) or anchor copy inside a clean high-contrast surface.

          # Why This Matters (Professional Insight)
          Readable thumbnails and social graphics win clicks while cluttered overlays get scrolled past instantly.
          `,
          practical:
            "Overlay a bold title and subtitle cleanly onto a high-detail photo using a subtle gradient scrim without obscuring the main subject.",
        },
      ],
      challengePrompt:
        "A wellness brand's Instagram posts look disconnected because every post uses a different font and random pastel hues. How do you establish instant visual consistency?",
      challengeGuidance: [
        "Lock in 1 display headline font, 1 clean body font, and a strict 5-color palette with 60-30-10 usage rules.",
        "Build 3 reusable post layout templates (Quote, Carousel Tip, Product Spotlight).",
        "Document simple spacing and photo-treatment rules so any teammate can create on-brand visuals.",
      ],
    },
    {
      id: "graphic-module-3",
      title: "Logo Craft & Brand Identity Systems",
      summary:
        "Move beyond standalone logos to build versatile, scalable brand identities that work at 16px and on billboards.",
      topics: [
        {
          title: "What Makes a Logo Timeless & Scalable",
          description:
            "Design distinctive marks that remain recognizable in single-color monochrome and tiny app icons.",
          keyPoints: [
            "Simplicity, memorability, appropriateness, and scalability",
            "Designing in pure black and white first before adding color",
            "Testing logo clarity at 24px favicon size and full banner width",
            "Understanding wordmarks, lettermarks, pictorial marks, and combination marks",
          ],
          content: `
          # The One-Color Test
          A strong logo never relies on gradients or drop shadows to work. If your mark is immediately recognizable in solid black on white at 24 pixels wide, it will thrive everywhere from app icons to embroidered merchandise.

          # Why This Matters (Professional Insight)
          Vector-first logo design (SVG/EPS) guarantees razor-sharp edges at every possible print or digital dimension.
          `,
          practical:
            "Sketch 6 rough black-and-white logo mark concepts for a fictional AI learning studio, then narrow down to the strongest 2.",
        },
        {
          title: "Building a Complete Brand Style Guide",
          description:
            "Package logo usage, typography, color specs, imagery direction, and voice into a clear brand book.",
          keyPoints: [
            "Defining logo clear-space rules, minimum sizes, and 'Do Not' misuse examples",
            "Providing primary, horizontal, and icon-only logo lockups",
            "Documenting photography mood, illustration style, and icon stroke weight",
            "Organizing export kits cleanly (SVG, PNG, PDF) for client handoff",
          ],
          content: `
          # A Brand Is a System, Not Just a Logo
          Customers remember the total visual experience—how your typography, color rhythm, icons, and photography harmonize across website, slides, packaging, and social feeds.

          # Why This Matters (Professional Insight)
          Delivering a structured Brand Style Guide multiplies the value of your design projects and prevents brands from drifting off-identity.
          `,
          practical:
            "Outline a 6-page Brand Guidelines document structure for a client handoff kit.",
        },
        {
          title: "Vector Geometry & Custom Iconography",
          description:
            "Craft crisp geometric shapes, consistent stroke icons, and scalable brand patterns.",
          keyPoints: [
            "Working with Bezier curves, anchor points, and boolean shape operations",
            "Keeping icon sets uniform in stroke weight, corner radius, and optical balance",
            "Using optical alignment (e.g., nudging a play triangle slightly right of math center)",
            "Exporting clean, lightweight SVGs for web and mobile teams",
          ],
          content: `
          # Optical Balance Beats Pure Math
          A triangle or circle aligned purely by bounding-box math often looks slightly off-center to the human eye. Skilled graphic designers always perform final optical adjustments.

          # Why This Matters (Professional Insight)
          Clean vector craftsmanship bridges graphic branding directly into UI/UX product design.
          `,
          practical:
            "Design a cohesive 4-icon set (Home, Learn, Live, Profile) sharing the exact same grid, stroke thickness, and corner radius.",
        },
      ],
      challengePrompt:
        "A startup's intricate illustrated logo looks blurry as a mobile app icon and unreadable when printed in one color on tote bags. How do you evolve the identity?",
      challengeGuidance: [
        "Preserve the core recognizable silhouette or brand story while simplifying fine details into bold vector geometry.",
        "Create a responsive logo family: full horizontal lockup, stacked version, and simplified icon mark for small sizes.",
        "Deliver monochrome dark/light variants and clear minimum-size guidelines.",
      ],
    },
    {
      id: "graphic-module-4",
      title: "Campaign Assets, Client Briefs & Portfolio Craft",
      summary:
        "Run professional creative briefs, design high-converting digital campaigns, and present branding portfolios persuasively.",
      topics: [
        {
          title: "Translating Client Briefs Into Visual Direction",
          description:
            "Ask sharp discovery questions and align stakeholders with moodboards before full design execution.",
          keyPoints: [
            "Clarifying target audience, competitors, deliverables, and business goals up front",
            "Presenting 2 distinct moodboards to align aesthetic taste early",
            "Explaining design decisions in terms of client goals—not personal preference",
            "Managing revision rounds professionally with clear feedback prompts",
          ],
          content: `
          # Align Before You Polish
          Moodboards eliminate surprise rejections. Showing curated typography, color, and photography references upfront lets clients react to direction in Day 2 instead of requesting a total redo on Day 14.

          # Why This Matters (Professional Insight)
          Strong client communication is what turns talented designers into sought-after brand partners and creative leads.
          `,
          practical:
            "Write a 7-question Brand Discovery Questionnaire you can send to any new client before starting a visual identity project.",
        },
        {
          title: "Social Media, Thumbnails & Pitch Deck Design",
          description:
            "Apply brand systems to real-world high-visibility deliverables that drive clicks and funding.",
          keyPoints: [
            "Designing YouTube/course thumbnails readable in under 1 second at small size (≤ 3–4 words)",
            "Structuring 1-idea-per-slide investor and sales pitch decks",
            "Adapting campaign visuals cleanly across 16:9, 1:1, and 9:16 aspect ratios",
            "Exporting optimized web-ready assets (WebP/PNG/SVG) and bleed-ready print PDFs",
          ],
          content: `
          # Design for Real Contexts
          Always preview a social graphic at thumb-sized mobile scale and a pitch slide from six feet away. Real-world context exposes weak contrast and tiny text instantly.

          # Why This Matters (Professional Insight)
          Designers who craft high-converting campaign assets and executive decks prove immediate ROI.
          `,
          practical:
            "Design a 3-format campaign plan (16:9 banner, 1:1 square post, 9:16 vertical story) keeping one unified brand grid and message.",
        },
        {
          title: "Showcasing Brand Work in Your Portfolio",
          description:
            "Present identity projects in realistic mockups backed by clear strategic storytelling.",
          keyPoints: [
            "Leading with the brand challenge, strategic positioning, and hero brand reveal",
            "Showing the identity applied across realistic touchpoints (mobile UI, signage, cards, social)",
            "Including brief process sketches and before/after comparisons",
            "Curating 4–6 strong projects rather than 20 uneven pieces",
          ],
          content: `
          # Context Sells the Identity
          A logo floating alone on a white page feels abstract. Showing that same mark on a mobile screen, packaging box, and launch banner helps clients immediately imagine the brand alive in the world.

          # Why This Matters (Professional Insight)
          A tight, strategically narrated portfolio opens doors to agencies, in-house brand teams, and high-value freelance retainers.
          `,
          practical:
            "Structure a 6-section portfolio presentation for a complete brand identity project from brief to final brand kit.",
        },
      ],
      challengePrompt:
        "A client sends vague feedback: 'I don't know, it just doesn't feel modern enough—can you make it pop more?' How do you guide the revision constructively?",
      challengeGuidance: [
        "Ask specific diagnostic questions tied back to the brief and target audience ('Which competitor feels modern to you, and why?').",
        "Translate subjective words like 'pop' into concrete levers: contrast, scale hierarchy, whitespace, or color energy.",
        "Present 2 focused revision options explaining the exact trade-offs of each.",
      ],
    },
  ],
  outcomes: [
    "Apply contrast, alignment, grids, and negative space to build studio-grade layouts",
    "Pair typefaces cleanly and craft accessible, intentional brand color palettes",
    "Design scalable vector logos and complete brand identity style guides",
    "Produce cohesive thumbnails, social campaigns, and executive pitch decks",
    "Lead structured client briefs and present high-impact brand portfolios",
  ],
};

export default graphicDesignCourse;
