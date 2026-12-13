const javascriptCourse = {
  color: "#FEF3C7",
  description:
    "Bring websites to life with variables, logic, functions, and real DOM interactivity.",
  estimatedTime: "20–26 hours",
  id: "javascript",
  intro:
    "JavaScript is the programming language of the web. While HTML builds the structure and CSS defines the look, JavaScript powers interactivity, data handling, and application logic. In this course, you’ll progress from core programming fundamentals and control flow to reusable functions, data modeling, and manipulating live web pages.",
  level: "Beginner",
  title: "JavaScript",
  careerTrack: "frontend-engineering" as const,
  targetCareerStage: "year-1" as const,
  skillsTaught: ["JavaScript ES6+", "Control Flow", "Functions & Arrays", "DOM & Events"],
  modules: [
    {
      id: "javascript-module-1",
      title: "Programming Basics",
      summary:
        "Build a strong foundation in how JavaScript executes inside browsers and modern runtimes. You’ll learn to store data with variables, choose the right data types, evaluate expressions, and write clean, readable code.",
      topics: [
        {
          title: "What is JavaScript?",
          description:
            "Understand JavaScript’s role alongside HTML and CSS and how engines execute code inside the browser.",
          keyPoints: [
            "How HTML (structure), CSS (style), and JavaScript (behavior) work together",
            "How browser JavaScript engines (V8, SpiderMonkey, JavaScriptCore) execute scripts",
            "Linking external scripts vs. inline script tags",
            "Using the browser Console for instant testing and output",
            "Where JavaScript runs today (web, mobile apps, and servers)",
          ],
          content: `
          # Bringing Pages to Life
          While HTML provides structure and CSS controls visual presentation, **JavaScript** gives webpages behavior. Every time a menu toggles, a form validates input, or a live feed updates without reloading the page, JavaScript is running behind the scenes.

          # How JavaScript Runs in the Browser
          1. The browser parses HTML into the **DOM** (Document Object Model)
          2. When it encounters a \`<script>\` tag, the JavaScript engine compiles and runs your instructions
          3. JavaScript can read user actions, fetch data, and dynamically update both HTML and CSS

          # Adding JavaScript to a Webpage
          Always place external scripts cleanly using:
          \`\`\`html
          <script src="app.js" defer></script>
          \`\`\`
          Adding \`defer\` ensures the HTML finishes parsing before your script attempts to access page elements.

          # Using console.log()
          \`console.log("Hello, Knowledge City!");\` prints values straight to your browser’s Developer Tools Console, making it your fastest tool for inspecting what your program is doing.

          # Why This Matters (Professional Insight)
          JavaScript powers frontend interfaces, mobile apps (like React Native), and backend servers (Node.js). Mastering its core execution model prepares you for every modern software stack.
          `,
          practical:
            "Open your browser DevTools Console, type console.log('Hello Knowledge City!'), run 12 * 8, and observe how the engine evaluates your expressions immediately.",
        },
        {
          title: "Variables & Constants",
          description:
            "Store, update, and protect values cleanly using modern let and const declarations.",
          keyPoints: [
            "Declaring constants with const vs. reassignable variables with let",
            "Why var is avoided in modern JavaScript",
            "Naming conventions (camelCase) and descriptive identifiers",
            "Block scope basics and avoiding accidental global variables",
          ],
          content: `
          # Named Containers for Data
          A **variable** acts like a labeled box that holds information your program needs later—such as a player's score, a user's name, or an item's price.

          ### 1. const (Default Choice)
          Use \`const\` whenever a binding should not be reassigned:
          \`\`\`js
          const cityName = "Knowledge City";
          const maxLevel = 10;
          \`\`\`
          Attempting \`cityName = "Other"\` throws an error, protecting your program from accidental changes.

          ### 2. let (When Values Change)
          Use \`let\` when you expect a value to update over time:
          \`\`\`js
          let score = 0;
          score = score + 10;
          \`\`\`

          ### 3. Naming Rules & camelCase
          - Start with a letter, \`_\`, or \`$\` (never a digit)
          - Use **camelCase** for readability: \`totalCoursesCompleted\`, \`isLoggedIn\`
          - Avoid vague names like \`x\` or \`temp\`

          # Why This Matters (Professional Insight)
          Defaulting to \`const\` and only choosing \`let\` when reassignment is genuinely required makes bugs immediately obvious to teammates reading your code.
          `,
          practical:
            "Declare a const for courseTitle and a let variable for completedLessons set to 0. Increment completedLessons twice and log a summary message to the console.",
        },
        {
          title: "JavaScript Data Types",
          description:
            "Recognize primitive and structured values and inspect them accurately with typeof.",
          keyPoints: [
            "Core primitives: String, Number, Boolean, Undefined, Null",
            "Checking types at runtime with typeof",
            "Template literals for clean string interpolation",
            "Difference between null (intentional empty) and undefined (unassigned)",
          ],
          content: `
          # Every Value Has a Type
          Understanding data types ensures you perform the right operations—like adding numbers mathematically instead of accidentally joining text together.

          ### Essential Primitive Types
          - **String:** Text wrapped in quotes or backticks (\`"HTML"\`, \`'CSS'\`, \`\\\`Score: \${points}\\\`\`)
          - **Number:** Integers and decimals (\`42\`, \`3.14\`, \`-7\`)
          - **Boolean:** Logical true or false (\`true\`, \`false\`)
          - **Undefined:** A variable declared without an assigned value
          - **Null:** An explicit, intentional "no value" placeholder

          ### Inspecting Types
          \`\`\`js
          typeof "JavaScript"; // "string"
          typeof 99;           // "number"
          typeof true;         // "boolean"
          \`\`\`

          # Why This Matters (Professional Insight)
          A huge percentage of runtime UI bugs come from expecting a Number (like \`10\`) and receiving a String (like \`"10"\`) from an HTML input field. Checking types early saves hours of debugging.
          `,
          practical:
            "Create one variable for each primitive type (string, number, boolean, null, and undefined) and log typeof for each one to inspect JavaScript's behavior.",
        },
        {
          title: "Operators & Expressions",
          description:
            "Perform arithmetic, comparisons, and string operations using strict equality.",
          keyPoints: [
            "Arithmetic operators (+, -, *, /, %, **)",
            "Assignment shortcuts (+=, -=, ++)",
            "Strict equality (===, !==) vs. loose equality (==)",
            "Relational comparisons (>, <, >=, <=)",
          ],
          content: `
          # Combining Values to Produce Results
          Operators take one or more values and compute a new result.

          ### Arithmetic & Shorthand Updates
          \`\`\`js
          let xp = 100;
          xp += 50; // 150
          const remainder = 10 % 3; // 1 (modulo)
          \`\`\`

          ### Strict vs. Loose Equality
          Always prefer **strict equality** (\`===\` and \`!==\`):
          - \`5 === 5\` → \`true\`
          - \`5 === "5"\` → \`false\` (checks both value and type)
          - \`5 == "5"\` → \`true\` (coerces types silently—source of subtle bugs!)

          # Why This Matters (Professional Insight)
          Professional JavaScript codebases enforce \`===\` strictly via linters so type coercion never hides logic errors in payment totals or authentication checks.
          `,
          practical:
            "Calculate the total price of 3 courses at $19.99 with a $10 discount applied, and compare the result against 49 using === and >.",
        },
        {
          title: "Comments & Code Readability",
          description:
            "Write self-documenting code supported by clear comments that explain intent.",
          keyPoints: [
            "Single-line (//) and multi-line (/* ... */) comments",
            "Explaining 'why' instead of restating obvious 'what'",
            "Consistent indentation and whitespace formatting",
            "Using comments temporarily when isolating bugs",
          ],
          content: `
          # Code Is Read Far More Often Than It Is Written
          Clean formatting and thoughtful comments make it easy for your future self and teammates to understand complex logic at a glance.

          ### Comment Syntax
          \`\`\`js
          // Require 70% or higher to qualify for the Mentor certificate
          const passingScore = 70;

          /*
           * Multi-line block explaining a complex rule
           * or edge case in city resource calculations.
           */
          \`\`\`

          ### Good vs. Noisy Comments
          - **Avoid:** \`let x = 5; // set x to 5\` (noise)
          - **Prefer:** \`const maxRetries = 3; // Prevent infinite API retry loops\` (explains why)

          # Why This Matters (Professional Insight)
          In team engineering environments, readable code passes code reviews faster and reduces onboarding friction for every developer who touches the project later.
          `,
          practical:
            "Take an earlier snippet with short variable names like a, b, c, rename them clearly, format indentation, and add one comment explaining the business rule.",
        },
      ],
      challengePrompt:
        "A checkout calculation produces '10020' instead of 120 when adding a $20 bonus to a user's $100 balance. What went wrong and how would you prevent it?",
      challengeGuidance: [
        "Use typeof to verify whether the balance or bonus came in as a string instead of a number",
        "Convert string inputs explicitly with Number() before performing addition",
        "Use strict equality (===) when checking expected numeric totals",
        "Choose descriptive const/let variable names to clarify data expectations",
      ],
    },
    {
      id: "javascript-module-2",
      title: "Control Flow",
      summary:
        "Teach your programs to make smart decisions and automate repetitive work. This module covers conditional branching, boolean logic, and loops for processing sequences cleanly.",
      topics: [
        {
          title: "Conditional Statements (if / else)",
          description:
            "Branch program execution dynamically based on conditions and thresholds.",
          keyPoints: [
            "if, else if, and else decision blocks",
            "Truthiness and falsiness in JavaScript conditions",
            "Using switch statements for clean multi-branch matching",
            "Ordering conditions from most specific to most general",
          ],
          content: `
          # Making Decisions in Code
          Real applications respond differently depending on user state—whether someone is logged in, passed a quiz, or has enough budget to build infrastructure.

          ### Basic Conditional Flow
          \`\`\`js
          const score = 82;

          if (score >= 90) {
            console.log("Grade A");
          } else if (score >= 70) {
            console.log("Passed!");
          } else {
            console.log("Keep practicing");
          }
          \`\`\`

          ### Truthy vs. Falsy Values
          Falsy values evaluate to \`false\` inside an \`if\`: \`false\`, \`0\`, \`""\`, \`null\`, \`undefined\`, and \`NaN\`. Everything else is truthy.

          # Why This Matters (Professional Insight)
          Clear, shallow conditional branches prevent deeply nested "arrow code" and make edge cases (like empty states or guest users) easy to verify.
          `,
          practical:
            "Write an if / else if / else statement checking a city waterReserve percentage: below 20 logs 'Critical', 20–50 logs 'Low', and above 50 logs 'Healthy'.",
        },
        {
          title: "Loops (for, while, do-while)",
          description:
            "Repeat actions efficiently over counters, arrays, and dynamic conditions.",
          keyPoints: [
            "Standard for loop anatomy (initializer, condition, step)",
            "while and do-while loops when iteration count isn't known upfront",
            "Controlling flow with break and continue",
            "Avoiding accidental infinite loops",
          ],
          content: `
          # Automating Repetitive Tasks
          Instead of writing the same line 50 times, loops let your program repeat instructions reliably.

          ### The for Loop
          \`\`\`js
          for (let i = 1; i <= 5; i++) {
            console.log("Module " + i);
          }
          \`\`\`

          ### The while Loop
          \`\`\`js
          let waterLevel = 40;
          while (waterLevel < 60) {
            waterLevel += 10;
          }
          \`\`\`
          Always ensure the condition eventually turns \`false\` so the browser tab doesn't freeze in an infinite loop!

          # Why This Matters (Professional Insight)
          Rendering lists of courses, tallying test answers, and stepping through game turns all rely on well-bounded iteration.
          `,
          practical:
            "Write a for loop that prints numbers 1 through 20, skipping multiples of 3 with continue and stopping early if the number hits 17 using break.",
        },
        {
          title: "Logical Operators",
          description:
            "Combine multiple conditions cleanly using AND (&&), OR (||), and NOT (!).",
          keyPoints: [
            "Combining required conditions with AND (&&)",
            "Matching fallback options with OR (||)",
            "Inverting booleans with NOT (!)",
            "Short-circuit evaluation behavior",
          ],
          content: `
          # Combining Rules Together
          Most real decisions depend on more than one fact at a time.

          ### Core Logical Operators
          - **AND (\`&&\`):** True only if *both* conditions are true
          - **OR (\`||\`):** True if *at least one* condition is true
          - **NOT (\`!\`):** Flips \`true\` to \`false\` and \`false\` to \`true\`

          \`\`\`js
          const canUpgradeToMentor =
            coursesCompleted >= 1 && passedTests >= 1 && challengesSolved >= 1;
          \`\`\`

          # Why This Matters (Professional Insight)
          Role checks, form validation rules, and game win/fail states all combine multiple boolean expressions using \`&&\`, \`||\`, and \`!\`.
          `,
          practical:
            "Write a condition checking whether a user can unlock a pro module: they must either have isMentor === true OR (isLoggedIn === true && hasPurchased === true).",
        },
      ],
      challengePrompt:
        "In a city simulation turn, players win only if sustainability >= 75 and publicTrust >= 60, but fail immediately if waterReserve <= 10. How would you order those checks cleanly?",
      challengeGuidance: [
        "Check critical failure states (waterReserve <= 10) first as early returns",
        "Combine win thresholds with logical AND (&&)",
        "Return a default 'CONTINUE' state if neither fail nor win conditions are met",
        "Test boundary values like 10, 60, and 75 explicitly",
      ],
    },
    {
      id: "javascript-module-3",
      title: "Functions & Data",
      summary:
        "Organize logic into reusable building blocks and model structured information with arrays and objects—the core data structures powering every web and mobile application.",
      topics: [
        {
          title: "Functions & Reusability",
          description:
            "Package logic into named functions so you write code once and reuse it everywhere.",
          keyPoints: [
            "Function declarations vs. function expressions",
            "Why DRY (Don't Repeat Yourself) improves maintainability",
            "Local scope inside functions",
            "Calling functions cleanly from multiple places",
          ],
          content: `
          # Reusable Building Blocks
          A **function** is a named recipe of steps you can call whenever you need that behavior—without copying and pasting code.

          \`\`\`js
          function greetLearner(name) {
            console.log("Welcome back, " + name + "!");
          }

          greetLearner("Amara");
          greetLearner("David");
          \`\`\`

          # Why This Matters (Professional Insight)
          When a rule changes (like how quiz scores or discounts are computed), fixing it inside one well-named function updates the entire app consistently.
          `,
          practical:
            "Write a function printCourseBanner(title) that prints a formatted header for any course title, and invoke it for HTML & CSS, JavaScript, and Critical Thinking.",
        },
        {
          title: "Parameters & Return Values",
          description:
            "Pass inputs into functions and return computed results for other code to use.",
          keyPoints: [
            "Parameters (placeholders) vs. arguments (actual values)",
            "Returning values with return vs. merely logging to console",
            "Default parameter values",
            "Pure functions that don't mutate external state unexpectedly",
          ],
          content: `
          # Inputs In, Results Out
          \`console.log\` only displays text for developers. To actually send a computed value back to your app, use **\`return\`**.

          \`\`\`js
          function calculatePercentage(score, total = 10) {
            return Math.round((score / total) * 100);
          }

          const pct = calculatePercentage(8, 10); // 80
          \`\`\`
          Once \`return\` executes, the function stops immediately and hands back the result.

          # Why This Matters (Professional Insight)
          Functions that accept clean inputs and return values can be chained together, reused across screens, and tested automatically with zero UI setup.
          `,
          practical:
            "Create a function applyWaterRationing(currentReserve, amount = 5) that returns the updated water reserve capped at a maximum of 100.",
        },
        {
          title: "Arrays & Collections",
          description:
            "Store ordered lists of items and transform them with modern array methods.",
          keyPoints: [
            "Creating arrays and zero-based indexing (arr[0])",
            "Adding and removing items with push and pop",
            "Iterating cleanly with for...of and map / filter",
            "Checking array length and membership with includes",
          ],
          content: `
          # Working with Lists of Data
          An **array** stores an ordered list inside square brackets:

          \`\`\`js
          const courses = ["HTML & CSS", "JavaScript", "Critical Thinking"];
          console.log(courses[0]); // "HTML & CSS"
          console.log(courses.length); // 3

          courses.push("React Native");
          const hasJS = courses.includes("JavaScript"); // true
          \`\`\`

          ### Filtering & Transforming
          \`\`\`js
          const scores = [55, 82, 91, 64];
          const passing = scores.filter((s) => s >= 70); // [82, 91]
          \`\`\`

          # Why This Matters (Professional Insight)
          Almost every screen you build—course catalogs, quiz options, notifications, and leaderboards—renders directly from an array.
          `,
          practical:
            "Create an array of 5 quiz scores, use .filter() to keep only scores >= 70, and log how many passed.",
        },
        {
          title: "Objects & Data Modeling",
          description:
            "Represent real-world entities cleanly using key-value properties and nested structures.",
          keyPoints: [
            "Object literal syntax { key: value }",
            "Reading and updating properties via dot vs. bracket notation",
            "Modeling nested data (courses containing modules containing topics)",
            "Destructuring properties for cleaner code",
          ],
          content: `
          # Modeling Real-World Things
          When a single item has multiple attributes—like a course or a city—use an **object**:

          \`\`\`js
          const city = {
            name: "Knowledge City",
            budget: 100,
            waterReserve: 40,
            publicTrust: 70,
          };

          city.waterReserve += 15;
          const { budget, publicTrust } = city;
          \`\`\`

          # Why This Matters (Professional Insight)
          JSON APIs, Firebase documents, and Redux state stores are all built from objects containing arrays and nested objects.
          `,
          practical:
            "Model a course object with title, level, estimatedTime, and an array of modules, then write a function that returns the number of modules.",
        },
      ],
      challengePrompt:
        "You have an array of student objects with name and score properties. How would you build a reusable function that returns only the names of passing students (>= 70)?",
      challengeGuidance: [
        "Define a function taking (students, minScore = 70) as parameters",
        "Use .filter() to select student objects meeting the threshold",
        "Chain .map() to extract just each student's name property",
        "Return the resulting array without mutating the original list",
      ],
    },
    {
      id: "javascript-module-4",
      title: "Interactivity & DOM",
      summary:
        "Connect your JavaScript logic directly to live HTML pages. Learn how to select elements, react to user events, handle errors gracefully, and write concise modern ES6 syntax.",
      topics: [
        {
          title: "Events & Event Listeners",
          description:
            "Respond to clicks, keyboard typing, and form submissions in real time.",
          keyPoints: [
            "How browser events work (click, input, submit)",
            "Attaching handlers with addEventListener",
            "Preventing default form reloads with event.preventDefault()",
            "Separating event wiring from business logic",
          ],
          content: `
          # Listening to the User
          Interactive apps wait for user actions called **events** and execute callback functions in response:

          \`\`\`js
          const startBtn = document.querySelector("#start-btn");

          startBtn.addEventListener("click", () => {
            console.log("Course started!");
          });
          \`\`\`
          Always call \`event.preventDefault()\` inside form submit handlers when validating or submitting data with JavaScript so the page doesn't unexpectedly refresh.

          # Why This Matters (Professional Insight)
          Event-driven programming is the core mental model behind every web button, mobile touch handler, and interactive game control.
          `,
          practical:
            "Attach a click listener to a button that increments an on-screen counter each time the user clicks it.",
        },
        {
          title: "DOM Selection Methods",
          description:
            "Query single or multiple HTML elements accurately using CSS selectors.",
          keyPoints: [
            "querySelector for the first matching element",
            "querySelectorAll for matching collections (NodeLists)",
            "Choosing stable IDs or data attributes over fragile tags",
            "Checking that an element exists before using it",
          ],
          content: `
          # Finding Elements on the Page
          Before updating anything on screen, JavaScript needs a reference to the DOM node:

          \`\`\`js
          const titleEl = document.querySelector(".course-title");
          const cards = document.querySelectorAll(".module-card");
          \`\`\`
          Because \`querySelector\` accepts any valid CSS selector (\`#id\`, \`.class\`, \`button[type="submit"]\`), your CSS knowledge transfers directly to DOM scripting.

          # Why This Matters (Professional Insight)
          Always guard against \`null\` when selecting elements so a missing selector on another page never crashes your whole script.
          `,
          practical:
            "Inspect a webpage in DevTools Console and run document.querySelectorAll('a').length to count every link currently on the page.",
        },
        {
          title: "DOM Manipulation",
          description:
            "Update text, toggle CSS classes, and create dynamic elements smoothly.",
          keyPoints: [
            "Updating text safely with textContent vs. innerHTML",
            "Toggling visual states via classList.add / remove / toggle",
            "Creating and appending new nodes with createElement",
            "Keeping state and UI synchronized",
          ],
          content: `
          # Changing What the User Sees
          Once you select an element, you can transform its content and appearance cleanly:

          \`\`\`js
          const badge = document.querySelector(".status-badge");
          badge.textContent = "Completed";
          badge.classList.toggle("is-active");
          \`\`\`
          Prefer \`textContent\` over \`innerHTML\` whenever displaying user-entered text—it automatically treats input as plain text and protects your app against XSS injection.

          # Why This Matters (Professional Insight)
          Clean state-to-DOM updates prevent visual glitches and protect users from security vulnerabilities.
          `,
          practical:
            "Build a 'Dark Mode' toggle button that calls document.body.classList.toggle('dark') and updates the button text between 'Enable Dark Mode' and 'Disable Dark Mode'.",
        },
        {
          title: "Basic Error Handling",
          description:
            "Anticipate unexpected inputs or network failures using try/catch without crashing the UI.",
          keyPoints: [
            "Catching runtime exceptions with try / catch / finally",
            "Reading error.message cleanly",
            "Validating inputs proactively with throw new Error(...)",
            "Showing helpful user feedback instead of silent failures",
          ],
          content: `
          # Failing Gracefully
          In real-world apps, networks drop, JSON data can be malformed, and users enter unexpected values. Wrapping risky operations in \`try / catch\` keeps your app responsive:

          \`\`\`js
          try {
            const parsed = JSON.parse(rawInput);
            console.log(parsed);
          } catch (error) {
            console.error("Invalid JSON provided:", error.message);
          }
          \`\`\`

          # Why This Matters (Professional Insight)
          Users judge app quality by how clearly it recovers from mistakes. Catching errors and surfacing friendly messages turns broken moments into trust.
          `,
          practical:
            "Write a function safeDivide(a, b) that throws an Error if b === 0, then call it inside a try/catch block to log a clean recovery message.",
        },
        {
          title: "Introduction to ES6 Features",
          description:
            "Write concise, expressive modern JavaScript with arrow functions, destructuring, and spread syntax.",
          keyPoints: [
            "Arrow functions (const add = (a, b) => a + b)",
            "Template literals for multi-line and interpolated strings",
            "Object and array destructuring",
            "Spread operator (...) for immutable copies",
          ],
          content: `
          # Modern JavaScript Syntax (ES6+)
          Modern codebases rely on ES6+ shortcuts that reduce boilerplate while keeping intent crystal clear:

          \`\`\`js
          const formatUser = ({ firstName, role = "Member" }) =>
            \`\${firstName} (\${role})\`;

          const updatedCourses = [...existingCourses, newCourse];
          \`\`\`

          # Why This Matters (Professional Insight)
          React, React Native, and Redux heavily rely on arrow functions, destructuring, and the spread operator to update state cleanly without mutating original arrays or objects.
          `,
          practical:
            "Refactor a traditional function and string concatenation expression into an arrow function using object destructuring and a template literal.",
        },
      ],
      challengePrompt:
        "A user clicks 'Submit Quiz' on a form, the page reloads unexpectedly, and the feedback badge never updates. Diagnose the causes and outline the fix.",
      challengeGuidance: [
        "Call event.preventDefault() in the submit event listener to stop the browser reload",
        "Verify the badge selector with querySelector and confirm it isn't null",
        "Update the badge via textContent and classList instead of innerHTML",
        "Wrap score parsing in try/catch to handle missing or invalid selections gracefully",
      ],
    },
  ],
  outcomes: [
    "Write clean, bug-resistant JavaScript using modern let and const",
    "Control program behavior with conditionals, logical operators, and loops",
    "Organize reusable code with functions, parameters, and return values",
    "Model real-world application data using arrays and objects",
    "Create interactive web experiences with DOM events and manipulation",
    "Handle runtime errors cleanly and apply modern ES6+ syntax",
  ],
};

export default javascriptCourse;
