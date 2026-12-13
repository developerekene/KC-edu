const appliedPhysicsCourse = {
  color: "#E0F2FE",
  description:
    "Master classical mechanics, energy, waves, and electromagnetism through real-world engineering intuition.",
  estimatedTime: "20–26 hours",
  id: "applied-physics",
  intro:
    "Physics is the operating system of the physical world—from smartphones and electric vehicles to bridges, robotics, and renewable energy grids. This course builds rock-solid intuition in kinematics, Newton's laws, energy conservation, thermodynamics, waves, and circuits so you can model and solve real scientific and engineering problems.",
  level: "Beginner to Intermediate",
  title: "Applied Physics & Mechanics",
  careerTrack: "critical-thinking-leadership" as const,
  targetCareerStage: "year-1" as const,
  skillsTaught: [
    "Kinematics & Motion",
    "Newtonian Mechanics",
    "Work & Energy Conservation",
    "Waves & Optics",
    "Electricity & Circuits",
  ],
  modules: [
    {
      id: "physics-module-1",
      title: "Motion, Vectors & Kinematics",
      summary:
        "Describe motion accurately using SI units, vectors, velocity, acceleration, and projectile trajectories.",
      topics: [
        {
          title: "Units, Dimensional Analysis & Vectors",
          description:
            "Prevent calculation mistakes by mastering SI units, significant figures, and vector decomposition.",
          keyPoints: [
            "SI base units: meters (m), kilograms (kg), seconds (s), amperes (A)",
            "Scalars (magnitude only) vs. Vectors (magnitude + direction)",
            "Breaking angled vectors into perpendicular x and y components",
            "Using dimensional analysis as an instant sanity check for every formula",
          ],
          content: `
          # Units Tell You the Truth
          Before plugging numbers into any physics formula, inspect the units. If you calculate speed and end up with \`m·s\` instead of \`m/s\`, you immediately caught an algebraic error before it broke an engineering design.

          ### Vector Decomposition
          Any force or velocity vector \`V\` at angle \`θ\` splits cleanly into:
          - Horizontal component: \`Vx = V · cos(θ)\`
          - Vertical component: \`Vy = V · sin(θ)\`

          # Why This Matters (Professional Insight)
          Dimensional analysis and vector decomposition are used daily in robotics, game physics engines, aerospace, and civil engineering.
          `,
          practical:
            "A drone flies at 12 m/s at an angle of 30° above the horizontal. Calculate its horizontal and vertical velocity components and verify the units.",
        },
        {
          title: "Velocity, Acceleration & Motion Graphs",
          description:
            "Read position-time and velocity-time graphs to predict real-world movement.",
          keyPoints: [
            "Slope of a position-time graph equals velocity",
            "Slope of a velocity-time graph equals acceleration",
            "Area under a velocity-time graph equals total displacement",
            "Core constant-acceleration equations (SUVAT / kinematic formulas)",
          ],
          content: `
          # Visual Intuition Beats Memorization
          Physics graphs pack huge insight into simple geometry:
          - \`v = v₀ + a·t\`
          - \`Δx = v₀·t + ½·a·t²\`
          - \`v² = v₀² + 2·a·Δx\`

          # Why This Matters (Professional Insight)
          Autonomous vehicles and smartphone accelerometers continuously integrate acceleration graphs to estimate speed and stopping distance.
          `,
          practical:
            "Calculate the minimum stopping distance of a car traveling at 20 m/s if its brakes provide a constant deceleration of -5 m/s².",
        },
        {
          title: "Projectile Motion in Two Dimensions",
          description:
            "Analyze horizontal and vertical motion independently under gravity.",
          keyPoints: [
            "Horizontal velocity stays constant (ignoring air drag)",
            "Vertical motion accelerates downward at g ≈ 9.81 m/s²",
            "Time of flight links horizontal range and maximum height",
            "Symmetry of parabolic trajectories on level ground",
          ],
          content: `
          # Independence of Perpendicular Motion
          A ball dropped straight down and a ball launched horizontally from the same height hit the floor at the exact same instant—because gravity pulls only in the vertical axis.

          # Why This Matters (Professional Insight)
          Separating coupled 2D problems into independent 1D axes is one of the most powerful modeling habits in STEM.
          `,
          practical:
            "A package is released horizontally at 15 m/s from a height of 45 m. Find how long it takes to reach the ground and how far horizontally it lands.",
        },
      ],
      challengePrompt:
        "An engineer designs a highway off-ramp assuming drivers decelerate smoothly from 30 m/s to 10 m/s in 4 seconds, yet cars overshoot in wet weather. How do you model and fix the safety margin?",
      challengeGuidance: [
        "Compute the required deceleration and stopping distance under dry vs. wet friction limits.",
        "Use kinematic equations to determine the longer ramp length or lower entry speed needed when max braking acceleration drops by 40%.",
        "Verify all unit conversions (km/h to m/s) using dimensional analysis.",
      ],
    },
    {
      id: "physics-module-2",
      title: "Newton's Laws, Forces & Equilibrium",
      summary:
        "Draw clean free-body diagrams and predict how objects accelerate, balance, and resist motion under real forces.",
      topics: [
        {
          title: "Newton's Three Laws of Motion",
          description:
            "Connect inertia, net force, acceleration, and action-reaction pairs.",
          keyPoints: [
            "1st Law (Inertia): Constant velocity requires zero net force",
            "2nd Law (F = ma): Net force determines acceleration inversely to mass",
            "3rd Law: Forces always occur in equal and opposite pairs on two different objects",
            "Distinguishing mass (kg) from weight (W = m·g in Newtons)",
          ],
          content: `
          # Net Force Causes Acceleration—Not Velocity
          A common misconception is that moving objects always need a forward force. In reality, an object moving at steady speed has **zero net force**—thrust exactly balances drag and friction.

          # Why This Matters (Professional Insight)
          Every structural load calculation, rocket launch, and elevator safety brake starts with \`ΣF = m·a\`.
          `,
          practical:
            "Calculate the tension in an elevator cable lifting a 600 kg cabin upward with an acceleration of 1.5 m/s².",
        },
        {
          title: "Free-Body Diagrams & Friction",
          description:
            "Isolate every force acting on an object, including normal force, tension, and static vs. kinetic friction.",
          keyPoints: [
            "Drawing every external force arrow starting from the object's center of mass",
            "Why static friction adapts up to a maximum threshold (f_s ≤ μ_s · N)",
            "Why kinetic friction is typically lower than peak static friction",
            "Resolving forces cleanly along an inclined plane",
          ],
          content: `
          # The Free-Body Diagram Is Your Blueprint
          Never write \`F = ma\` before sketching a Free-Body Diagram (FBD). Label gravity (\`mg\`), normal force (\`N\`), tension (\`T\`), and friction (\`f\`) along chosen axes—errors disappear once every force is visible.

          # Why This Matters (Professional Insight)
          Anti-lock braking systems (ABS) work precisely because static friction between tires and asphalt is stronger than sliding kinetic friction.
          `,
          practical:
            "Draw a free-body diagram for a 10 kg crate resting on a 25° ramp and compute the minimum coefficient of static friction required to stop it from sliding.",
        },
        {
          title: "Circular Motion & Gravity",
          description:
            "Understand centripetal acceleration, banked curves, and orbital mechanics.",
          keyPoints: [
            "Why circular motion at constant speed still accelerates toward the center (a_c = v²/r)",
            "Identifying the physical force supplying centripetal pull (tension, friction, or gravity)",
            "Newton's Law of Universal Gravitation and satellite orbits",
            "Why astronauts experience weightlessness in continuous free fall",
          ],
          content: `
          # Falling Around the Earth
          Satellites stay in orbit not because gravity is zero in space, but because their sideways speed matches Earth's curvature as gravity continuously bends their path into a circle.

          # Why This Matters (Professional Insight)
          Centripetal mechanics governs roller coasters, centrifuges, highway banking, and GPS satellite constellations.
          `,
          practical:
            "Find the maximum safe speed for a car navigating a flat circular turn of radius 50 m when tire-road static friction μ_s = 0.6.",
        },
      ],
      challengePrompt:
        "A heavy delivery robot slips whenever it climbs a 15° warehouse ramp carrying full payloads. Using forces and friction, propose three engineering solutions.",
      challengeGuidance: [
        "Draw the inclined-plane free-body diagram showing gravity's parallel component (mg·sinθ) vs. static friction (μ_s·mg·cosθ).",
        "Notice that mass cancels for uniform friction, meaning grip (higher μ_s rubber treads), gentler ramp angle, or balanced wheel weight distribution solves slipping.",
        "Quantify the required μ_s for a 15° ramp with a 30% safety margin.",
      ],
    },
    {
      id: "physics-module-3",
      title: "Energy, Momentum & Thermodynamics",
      summary:
        "Solve complex multi-step systems rapidly using conservation of energy, momentum, power, and heat transfer.",
      topics: [
        {
          title: "Work, Kinetic & Potential Energy",
          description:
            "Track energy transformations instead of chasing complicated intermediate forces.",
          keyPoints: [
            "Work done by a force along displacement: W = F·d·cos(θ)",
            "Kinetic energy (½mv²) and gravitational potential energy (mgh)",
            "Conservation of mechanical energy in low-friction systems",
            "Power as the rate of energy transfer (Watts = Joules / second)",
          ],
          content: `
          # Energy Is the Ultimate Shortcut
          Tracking curved paths with Newton's laws can be messy. Conservation of Energy lets you compare just the **start state** and **end state**—accounting for any energy dissipated as heat via friction.

          # Why This Matters (Professional Insight)
          Power budgets (Watts), battery capacity (Watt-hours), and motor efficiency define modern electronics and EV engineering.
          `,
          practical:
            "A 1,200 kg electric car accelerates from rest to 25 m/s in 5 seconds. Calculate its kinetic energy gain and average mechanical power output in kilowatts.",
        },
        {
          title: "Momentum, Impulse & Collisions",
          description:
            "Analyze crashes, recoils, and safety systems using conservation of linear momentum.",
          keyPoints: [
            "Momentum p = m·v and Impulse J = F·Δt = Δp",
            "How airbags and crumple zones reduce peak force by increasing collision duration Δt",
            "Elastic collisions (kinetic energy conserved) vs. inelastic collisions",
            "Momentum conservation in isolated multi-body systems",
          ],
          content: `
          # Saving Lives With Impulse
          In a sudden stop, your change in momentum (\`Δp\`) is fixed. Since \`F = Δp / Δt\`, doubling the stopping time with an airbag or padded helmet cuts the peak impact force in half.

          # Why This Matters (Professional Insight)
          Impulse-momentum engineering is the backbone of automotive safety, sports gear, and spacecraft propulsion.
          `,
          practical:
            "A 2 kg cart moving at 4 m/s collides and sticks to a stationary 2 kg cart. Find their shared velocity after impact and how much kinetic energy turned into heat.",
        },
        {
          title: "Heat, Efficiency & Laws of Thermodynamics",
          description:
            "Understand temperature, thermal conduction, entropy, and why no engine is 100% efficient.",
          keyPoints: [
            "First Law: Energy conservation including internal thermal energy and work",
            "Second Law: Heat flows spontaneously from hot to cold; entropy increases",
            "Conduction, convection, and radiation in cooling electronic chips",
            "Thermal efficiency limits of engines, refrigerators, and heat pumps",
          ],
          content: `
          # Managing Heat in Modern Tech
          Every CPU, battery pack, and data center converts electrical energy into waste heat. Designing fins, fans, and liquid cooling relies directly on conduction, convection, and heat capacity.

          # Why This Matters (Professional Insight)
          Thermal limits—not raw transistor count—often bottleneck modern AI data centers and mobile processors.
          `,
          practical:
            "Compare conduction, convection, and radiation in a laptop cooling system and explain why blocking air vents throttles CPU speed.",
        },
      ],
      challengePrompt:
        "A solar-powered water pump must lift 500 kg of water vertically by 12 meters every minute. How do you size the motor power and account for real-world efficiency losses?",
      challengeGuidance: [
        "Compute the required gravitational potential energy per minute (mgh) and divide by 60 seconds to get minimum ideal power in Watts.",
        "Divide by realistic pump + motor efficiency (e.g., 65%) to size electrical input power.",
        "Account for pipe friction losses and peak-sun battery buffering.",
      ],
    },
    {
      id: "physics-module-4",
      title: "Waves, Optics & Electricity Fundamentals",
      summary:
        "Connect wave physics and electrical circuits to fiber optics, wireless communication, and everyday electronics.",
      topics: [
        {
          title: "Waves, Frequency & Resonance",
          description:
            "Understand how sound, light, and wireless signals carry energy and information.",
          keyPoints: [
            "Wave speed equation: v = f · λ (frequency × wavelength)",
            "Transverse waves (light/radio) vs. longitudinal waves (sound)",
            "Constructive and destructive interference (noise-canceling headphones)",
            "Resonance in musical instruments, bridges, and radio tuners",
          ],
          content: `
          # Information Rides on Waves
          Wi-Fi, 5G, audio speakers, and fiber optics all obey \`v = f · λ\`. Higher-frequency waves carry more data bandwidth but attenuate faster through walls—explaining why 2.4 GHz Wi-Fi reaches farther than 5 GHz.

          # Why This Matters (Professional Insight)
          Wave intuition demystifies acoustics, medical ultrasound, wireless networks, and signal processing.
          `,
          practical:
            "Calculate the wavelength of a 2.4 GHz Wi-Fi radio wave traveling at the speed of light (3.0 × 10⁸ m/s).",
        },
        {
          title: "Voltage, Current, Resistance & Ohm's Law",
          description:
            "Analyze series and parallel DC circuits cleanly with Ohm's Law and electrical power.",
          keyPoints: [
            "Voltage (V) as electrical potential pressure, Current (I) as charge flow, Resistance (R)",
            "Ohm's Law: V = I · R and Electrical Power: P = V · I = I²R",
            "Series circuits (shared current) vs. parallel circuits (shared voltage)",
            "Why circuit breakers and fuses protect wiring from I²R overheating",
          ],
          content: `
          # Circuit Intuition Made Simple
          Think of voltage as water pressure, current as flow rate, and resistance as pipe narrowness. Doubling current through a wire quadruples resistive heat loss (\`P = I²R\`)—which is why power grids transmit electricity at ultra-high voltage and low current.

          # Why This Matters (Professional Insight)
          Circuit fundamentals unlock embedded systems, IoT hardware, solar setups, and electrical troubleshooting.
          `,
          practical:
            "Calculate the resistor value needed to safely limit current to 20 mA (0.02 A) through an LED with a 2V drop powered by a 5V USB supply.",
        },
        {
          title: "Electromagnetism & Energy Generation",
          description:
            "See how moving charges create magnetic fields—and how changing magnetic fields generate electricity.",
          keyPoints: [
            "Magnetic fields produced by electric currents (electromagnets & speakers)",
            "Faraday's Law of Electromagnetic Induction in wind & hydro turbines",
            "How transformers step AC voltage up and down safely",
            "Unifying electricity and magnetism as electromagnetic waves",
          ],
          content: `
          # How the Modern World Is Powered
          Spinning a magnet near a coil of copper wire induces electric current (Faraday's Law). Reverse the process—send current through a coil inside a magnetic field—and you get an electric motor.

          # Why This Matters (Professional Insight)
          Electromagnetism links power generation, wireless charging, MRI scanners, electric motors, and telecommunications.
          `,
          practical:
            "Explain step-by-step how a bicycle dynamo converts your leg's kinetic energy into light at the headlamp, noting two sources of energy loss.",
        },
      ],
      challengePrompt:
        "A remote community microgrid loses 28% of its solar power as heat across a 1 km transmission cable. Using Ohm's Law and P = I²R, how can you cut line losses dramatically?",
      challengeGuidance: [
        "Show how stepping transmission voltage up (e.g., 4×) reduces current by 4× for the same delivered power.",
        "Demonstrate that resistive line loss (I²R) drops by a factor of 16× when current drops 4×.",
        "Evaluate thicker lower-resistance copper/aluminum conductors and step-down regulation near homes.",
      ],
    },
  ],
  outcomes: [
    "Analyze 1D and 2D motion using vectors, kinematics, and dimensional checks",
    "Construct free-body diagrams and apply Newton's laws with friction and circular motion",
    "Solve engineering problems via conservation of energy, impulse-momentum, and thermodynamics",
    "Model wave behavior, wireless wavelengths, DC circuits, and electromagnetic induction",
    "Translate real-world physical systems into clear quantitative models",
  ],
};

export default appliedPhysicsCourse;
