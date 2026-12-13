const cloudDevOpsCourse = {
  color: "#EDE9FE",
  description:
    "Automate CI/CD pipelines, containerize apps with Docker, and deploy resilient cloud infrastructure.",
  estimatedTime: "22–28 hours",
  id: "cloud-devops",
  intro:
    "Shipping software reliably to millions of users requires more than writing features—it demands repeatable builds, containers, cloud networking, and real-time observability. In this course, you will learn Linux & Git workflows, Docker packaging, CI/CD automation, and cloud architecture essentials.",
  level: "Intermediate",
  title: "Cloud & DevOps",
  careerTrack: "fullstack-engineering" as const,
  targetCareerStage: "year-2" as const,
  skillsTaught: [
    "Linux & CLI",
    "Docker Containers",
    "CI/CD Pipelines",
    "Cloud Architecture",
    "Observability & Monitoring",
  ],
  modules: [
    {
      id: "cloud-devops-module-1",
      title: "Linux, CLI & Git Workflows",
      summary:
        "Navigate server environments confidently from the terminal and collaborate cleanly with trunk-based Git practices.",
      topics: [
        {
          title: "Essential Linux Server Commands",
          description:
            "Inspect processes, file permissions, environment variables, and service logs from the shell.",
          keyPoints: [
            "Navigating directories, piping output, and searching logs with grep",
            "Understanding Unix permissions (chmod, chown) and least privilege",
            "Inspecting listening ports, memory, and CPU usage",
            "Writing simple bash automation scripts safely",
          ],
          content: `
          # The Server Runs on Linux
          Nearly every cloud container and virtual machine runs Linux. Mastering a handful of commands lets you diagnose live issues in seconds:
          - \`ps aux | grep node\` → inspect running services
          - \`tail -n 100 app.log\` → read recent server events
          - \`chmod 600 .env\` → restrict sensitive config files

          # Why This Matters (Professional Insight)
          Engineers who are comfortable in the CLI debug deployment issues 5× faster than teammates who treat infrastructure as a black box.
          `,
          practical:
            "Write a short bash script that checks if a build folder exists, runs npm test, and exits immediately on error (set -e).",
        },
        {
          title: "Git Branching & Code Review Discipline",
          description:
            "Use small pull requests, clean commit histories, and protected main branches to keep production stable.",
          keyPoints: [
            "Short-lived feature branches vs. painful long-lived merge conflicts",
            "Writing descriptive PR summaries with test evidence",
            "Enforcing required status checks before merging to main",
            "Using git revert safely when rolling back a bad release",
          ],
          content: `
          # Small PRs Ship Faster and Safer
          A 150-line pull request gets reviewed thoroughly in 15 minutes; a 2,000-line pull request hides subtle bugs for days.

          # Why This Matters (Professional Insight)
          Clean Git habits and thoughtful code reviews are core evaluation criteria for intermediate and senior engineering promotions.
          `,
          practical:
            "Draft a 4-section Pull Request template covering Summary, Risk Assessment, Test Verification, and Rollback Plan.",
        },
        {
          title: "Networking, DNS & HTTPS Essentials",
          description:
            "Trace traffic cleanly from DNS records through reverse proxies, TLS termination, and application ports.",
          keyPoints: [
            "DNS A, CNAME, and TXT records for custom domains",
            "How reverse proxies (Nginx / Cloud Load Balancer) route traffic",
            "TLS/HTTPS certificates and automatic renewal",
            "Diagnosing CORS, 502 Bad Gateway, and timeout errors",
          ],
          content: `
          # Understanding What Happens Between User and App
          When a user sees \`502 Bad Gateway\`, the load balancer reached your server, but your app process crashed or bound to the wrong port. Checking container port binding (\`0.0.0.0:3000\`) immediately pinpoints the fix.

          # Why This Matters (Professional Insight)
          Networking literacy removes the mystery from production outages and domain setups.
          `,
          practical:
            "Trace the exact network hops from a mobile app HTTPS request to a containerized API behind a cloud load balancer.",
        },
      ],
      challengePrompt:
        "Your web app works locally on localhost:3000, but returns 502 Bad Gateway after deploying to the cloud. How do you systematically troubleshoot it?",
      challengeGuidance: [
        "Verify the app binds to 0.0.0.0 and reads the platform's PORT environment variable.",
        "Inspect container startup logs for missing environment secrets or crash tracebacks.",
        "Confirm the load balancer health-check path returns HTTP 200.",
      ],
    },
    {
      id: "cloud-devops-module-2",
      title: "Containers & Docker Packaging",
      summary:
        "Package applications with deterministic dependencies using multi-stage Dockerfiles and local compose stacks.",
      topics: [
        {
          title: "Why Containers Solve 'Works on My Machine'",
          description:
            "Bundle runtime versions, OS libraries, and application code into immutable images.",
          keyPoints: [
            "Images (blueprints) vs. Containers (running instances)",
            "Layer caching for fast rebuilds during development",
            "Keeping containers stateless so they scale horizontally",
            "Using .dockerignore to exclude node_modules and secrets",
          ],
          content: `
          # Immutable, Repeatable Builds
          If your container passes tests in CI, the exact same image runs in staging and production—eliminating OS drift and missing package surprises.

          # Why This Matters (Professional Insight)
          Container fluency is expected across virtually all modern full-stack, backend, and platform engineering roles.
          `,
          practical:
            "List 5 files or folders that must always be placed in .dockerignore before building a Node.js or Python image.",
        },
        {
          title: "Multi-Stage Dockerfiles & Security",
          description:
            "Shrink image sizes and reduce attack surface by separating build tools from the minimal runtime image.",
          keyPoints: [
            "Compiling TypeScript/Vite assets in a builder stage, copying only dist/ to runtime",
            "Running containers as a non-root user for security",
            "Pinning specific base image versions (e.g., node:22-alpine) instead of :latest",
            "Never baking .env secret files into image layers",
          ],
          content: `
          # Lean, Secure Images
          \`\`\`dockerfile
          FROM node:22-alpine AS builder
          WORKDIR /app
          COPY package*.json ./
          RUN npm ci
          COPY . .
          RUN npm run build

          FROM node:22-alpine
          WORKDIR /app
          USER node
          COPY --from=builder /app/dist ./dist
          CMD ["node", "dist/server.js"]
          \`\`\`

          # Why This Matters (Professional Insight)
          Smaller images pull faster during autoscaling and expose far fewer OS vulnerabilities.
          `,
          practical:
            "Audit a single-stage Dockerfile and identify 3 improvements to reduce image size and harden container security.",
        },
        {
          title: "Local Multi-Service Stacks",
          description:
            "Orchestrate frontend, API, database, and cache services together with one command.",
          keyPoints: [
            "Defining services, internal networks, and named volumes in Compose",
            "Persisting local database data across restarts",
            "Using health checks so API containers wait until the database is ready",
            "Mirroring production topology cleanly on developer laptops",
          ],
          content: `
          # One-Command Onboarding
          New engineers should be able to clone a repo, copy \`.env.example\`, and start the entire stack cleanly without spending two days installing databases manually.

          # Why This Matters (Professional Insight)
          Fast local setup dramatically accelerates team onboarding and reduces environment bugs.
          `,
          practical:
            "Design a Compose architecture connecting a web service, PostgreSQL database volume, and Redis cache on a shared private network.",
        },
      ],
      challengePrompt:
        "Your Docker image grew to 1.8 GB, takes 9 minutes to deploy, and runs as root. How do you optimize and secure it?",
      challengeGuidance: [
        "Add a .dockerignore file excluding .git, local caches, and build artifacts.",
        "Convert to a multi-stage build copying only production dependencies and compiled output into an alpine/slim runtime image.",
        "Switch execution to a non-root USER and inject secrets at runtime only.",
      ],
    },
    {
      id: "cloud-devops-module-3",
      title: "CI/CD Pipelines & Automated Releases",
      summary:
        "Build automated quality gates that lint, test, scan, and deploy every change safely with instant rollback.",
      topics: [
        {
          title: "Continuous Integration Quality Gates",
          description:
            "Run type checks, unit tests, and vulnerability scans automatically on every pull request.",
          keyPoints: [
            "Fast feedback loops: lint + typecheck + unit tests in under 5 minutes",
            "Caching package dependencies in CI runners",
            "Blocking merges automatically when checks fail",
            "Scanning dependencies for known high-severity CVEs",
          ],
          content: `
          # Automated Safety Nets
          Continuous Integration catches broken imports, failing tests, and accidental secret leaks *before* code ever reaches main.

          # Why This Matters (Professional Insight)
          Teams with reliable CI ship multiple times a day with far lower incident rates than teams doing manual monthly releases.
          `,
          practical:
            "Outline a 4-job GitHub Actions workflow: Install → Lint & Typecheck → Run Tests → Build Artifact.",
        },
        {
          title: "Zero-Downtime Deployment Strategies",
          description:
            "Release updates seamlessly using rolling updates, blue-green environments, and canary traffic splits.",
          keyPoints: [
            "Rolling deployments replacing instances gradually after passing health checks",
            "Blue-Green swaps for instant one-click rollback",
            "Canary rollouts testing 5% of live traffic before 100%",
            "Feature flags to decouple code deployment from feature launch",
          ],
          content: `
          # Releasing Without Taking the App Offline
          With **canary deployments** and **feature flags**, if error rates tick up at 5% traffic, the platform automatically halts rollout and reverts—protecting 95% of users.

          # Why This Matters (Professional Insight)
          Decoupling deploys from launches eliminates midnight maintenance windows and high-stress release nights.
          `,
          practical:
            "Compare Rolling vs. Blue-Green deployments for an EdTech platform running live timed exams.",
        },
        {
          title: "Infrastructure as Code (IaC)",
          description:
            "Define cloud databases, storage buckets, and IAM roles in version-controlled templates.",
          keyPoints: [
            "Why clicking in cloud consoles causes configuration drift",
            "Declarative infrastructure definitions (Terraform / Pulumi / Cloud Run YAML)",
            "Reviewing infrastructure changes via Pull Requests",
            "Spinning up identical staging and production environments reliably",
          ],
          content: `
          # Reproducible Cloud Infrastructure
          Treating infrastructure as code lets teams recreate an entire staging environment in minutes and audit every firewall or permission change in Git history.

          # Why This Matters (Professional Insight)
          IaC is the cornerstone of scalable, auditable cloud operations.
          `,
          practical:
            "List 4 cloud resources (compute, database, secret manager, alert policy) you would codify in IaC for Knowledge City.",
        },
      ],
      challengePrompt:
        "A manual deployment accidentally overwrote production environment variables and took checkout offline for 45 minutes. How do you redesign the release process?",
      challengeGuidance: [
        "Store environment secrets in a managed Secret Manager separated by staging and production.",
        "Automate deployments via CI/CD triggered from main with required tests and health checks.",
        "Adopt Blue-Green or instant revision rollback so any faulty release reverts in under 60 seconds.",
      ],
    },
    {
      id: "cloud-devops-module-4",
      title: "Cloud Architecture & Observability",
      summary:
        "Scale stateless services, instrument logs/metrics/traces, and run blameless incident postmortems.",
      topics: [
        {
          title: "Autoscaling, Caching & CDN Layers",
          description:
            "Serve global users swiftly by offloading static assets to edge CDNs and scaling stateless APIs.",
          keyPoints: [
            "Using CDNs for JS bundles, images, and course videos close to learners",
            "Stateless app design enabling horizontal autoscaling",
            "Caching hot read queries cleanly with short TTLs",
            "Right-sizing cloud services to control monthly infrastructure costs",
          ],
          content: `
          # Fast Everywhere, Cost-Efficient by Design
          Never store uploaded files or user sessions only on local container disk—use object storage (Cloud Storage / S3) and managed databases so containers can scale from 1 to 20 instances automatically during peak exam hours.

          # Why This Matters (Professional Insight)
          Cloud cost awareness and horizontal scalability are prized in intermediate and senior engineering interviews.
          `,
          practical:
            "Identify which parts of Knowledge City belong on a CDN, object storage, serverless compute, and managed database.",
        },
        {
          title: "The Three Pillars of Observability",
          description:
            "Detect issues before users complain using structured logs, Golden Signals metrics, and distributed traces.",
          keyPoints: [
            "Golden Signals: Latency, Traffic, Errors, and Saturation",
            "Structured JSON logs with request correlation IDs (never logging secrets/PII)",
            "Actionable alerts that page on real user impact, avoiding alert fatigue",
            "Defining clear SLOs (e.g., 99.9% successful API responses)",
          ],
          content: `
          # Seeing Inside Live Production Systems
          When a learner reports "checkout failed," a correlation ID lets you trace that exact request across load balancer, API, and database in seconds.

          # Why This Matters (Professional Insight)
          Observability turns blind guessing during outages into calm, evidence-driven resolution.
          `,
          practical:
            "Define 3 alert thresholds (Error Rate, P95 Latency, DB Connections) that should notify your on-call engineering channel.",
        },
        {
          title: "Incident Response & Blameless Postmortems",
          description:
            "Recover rapidly during outages and turn every incident into durable system improvements.",
          keyPoints: [
            "Mitigate user impact first (rollback/disable flag), investigate deep root cause second",
            "Communicating clear status updates to stakeholders",
            "Writing blameless postmortems focused on system gaps, not blaming individuals",
            "Tracking concrete prevention action items to completion",
          ],
          content: `
          # Learning Faster From Failure
          High-reliability engineering cultures ask *"Why did our pipeline allow this defect into production?"* rather than *"Who typed the bug?"* That psychological safety encourages teams to surface risks early.

          # Why This Matters (Professional Insight)
          Calm incident leadership signals readiness for Senior Engineer, Tech Lead, and Mentor roles.
          `,
          practical:
            "Draft a 1-page blameless postmortem template with Timeline, Impact, Root Cause, What Went Well, and Action Items.",
        },
      ],
      challengePrompt:
        "During a major cohort launch, API latency jumps from 120ms to 4.5 seconds and timeouts spike. Walk through your first 15 minutes of incident response.",
      challengeGuidance: [
        "Inspect Golden Signals (error rate, P95 latency, DB CPU, container count) to isolate the bottleneck.",
        "Mitigate immediately: scale stateless instances, enable read caching, or shed non-critical background jobs.",
        "Document timeline and follow up with a blameless postmortem + load-test action item.",
      ],
    },
  ],
  outcomes: [
    "Operate Linux servers, Git review workflows, and HTTPS networking with confidence",
    "Package lean, secure multi-stage Docker containers and local stacks",
    "Build automated CI/CD pipelines with zero-downtime deployment and instant rollback",
    "Architect horizontally scalable, cost-aware cloud applications",
    "Instrument Golden Signal observability and lead blameless incident postmortems",
  ],
};

export default cloudDevOpsCourse;
