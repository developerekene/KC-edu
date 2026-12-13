const pythonBackendCourse = {
  color: "#DCFCE7",
  description:
    "Design scalable APIs, clean server logic, and persistent databases using Python.",
  estimatedTime: "24–30 hours",
  id: "python-backend",
  intro:
    "Backend engineering powers authentication, business rules, payments, and data storage behind every digital product. In this course, you will progress from clean Python fundamentals and modular architecture to building secure RESTful APIs, relational data models, and production-ready backend services.",
  level: "Beginner to Intermediate",
  title: "Python & Backend",
  careerTrack: "fullstack-engineering" as const,
  targetCareerStage: "year-1" as const,
  skillsTaught: [
    "Python 3",
    "REST API Design",
    "Database Modeling",
    "Authentication",
    "Backend Error Handling",
  ],
  modules: [
    {
      id: "python-backend-module-1",
      title: "Python Core Foundations",
      summary:
        "Master clean Python syntax, core data structures, functions, and modular project organization for server-side engineering.",
      topics: [
        {
          title: "Python Syntax & Execution Model",
          description:
            "Understand how Python executes scripts, manages indentation-based blocks, and uses virtual environments.",
          keyPoints: [
            "Clean indentation and PEP 8 readability conventions",
            "Dynamic typing vs. optional type hints for maintainability",
            "Isolating dependencies with venv and requirements.txt",
            "Running interactive diagnostics with the Python REPL",
          ],
          content: `
          # Why Python Powers Modern Backends
          Python prioritizes readability and rapid engineering iteration. Teams use it for REST APIs (FastAPI, Django, Flask), automation pipelines, and AI services.

          # Type-Hinted Functions
          Modern production Python uses type annotations so teammates and static checkers catch bugs early:
          \`\`\`python
          def calculate_net_payout(gross_usd: float, fee_rate: float = 0.15) -> float:
              return round(gross_usd * (1 - fee_rate), 2)
          \`\`\`

          # Virtual Environments
          Always isolate project packages so system tools never conflict:
          - Create: \`python -m venv .venv\`
          - Activate and install pinned dependencies via \`pip install -r requirements.txt\`

          # Why This Matters (Professional Insight)
          Predictable environments and type hints separate hobby scripts from production services that teams can safely deploy every day.
          `,
          practical:
            "Write a type-hinted Python function that accepts a list of course prices and returns the total revenue after a 15% platform fee.",
        },
        {
          title: "Lists, Dictionaries & Sets",
          description:
            "Choose the right built-in collection for fast lookups, deduplication, and JSON payload transformation.",
          keyPoints: [
            "O(1) key lookup in dictionaries vs. linear scans in lists",
            "List and dictionary comprehensions for clean transformations",
            "Using sets for membership checks and removing duplicates",
            "Safe nested access using .get() defaults",
          ],
          content: `
          # Modeling Real API Payloads
          JSON responses map directly to Python dictionaries and lists.

          \`\`\`python
          learner = {
              "id": "usr_104",
              "track": "fullstack-engineering",
              "completed_courses": ["html-css", "python-backend"],
          }
          email = learner.get("email", "not-provided")
          \`\`\`

          # Comprehensions for Clean Pipelines
          \`\`\`python
          active_ids = [u["id"] for u in users if u.get("active")]
          \`\`\`

          # Why This Matters (Professional Insight)
          Replacing nested loops over lists with dictionary/set lookups can cut API endpoint latency from seconds down to single-digit milliseconds.
          `,
          practical:
            "Transform a list of 5 user dictionaries into a dictionary keyed by user ID containing only active accounts.",
        },
        {
          title: "Error Handling & Modular Services",
          description:
            "Structure reusable service modules and catch domain errors predictably with try/except blocks.",
          keyPoints: [
            "Catching specific exceptions instead of bare except clauses",
            "Raising custom domain exceptions for validation errors",
            "Separating route handlers from business logic modules",
            "Structured logging for production debugging",
          ],
          content: `
          # Defensive Server Code
          A single unhandled exception should never crash an entire API worker or leak stack traces to end users.

          \`\`\`python
          class InsufficientBalanceError(ValueError):
              pass

          def request_payout(balance: float, amount: float) -> float:
              if amount <= 0 or amount > balance:
                  raise InsufficientBalanceError("Requested amount exceeds available balance.")
              return round(balance - amount, 2)
          \`\`\`

          # Why This Matters (Professional Insight)
          Clean separation between HTTP routes, service logic, and database queries makes unit testing straightforward and onboarding faster.
          `,
          practical:
            "Create a custom ValidationError class and wrap an enrollment parser in try/except so invalid payloads return a clear error message.",
        },
      ],
      challengePrompt:
        "A Python script processes 50,000 enrollments slowly because it scans a list inside a loop and crashes on missing email fields. How would you refactor it?",
      challengeGuidance: [
        "Index existing records in a dictionary or set keyed by user ID for O(1) lookups.",
        "Use .get() with sensible defaults and explicit validation checks.",
        "Raise or log structured errors for malformed rows instead of crashing the batch.",
      ],
    },
    {
      id: "python-backend-module-2",
      title: "RESTful API Architecture",
      summary:
        "Design intuitive HTTP endpoints, status codes, schema validation, and predictable JSON contracts.",
      topics: [
        {
          title: "HTTP Methods & Resource Naming",
          description:
            "Map Create, Read, Update, and Delete workflows cleanly to REST nouns and standard status codes.",
          keyPoints: [
            "Plural noun URIs: GET /courses, POST /courses, PATCH /courses/{id}",
            "Accurate status codes: 200, 201, 204, 400, 401, 403, 404, 409",
            "Idempotency rules for GET, PUT, and DELETE endpoints",
            "Pagination, sorting, and filtering query parameters",
          ],
          content: `
          # Designing Predictable APIs
          Great APIs feel obvious before a frontend developer even reads the docs.

          ### Standard Resource Mapping
          - \`GET /api/v1/courses?track=frontend&limit=20\` → \`200 OK\`
          - \`POST /api/v1/courses\` → \`201 Created\`
          - \`PATCH /api/v1/courses/42\` → \`200 OK\`
          - \`DELETE /api/v1/courses/42\` → \`204 No Content\`

          # Why This Matters (Professional Insight)
          Consistent HTTP semantics allow browsers, gateways, and client SDKs to cache, retry, and handle errors automatically.
          `,
          practical:
            "Draft the complete REST endpoint specification (method, URL, status codes, JSON shape) for a Mentor Office Hours booking service.",
        },
        {
          title: "Request Validation & Serialization",
          description:
            "Validate every untrusted input payload at the API boundary using strict schemas.",
          keyPoints: [
            "Validating required fields, numeric bounds, and string lengths",
            "Returning clear field-level 422 / 400 validation errors",
            "Stripping internal fields (like password hashes) from API responses",
            "Versioning response contracts safely without breaking mobile clients",
          ],
          content: `
          # Never Trust Client Input
          Every query string, header, and JSON body can be forged. Always validate payloads with a schema model (e.g., Pydantic in FastAPI) before touching your database.

          \`\`\`python
          from pydantic import BaseModel, Field

          class CreateCourseRequest(BaseModel):
              title: str = Field(min_length=4, max_length=120)
              price_usd: float = Field(ge=0, le=999)
          \`\`\`

          # Why This Matters (Professional Insight)
          Boundary validation prevents corrupted database state, stops injection vectors, and generates up-to-date OpenAPI documentation automatically.
          `,
          practical:
            "Define input and output schemas for a Capstone Submission endpoint ensuring only valid HTTPS URLs and non-empty summaries are accepted.",
        },
        {
          title: "Async Workflows & Background Jobs",
          description:
            "Keep API latency low by offloading emails, video processing, and PDF certificates to background workers.",
          keyPoints: [
            "Synchronous request-response vs. asynchronous job queues",
            "Preventing request timeouts during heavy I/O operations",
            "Retry policies with exponential backoff and dead-letter queues",
            "Tracking job status cleanly for the frontend UI",
          ],
          content: `
          # Keeping Endpoints Fast
          Users should never wait 12 seconds for a welcome email or certificate PDF to render during checkout.
          1. Save the core database record and return \`201 Created\` immediately.
          2. Enqueue a background task (e.g., Celery, RQ, or Cloud Tasks) to generate assets and send notifications.

          # Why This Matters (Professional Insight)
          Decoupling slow third-party APIs from critical user flows keeps your platform resilient even when external mail or payment providers experience spikes.
          `,
          practical:
            "Map out which actions in a course purchase flow should execute synchronously vs. asynchronously in a background queue.",
        },
      ],
      challengePrompt:
        "Your course creation endpoint takes 9 seconds and frequently times out because it compresses video thumbnails and sends 500 emails inline. How do you redesign it?",
      challengeGuidance: [
        "Validate the payload, save the course record, and immediately return 201 Created.",
        "Push thumbnail processing and bulk email notifications onto an asynchronous job queue.",
        "Add idempotency keys and retry backoff so transient third-party failures recover safely.",
      ],
    },
    {
      id: "python-backend-module-3",
      title: "Databases & Data Modeling",
      summary:
        "Model normalized relational tables, enforce constraints, index high-traffic queries, and manage schema migrations.",
      topics: [
        {
          title: "Relational Schemas & Foreign Keys",
          description:
            "Translate real business relationships (one-to-many and many-to-many) into clean tables.",
          keyPoints: [
            "Primary keys, foreign keys, and referential integrity",
            "Join tables for many-to-many relationships (learners ↔ courses)",
            "NOT NULL, UNIQUE, and CHECK constraints at the database layer",
            "Timestamps (created_at, updated_at) for audit trails",
          ],
          content: `
          # Designing Durable Data Models
          Good database schemas make invalid states impossible to store.

          - **One-to-Many:** One Mentor publishes many Courses (\`courses.mentor_id -> users.id\`)
          - **Many-to-Many:** Many Learners enroll in many Courses via an \`enrollments\` join table with a unique constraint on \`(user_id, course_id)\`.

          # Why This Matters (Professional Insight)
          Enforcing uniqueness and foreign keys in the database protects your application even under concurrent traffic spikes.
          `,
          practical:
            "Sketch tables and foreign keys for users, courses, enrollments, and payout_requests, marking every UNIQUE constraint.",
        },
        {
          title: "Indexing & Query Performance",
          description:
            "Eliminate slow full-table scans by indexing filter columns and fixing N+1 query loops.",
          keyPoints: [
            "How B-tree indexes accelerate WHERE and ORDER BY lookups",
            "Spotting and fixing the classic N+1 query bottleneck",
            "Using EXPLAIN ANALYZE to measure actual query plans",
            "Balancing read speed against write overhead",
          ],
          content: `
          # Preventing Slow Dashboards
          Fetching 50 courses and then running 50 separate queries to count enrollments per course is the **N+1 problem**. Instead, aggregate in one JOIN/GROUP BY query and add a composite index on \`(course_id, created_at)\`.

          # Why This Matters (Professional Insight)
          Understanding query plans is one of the clearest markers separating an intermediate backend engineer from a junior developer.
          `,
          practical:
            "Identify which columns should be indexed on an enrollments table that frequently filters by user_id and sorts by enrolled_at DESC.",
        },
        {
          title: "Transactions & Safe Migrations",
          description:
            "Protect multi-step financial writes with ACID transactions and zero-downtime schema changes.",
          keyPoints: [
            "Atomicity: all steps commit together or roll back cleanly",
            "Using transactions for Mentor payouts and course purchases",
            "Expand-and-contract pattern for safe production migrations",
            "Always backing up before destructive schema drops",
          ],
          content: `
          # All-or-Nothing Reliability
          When recording a course purchase and crediting a Mentor wallet, wrap both writes inside a single database transaction. If either fails, the database rolls back so money is never duplicated or lost.

          # Why This Matters (Professional Insight)
          ACID transactions and reversible migrations keep live applications trustworthy as schemas evolve over years.
          `,
          practical:
            "Outline the exact transaction steps needed when a Mentor requests a $120 payout from their wallet.",
        },
      ],
      challengePrompt:
        "Two concurrent requests withdraw the last $100 from a Mentor's wallet at the exact same millisecond, causing a negative balance. How do you prevent this?",
      challengeGuidance: [
        "Wrap the balance check and ledger insert inside a database transaction.",
        "Use row-level locking (SELECT ... FOR UPDATE) or an atomic conditional UPDATE.",
        "Add a CHECK (balance >= 0) database constraint as a final safety net.",
      ],
    },
    {
      id: "python-backend-module-4",
      title: "Authentication, Security & Deployment",
      summary:
        "Secure endpoints with token auth, role-based access control, automated testing, and reliable cloud deployment.",
      topics: [
        {
          title: "Authentication & Role-Based Access",
          description:
            "Verify user identity securely and enforce Member vs. Mentor permissions on every route.",
          keyPoints: [
            "Password hashing with Argon2 / bcrypt (never plaintext)",
            "Short-lived JWT / session tokens and server-side verification",
            "Authorization checks: verifying resource ownership before edits",
            "Preventing IDOR (Insecure Direct Object Reference) vulnerabilities",
          ],
          content: `
          # AuthN vs. AuthZ
          - **Authentication (AuthN):** Who are you?
          - **Authorization (AuthZ):** Are you allowed to edit THIS course or view THIS payout ledger?

          Always derive the actor's \`uid\` from a verified server-side token—never trust a \`userId\` passed in the request body.

          # Why This Matters (Professional Insight)
          Missing authorization checks are among the most common real-world security incidents in production APIs.
          `,
          practical:
            "Write a server-side guard check that ensures only the course's instructorId (or an Admin) can update a course's price.",
        },
        {
          title: "Automated API Testing",
          description:
            "Build fast unit and integration tests with pytest to catch regressions before release.",
          keyPoints: [
            "Testing happy paths, boundary inputs, and 401/403 failure cases",
            "Using isolated test databases and fixtures",
            "Mocking external payment/email providers cleanly",
            "Running test suites automatically on every pull request",
          ],
          content: `
          # Confidence to Ship Daily
          Every critical endpoint should have automated tests asserting both success responses AND unauthorized rejection (401/403).

          # Why This Matters (Professional Insight)
          Strong test suites turn stressful Friday deployments into calm, routine releases.
          `,
          practical:
            "List 5 pytest test cases (2 happy path, 3 edge/security cases) for a POST /api/payouts endpoint.",
        },
        {
          title: "Environment Config & Production Readiness",
          description:
            "Manage secrets safely, add health checks, and monitor latency and error rates in production.",
          keyPoints: [
            "Loading secrets exclusively from environment variables (never Git)",
            "Exposing /healthz readiness endpoints for load balancers",
            "Rate limiting sensitive login and password-reset endpoints",
            "Structured JSON logs and alerting on 5xx spikes",
          ],
          content: `
          # Preparing for Real Traffic
          Before launching any backend service:
          1. Move all API keys and DB URLs to environment secrets.
          2. Configure strict CORS allowlists and rate limiting.
          3. Monitor P95 response time and 5xx error counts.

          # Why This Matters (Professional Insight)
          Operational discipline is what turns working local code into a reliable business platform.
          `,
          practical:
            "Create a 6-item production launch checklist covering secrets, health checks, rate limits, and automated backups.",
        },
      ],
      challengePrompt:
        "A new API endpoint lets users download certificates via GET /certificates?userId=123, and someone discovers they can view other users' private records by changing the number. How do you fix it?",
      challengeGuidance: [
        "Require a verified authentication token in the Authorization header.",
        "Derive the authenticated user ID from the verified token rather than trusting query parameters.",
        "Add an automated integration test verifying that requesting another user's private resource returns 403 Forbidden.",
      ],
    },
  ],
  outcomes: [
    "Write clean, modular, type-hinted Python backend services",
    "Design predictable RESTful APIs with strict schema validation",
    "Model relational databases with constraints, indexes, and transactions",
    "Implement secure authentication and role-based access control",
    "Write automated API tests and ship production-ready backend systems",
  ],
};

export default pythonBackendCourse;
