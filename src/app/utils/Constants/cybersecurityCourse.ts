const cybersecurityCourse = {
  color: "#FEE2E2",
  description:
    "Defend modern web and cloud systems using threat modeling, OWASP defenses, and secure architecture.",
  estimatedTime: "20–24 hours",
  id: "cybersecurity",
  intro:
    "Security is every engineer's responsibility—not an afterthought tacked on before launch. In this course, you will learn how attackers think, how to defend against OWASP Top 10 web vulnerabilities, how authentication and encryption protect user data, and how to run structured threat models.",
  level: "Beginner to Intermediate",
  title: "Cybersecurity",
  careerTrack: "critical-thinking-leadership" as const,
  targetCareerStage: "year-2" as const,
  skillsTaught: [
    "Threat Modeling",
    "OWASP Top 10 Defense",
    "Auth & Cryptography",
    "Secure Cloud & Network",
    "Incident Response",
  ],
  modules: [
    {
      id: "cybersecurity-module-1",
      title: "Security Mindset & Threat Modeling",
      summary:
        "Apply the CIA Triad, least privilege, and structured STRIDE threat modeling to identify security risks before writing code.",
      topics: [
        {
          title: "The CIA Triad & Defense in Depth",
          description:
            "Balance Confidentiality, Integrity, and Availability using layered independent safeguards.",
          keyPoints: [
            "Confidentiality (protecting private data), Integrity (preventing tampering), Availability (staying online)",
            "Defense in depth: never relying on a single perimeter wall",
            "Principle of Least Privilege for users, APIs, and database roles",
            "Fail-closed defaults when authorization checks error out",
          ],
          content: `
          # Security Is Built in Layers
          Even if a frontend button is hidden in the UI, an attacker can call your API directly with \`curl\`. **Defense in depth** enforces validation and authorization in the UI, the API server, AND database security rules simultaneously.

          # Why This Matters (Professional Insight)
          Thinking in layers prevents single-point failures from escalating into full data breaches.
          `,
          practical:
            "Identify how Confidentiality, Integrity, and Availability each apply to a Mentor Payout Wallet.",
        },
        {
          title: "STRIDE Threat Modeling",
          description:
            "Systematically uncover spoofing, tampering, privilege escalation, and data leaks during design.",
          keyPoints: [
            "Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege",
            "Mapping trust boundaries between browser, API, third-party webhooks, and database",
            "Prioritizing threats by likelihood and business impact",
            "Integrating 20-minute threat modeling into feature RFCs",
          ],
          content: `
          # Catching Flaws on the Whiteboard
          Fixing a security flaw during architecture review costs minutes; fixing it after a breach costs customer trust and months of recovery. Draw your data flow diagram, circle every **trust boundary**, and run STRIDE against each crossing.

          # Why This Matters (Professional Insight)
          Engineers who run proactive threat models stand out immediately as trustworthy technical leaders.
          `,
          practical:
            "Apply STRIDE to a KYC document upload flow and list 3 concrete risks along with their mitigations.",
        },
        {
          title: "Supply Chain & Dependency Security",
          description:
            "Protect applications from compromised third-party packages, typosquatting, and leaked credentials.",
          keyPoints: [
            "Auditing npm/pip dependencies regularly and pinning lockfiles",
            "Avoiding unnecessary bloated packages for trivial utilities",
            "Pre-commit secret scanning to block API keys from entering Git",
            "Rotating compromised credentials immediately",
          ],
          content: `
          # Your App Inherits Every Dependency's Risk
          A single compromised npm package can silently exfiltrate environment variables during build time. Keep dependencies minimal, review lockfile diffs, and run automated security audits in CI.

          # Why This Matters (Professional Insight)
          Supply chain attacks are one of the fastest-growing threats facing modern software teams.
          `,
          practical:
            "Write a 4-point checklist your team should check before installing a new third-party open-source package.",
        },
      ],
      challengePrompt:
        "A developer accidentally committed a cloud API key to a public GitHub repository for 3 minutes before deleting the commit. What must happen immediately?",
      challengeGuidance: [
        "Assume the key is already scraped and compromised—revoke and rotate it immediately.",
        "Audit cloud access logs for unauthorized usage during the exposure window.",
        "Add secret-scanning hooks and move secrets strictly to environment/secret management.",
      ],
    },
    {
      id: "cybersecurity-module-2",
      title: "OWASP Top 10 Web Defenses",
      summary:
        "Eliminate injection, XSS, broken access control, and SSRF with concrete secure coding patterns.",
      topics: [
        {
          title: "Stopping Injection (SQLi & Command Injection)",
          description:
            "Keep untrusted user input strictly separated from executable query and shell syntax.",
          keyPoints: [
            "Always using parameterized queries / ORM bindings—never string concatenation",
            "Validating input types, formats, and allowlisted values",
            "Avoiding dynamic shell execution with user-supplied arguments",
            "Applying least-privilege database credentials",
          ],
          content: `
          # Never Concatenate Untrusted Input Into Queries
          - Vulnerable: \`"SELECT * FROM users WHERE email = '" + email + "'"\`
          - Safe: \`db.query("SELECT * FROM users WHERE email = $1", [email])\`

          Parameterized queries guarantee the database treats user input purely as data, never as SQL commands.

          # Why This Matters (Professional Insight)
          One parameterized query habit permanently eliminates an entire class of catastrophic breaches.
          `,
          practical:
            "Rewrite a vulnerable string-interpolated search query into a safe parameterized query with allowlisted sort columns.",
        },
        {
          title: "Preventing XSS & CSRF Attacks",
          description:
            "Defend browsers from malicious script execution and forged cross-site state changes.",
          keyPoints: [
            "Relying on React/framework auto-escaping instead of raw HTML injection",
            "Sanitizing any rich-text HTML strictly with vetted libraries and validating URL protocols",
            "Setting HttpOnly, Secure, and SameSite cookie attributes",
            "Using strict Content Security Policy (CSP) headers",
          ],
          content: `
          # Protecting Users Inside the Browser
          Never render untrusted links without checking that the protocol is \`https:\` or \`http:\` (blocking \`javascript:\` payloads), and never inject raw user strings into \`dangerouslySetInnerHTML\`.

          # Why This Matters (Professional Insight)
          XSS lets an attacker hijack active user sessions, steal data, and act as an administrator inside the victim's browser.
          `,
          practical:
            "Inspect a user profile bio and portfolio URL submission flow and list the exact validation rules preventing XSS.",
        },
        {
          title: "Broken Access Control & SSRF Defense",
          description:
            "Enforce object-level authorization on every request and restrict server-side outbound URL fetches.",
          keyPoints: [
            "Verifying ownership (resource.ownerId === req.user.uid) on every read/write",
            "Preventing mass assignment by explicitly picking allowed update fields",
            "Blocking internal metadata IPs (169.254.169.254, localhost) when servers fetch user URLs",
            "Testing access boundaries automatically for Member vs. Mentor roles",
          ],
          content: `
          # Broken Access Control Is #1 on OWASP Top 10
          Even authenticated users must be prevented from modifying another user's profile or escalating their own \`role\` field to \`"mentor"\` or \`"admin"\` via a crafted JSON body. Always allowlist updatable fields on the server.

          # Why This Matters (Professional Insight)
          Explicit field allowlists and server-side role verification stop privilege escalation cold.
          `,
          practical:
            "Spot the mass-assignment vulnerability in `updateDoc(userRef, req.body)` and rewrite it using an explicit field allowlist.",
        },
      ],
      challengePrompt:
        "A profile update endpoint spreads `req.body` directly into the database update call, allowing a regular user to pass `{ role: 'admin', kycVerified: true }`. How do you fix it?",
      challengeGuidance: [
        "Destructure and validate only explicitly allowed profile fields (e.g., firstName, lastName, city, country).",
        "Reject or strip privileged fields like role, userType, and kycVerified at the server and database rules layer.",
        "Add an automated security test asserting that attempting to overwrite role via profile update has no effect.",
      ],
    },
    {
      id: "cybersecurity-module-3",
      title: "Authentication, Sessions & Cryptography",
      summary:
        "Handle passwords, multi-factor authentication, encryption in transit/at rest, and session lifecycles properly.",
      topics: [
        {
          title: "Password Hashing & Multi-Factor Auth",
          description:
            "Store credentials safely with salted slow hashes and protect accounts with MFA and rate limits.",
          keyPoints: [
            "Why fast hashes (MD5/SHA-256) are unsafe for passwords; use Argon2id / bcrypt / scrypt",
            "Per-user random salts defeating rainbow table attacks",
            "TOTP authenticator apps and passkeys over SMS where possible",
            "Rate limiting & lockout throttling against credential stuffing",
          ],
          content: `
          # Passwords Must Never Be Reversible
          Modern password hashers like **Argon2id** are deliberately memory-hard and slow, making brute-force cracking prohibitively expensive even if a database backup leaks.

          # Why This Matters (Professional Insight)
          Combining strong hashing, MFA, and login rate limiting stops over 99% of automated account takeovers.
          `,
          practical:
            "Explain why returning 'Invalid email or password' is safer than revealing 'Account does not exist' during login.",
        },
        {
          title: "Encryption in Transit & at Rest",
          description:
            "Understand TLS encryption, AES-GCM storage protection, and proper cryptographic key management.",
          keyPoints: [
            "TLS 1.3 encrypting all data moving across public networks",
            "Database & object storage encryption at rest with managed KMS keys",
            "Never inventing custom encryption algorithms—use vetted standard libraries",
            "Minimizing sensitive PII collection (you can't leak data you don't store)",
          ],
          content: `
          # Data Minimization Is Underrated Security
          Notice how Knowledge City's KYC flow stores only the **last 4 characters** of an ID number rather than the full raw ID number—drastically reducing blast radius if anything is ever exposed.

          # Why This Matters (Professional Insight)
          Smart privacy-by-design architecture lowers both security risk and compliance burden simultaneously.
          `,
          practical:
            "Audit a user profile schema and identify which sensitive fields should be minimized, masked, or excluded from public APIs.",
        },
        {
          title: "OAuth 2.0 & Session Hygiene",
          description:
            "Implement safe token storage, CSRF state verification, and clean logout revocation.",
          keyPoints: [
            "Short-lived access tokens paired with secure refresh rotation",
            "Validating OAuth state parameters to prevent login CSRF",
            "Strict redirect URI allowlisting (no open redirects)",
            "Invalidating sessions on password change or logout",
          ],
          content: `
          # Clean Session Boundaries
          Always verify redirect URIs strictly against an allowlist and bind OAuth \`state\` to the user's browser session before exchanging authorization codes.

          # Why This Matters (Professional Insight)
          Sound OAuth and session hygiene keeps third-party integrations safe from token hijacking.
          `,
          practical:
            "Diagram the 4-step OAuth 2.0 authorization code flow highlighting where the CSRF state check occurs.",
        },
      ],
      challengePrompt:
        "Attackers are running automated credential-stuffing bots against your login screen at 500 requests per second. What defenses do you deploy?",
      challengeGuidance: [
        "Enforce per-IP and per-account rate limiting with exponential backoff.",
        "Return generic auth errors to avoid account enumeration.",
        "Enable MFA / bot challenge verification for suspicious login velocity and alert affected users.",
      ],
    },
    {
      id: "cybersecurity-module-4",
      title: "Cloud Security, Privacy & Incident Readiness",
      summary:
        "Harden cloud storage and database rules, respect privacy compliance, and prepare an incident response playbook.",
      topics: [
        {
          title: "Database Rules & Cloud IAM Least Privilege",
          description:
            "Lock down Firestore rules, SQL roles, and storage buckets so every record has explicit ownership rules.",
          keyPoints: [
            "Default-deny security rules—never shipping open read/write wildcards",
            "Enforcing schema validation and immutable fields inside rules",
            "Separating service accounts with minimal scoped IAM permissions",
            "Keeping private KYC/payout buckets non-public with signed short-lived URLs",
          ],
          content: `
          # Default-Deny Everywhere
          Whether writing Firestore security rules or AWS/GCP IAM policies, start by denying all access and explicitly grant the narrowest permission required for each user role.

          # Why This Matters (Professional Insight)
          Misconfigured cloud buckets and permissive database rules cause more real-world leaks than exotic zero-day exploits.
          `,
          practical:
            "Write clear access rules defining who may read and write (a) public course catalogs, (b) user profiles, and (c) mentor payout records.",
        },
        {
          title: "Security Logging & Anomaly Detection",
          description:
            "Maintain tamper-evident audit logs for high-risk actions without logging passwords or secrets.",
          keyPoints: [
            "Logging logins, role upgrades, payout requests, and permission changes",
            "Redacting authorization headers, tokens, and passwords from all logs",
            "Alerting on impossible travel, repeated 403 spikes, or bulk exports",
            "Retaining audit logs for forensic investigations",
          ],
          content: `
          # Audit Trails Protect Both Users and Platforms
          If an account upgrade or payout is ever disputed, structured audit logs showing timestamp, actor UID, and action give immediate clarity.

          # Why This Matters (Professional Insight)
          Good audit logging turns blind panic during a suspected intrusion into rapid verification.
          `,
          practical:
            "List 5 high-risk events in Knowledge City that should write to a dedicated security audit log.",
        },
        {
          title: "Security Incident Response Lifecycle",
          description:
            "Follow Preparation → Detection → Containment → Eradication → Recovery → Lessons Learned.",
          keyPoints: [
            "Containment first: revoke tokens, isolate compromised services, preserve logs",
            "Eradication: patch root cause and verify no persistence backdoors remain",
            "Transparent, timely user and legal notification when personal data is affected",
            "Updating automated tests and playbooks after every incident",
          ],
          content: `
          # Calm Execution Under Pressure
          Having a documented incident playbook *before* an attack happens saves critical hours when every minute counts.

          # Why This Matters (Professional Insight)
          Security leadership builds enduring trust with learners, enterprise partners, and regulators alike.
          `,
          practical:
            "Draft a 6-step Incident Response Playbook for handling a suspected unauthorized Mentor payout request.",
        },
      ],
      challengePrompt:
        "You notice an unusual spike of 403 Forbidden errors followed by a large export query from a single compromised admin token. What are your exact response steps?",
      challengeGuidance: [
        "Contain immediately: revoke the compromised token/session and lock the affected account.",
        "Preserve audit logs to determine exact scope of accessed records.",
        "Patch the entry vector, rotate related secrets, notify stakeholders as required, and add anomaly alerts.",
      ],
    },
  ],
  outcomes: [
    "Apply Defense in Depth, Least Privilege, and STRIDE threat modeling",
    "Prevent OWASP Top 10 vulnerabilities including SQLi, XSS, and Broken Access Control",
    "Design secure authentication, password hashing, encryption, and OAuth flows",
    "Harden cloud IAM roles, database security rules, and private storage buckets",
    "Maintain privacy-safe audit logs and execute structured incident response playbooks",
  ],
};

export default cybersecurityCourse;
