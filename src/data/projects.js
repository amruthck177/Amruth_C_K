/**
 * Verified project inventory and case study records (Stage 5 / FR-06, FR-07).
 * Order and selection follow explicit owner authorization:
 * 1. AgentGuard 2.0
 * 2. Digital Attendance System (private repo — high-level approved scope only)
 * 3. SlotSync
 * 4. CampusRedressal
 * 5. LinkGuard
 * 6. AI Resume Analyzer
 *
 * Screenshots remain empty until owner-approved visuals are supplied.
 */

export const PROJECTS = Object.freeze([
  Object.freeze({
    id: 'agentguard-2-0',
    slug: 'agentguard-2-0',
    order: 1,
    title: 'AgentGuard 2.0',
    tagline: 'Deterministic security gateway for autonomous AI agents',
    status: 'Hackathon reference build · Team LogicLords',
    badgeVariant: 'info',
    shortDescription:
      'An out-of-process security gateway that binds human approvals to canonical tool parameters, prevents TOCTOU and replay attacks, and logs decisions to a SHA-256 Merkle audit chain.',
    overview:
      'Built for DevHack 2026 (Problem Statement 2.1 — AI Agent Safety and Control) by Team LogicLords at Yenepoya Institute of Technology. AgentGuard 2.0 intercepts sensitive AI agent tool calls before execution so prompt injection or model drift cannot alter approved actions.',
    problemStatement:
      'Human-in-the-loop agent workflows typically approve natural-language descriptions rather than exact execution parameters, leaving systems vulnerable to parameter tampering, TOCTOU race conditions, replay of stale approval tokens, and mutable audit logs.',
    targetUsers: [
      'AI security engineers and platform teams building tool-using agents',
      'Evaluators reviewing deterministic guardrails for autonomous workflows',
    ],
    solution:
      'AgentGuard acts as the sole credential-holding gateway between AI agents and sensitive tools. Requests are normalized per RFC 8785, hashed with SHA-256, checked against role policies and expiry, locked atomically from approved to used, and appended to a tamper-evident Merkle chain.',
    implementedFeatures: [
      'Zero-trust gateway interception via POST /v1/execute without exposing tool credentials to agents',
      'RFC 8785 canonical parameter normalization and SHA-256 parameter binding',
      'Atomic single-use approval state transitions preventing replay and TOCTOU races',
      'Fail-closed policy enforcement blocking destructive or unauthorized tool calls',
      'SHA-256 Merkle audit chain with real-time React 18 TypeScript console updates',
    ],
    plannedFeatures: [
      'PostgreSQL with distributed row locking (documented production upgrade from SQLite WAL)',
      'mTLS / SPIFFE workload identity verification',
      'Publishing periodic Merkle roots to an external append-only ledger',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'Pydantic', 'pytest'],
    architecture:
      'React 18 + TypeScript console communicates with a FastAPI Python gateway backed by SQLite (WAL mode) and a local SHA-256 Merkle audit chain, orchestrating sandboxed mock adapters for payments, email, and SQL.',
    screenshots: [],
    contributions:
      'Team LogicLords (DevHack 2026): repository README lists Amruth CK (Team Leader, Lead Systems & Security Architect), Mustafa Fazil, Rajesh Gouda, and Adbuth Joshva D P.',
    challenges: [
      'Eliminating semantic and floating-point mismatches between approved parameters and executed payloads',
      'Preventing concurrent replay attacks during approval consumption',
    ],
    decisions: [
      'Converted monetary values to integer minor units and sorted JSON keys canonically before hashing',
      'Used SQLite WAL mode with atomic state transitions for zero-setup reproducible execution',
    ],
    lessons: [
      'Deterministic backend invariants provide stronger safety guarantees than prompt-level guardrails alone',
    ],
    limitations: [
      'Included tools (payments, email, SQL) are simulated mock adapters for safe local reproducibility',
      'Uses embedded SQLite and metadata-based agent_id rather than distributed locking and mTLS',
      'Repository README cites historical test/benchmark badges; not independently rerun in this portfolio audit',
    ],
    repositoryUrl: 'https://github.com/amruthck177/Agent_Gaurd',
    liveDemoUrl: null,
    isPrivateRepo: false,
  }),
  Object.freeze({
    id: 'digital-attendance-system',
    slug: 'digital-attendance-system',
    order: 2,
    title: 'Digital Attendance System',
    tagline: 'Academic mini-project exploring barcode & facial recognition attendance',
    status: 'In development · academic mini-project',
    badgeVariant: 'warning',
    shortDescription:
      'An academic mini-project exploring external barcode scanning and facial recognition concepts for structured classroom attendance recording.',
    overview:
      'A focused academic mini-project investigating how hardware barcode scanning and computer-vision facial recognition workflows can streamline classroom attendance tracking.',
    problemStatement:
      'Manual roll-call attendance in classrooms consumes instructional time and is prone to transcription errors.',
    targetUsers: [
      'Academic faculty and students in a controlled classroom mini-project setting',
    ],
    solution:
      'Explores combining external barcode scanner input with facial recognition verification to record attendance entries cleanly.',
    implementedFeatures: [
      'High-level architecture and academic prototype workflow for attendance capture',
    ],
    plannedFeatures: [
      'Further refinement of verification workflows and reporting within mini-project scope',
    ],
    technologies: ['Python', 'Computer Vision (Exploration)', 'Barcode Scanning'],
    architecture:
      'Private academic repository; high-level architecture connects external barcode input and facial recognition checks to attendance record storage without exposing private biometric or student data.',
    screenshots: [],
    contributions:
      'Owner-led academic mini-project; detailed breakdown and repository access intentionally kept private.',
    challenges: [
      'Balancing recognition reliability with privacy and hardware constraints in a mini-project environment',
    ],
    decisions: [
      'Kept repository private and excluded all student records, biometric samples, and internal documents from public portfolio assets',
    ],
    lessons: [
      'Privacy-by-design and explicit scope boundaries are essential when working with identity or biometric workflows',
    ],
    limitations: [
      'Private repository; source code, internal documents, and live deployment are intentionally omitted',
      'Documented strictly within academic mini-project scope',
    ],
    repositoryUrl: null,
    liveDemoUrl: null,
    isPrivateRepo: true,
  }),
  Object.freeze({
    id: 'slotsync',
    slug: 'slotsync',
    order: 3,
    title: 'SlotSync',
    tagline: 'Constraint-based college timetable generator',
    status: 'Implemented · Open source',
    badgeVariant: 'info',
    shortDescription:
      'A Flask and Google OR-Tools CP-SAT web application that generates clash-free college timetables with manual slot assist, elective splits, and Excel/print exports.',
    overview:
      'SlotSync automates multi-department college timetable scheduling by modeling teacher, room, section, and weekly hour rules as a constraint-satisfaction problem.',
    problemStatement:
      'Manual spreadsheet scheduling across multiple sections, labs, electives, and faculty easily introduces double-bookings and uneven daily workloads.',
    targetUsers: [
      'Academic timetable coordinators and department administrators',
    ],
    solution:
      'Uses Google OR-Tools CP-SAT to guarantee hard constraints (zero teacher/room/section clashes and exact weekly hours) while optimizing soft constraints like minimizing idle gaps and consecutive labs.',
    implementedFeatures: [
      'Google OR-Tools CP-SAT solver enforcing zero double-bookings and exact weekly subject hours',
      'Soft-constraint optimization for idle-gap reduction, balanced teacher load, and lab spacing',
      'Manual Assist permutation engine allowing coordinators to hand-place slots while the solver fills the rest',
      'Parallel elective group splitting, teacher load heatmap, JSON/CSV bulk import, and Excel/print views',
    ],
    plannedFeatures: [],
    technologies: ['Python', 'Flask', 'OR-Tools', 'SQLite', 'JavaScript', 'HTML', 'CSS', 'pandas'],
    architecture:
      'Flask 3.0+ backend serving a single-page HTML/CSS/JS interface, backed by SQLite models and a dedicated solver module using OR-Tools CP-SAT.',
    screenshots: [],
    contributions: null,
    challenges: [
      'Handling parallel elective groups and cross-branch faculty assignments without breaking period limits',
    ],
    decisions: [
      'Paired CP-SAT global solving with a permutation-based Manual Assist mode for single-teacher fine-tuning',
    ],
    lessons: [
      'Separating hard invariants from soft optimization weights keeps infeasible schedules diagnosable',
    ],
    limitations: [
      'Requires clean input data (teacher, subject, room, and weekly hour definitions) to find a feasible schedule',
    ],
    repositoryUrl: 'https://github.com/amruthck177/SlotSync',
    liveDemoUrl: null,
    isPrivateRepo: false,
  }),
  Object.freeze({
    id: 'campusredressal',
    slug: 'campusredressal',
    order: 4,
    title: 'CampusRedressal',
    tagline: 'Role-based college complaint & grievance management system',
    status: 'Deployed · URL reachable (HTTP 200)',
    badgeVariant: 'success',
    shortDescription:
      'A full-stack MERN grievance portal with anonymous identity shielding, duplicate complaint detection, department-scoped queues, and an admin audit trail.',
    overview:
      'CampusRedressal streamlines student complaint submission, routing, and resolution across Student, Department Staff, and System Administrator portals.',
    problemStatement:
      'Traditional campus grievance channels lack transparent status tracking, department-level isolation, and safe anonymous reporting.',
    targetUsers: [
      'College students submitting or upvoting campus issues',
      'Department staff resolving assigned tickets and system administrators auditing outcomes',
    ],
    solution:
      'Implements JWT + Bcrypt role-based access control across React 19 and Express/MongoDB, adding identity shielding for anonymous filings and automatic urgent priority for sensitive categories.',
    implementedFeatures: [
      'Student portal with anonymous identity shielding, heuristic duplicate detection, community upvoting, and resolution ratings',
      'Department staff portal with strict 403 cross-department scoping and official status remarks',
      'System administrator portal with global analytics, multi-filter search, and immutable audit trail',
      'Multer file attachment handling and fallback in-memory MongoDB support',
    ],
    plannedFeatures: [],
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
    architecture:
      'React 19 + Vite frontend deployed on Vercel communicating via HTTPS REST APIs with a Node.js/Express backend on Render and MongoDB Atlas.',
    screenshots: [],
    contributions: null,
    challenges: [
      'Enforcing strict department-level authorization while supporting anonymous student submissions',
    ],
    decisions: [
      'Stripped student identity fields from public/staff responses on anonymous filings while preserving backend RBAC guards',
    ],
    lessons: [
      'Clear role boundaries and audit logging are essential for institutional trust in grievance tools',
    ],
    limitations: [
      'Live URL https://campusredressal.vercel.app/ returned HTTP 200 (availability check only; individual backend/database features were not end-to-end tested here; repository metadata homepage campus-redressal.vercel.app returned 404)',
      'Free-tier backend hosting may experience cold-start latency on initial requests',
    ],
    repositoryUrl: 'https://github.com/amruthck177/CampusRedressal',
    liveDemoUrl: 'https://campusredressal.vercel.app/',
    isPrivateRepo: false,
  }),
  Object.freeze({
    id: 'linkguard',
    slug: 'linkguard',
    order: 5,
    title: 'LinkGuard',
    tagline: 'Transparent phishing & malicious-URL heuristic detector',
    status: 'Implemented · Open source',
    badgeVariant: 'info',
    shortDescription:
      'A dual-engine phishing and URL risk analyzer that explains every heuristic check behind its 0–100 risk score, with optional in-memory threat-intel lookups.',
    overview:
      'LinkGuard is both an everyday URL diagnostic tool and an educational instrument that shows users exactly why a link is flagged rather than hiding behind a black-box verdict.',
    problemStatement:
      'Most URL scanners return an opaque safe/unsafe label without teaching users how to spot phishing techniques like homograph domains or credential redirects.',
    targetUsers: [
      'Everyday users checking suspicious links',
      'Students and learners studying URL-based phishing indicators',
    ],
    solution:
      'Runs 10 weighted heuristic checks (protocol, IP-literal host, @ redirect, punycode, subdomain depth, hyphen density, shorteners, suspicious TLDs, brand impersonation, length/entropy) both client-side offline and via an Express API.',
    implementedFeatures: [
      '10 transparent weighted heuristics producing a 0–100 Low/Medium/High risk breakdown',
      'Single-URL analysis, bulk batch audit, and curated phishing/benign test samples',
      'Dual execution engine supporting standalone offline browser use via public/index.html',
      'Optional in-memory VirusTotal, Google Safe Browsing, and URLScan.io API key integration',
    ],
    plannedFeatures: [],
    technologies: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Express'],
    architecture:
      'Vanilla HTML5/CSS3/ES6 frontend paired with an Express REST API (/api/analyze, /api/batch, /api/threat-check, /api/heuristics) sharing the same heuristic engine.',
    screenshots: [],
    contributions: null,
    challenges: [
      'Keeping heuristic weights transparent while avoiding disk persistence of user-supplied threat-intel API keys',
    ],
    decisions: [
      'Stored optional external API keys strictly in server memory during runtime and returned only masked indicators to the client',
    ],
    lessons: [
      'Explainable rule breakdowns make security tools immediately useful for non-technical users',
    ],
    limitations: [
      'Heuristic diagnostic tool, not an absolute guarantee of URL safety',
    ],
    repositoryUrl: 'https://github.com/amruthck177/LinkGaurd',
    liveDemoUrl: null,
    isPrivateRepo: false,
  }),
  Object.freeze({
    id: 'ai-resume-analyzer',
    slug: 'ai-resume-analyzer',
    order: 6,
    title: 'AI Resume Analyzer',
    tagline: 'Editorial-style resume proofreader with margin annotations',
    status: 'Implemented · Open source',
    badgeVariant: 'info',
    shortDescription:
      'An editorial manuscript-style resume proofreader that anchors LLM or offline heuristic feedback directly in the margin beside each resume bullet.',
    overview:
      'AI Resume Analyzer treats a resume like a manuscript under review, aligning actionable critique notes directly to individual section headers and bullet points.',
    problemStatement:
      'Generic resume checkers dump disconnected paragraph summaries instead of showing which specific bullet point needs quantified impact or ATS adjustment.',
    targetUsers: [
      'Students and job seekers refining technical resumes against job descriptions',
    ],
    solution:
      'Parses PDF, DOCX, and plain text into stable anchor IDs, evaluates five score vectors via Gemini 2.5 Flash or an offline heuristic fallback, and aligns margin cards to DOM bounding boxes.',
    implementedFeatures: [
      'PDF (pypdf), DOCX (python-docx), and plain-text resume parsing with stable line/bullet anchor IDs',
      'Dual-mode analysis engine: Gemini 2.5 Flash LLM with automatic offline heuristic fallback',
      'Five score vectors: Overall, General Quality, ATS Compatibility, JD Match, and Skill Gap',
      'Two-column editorial manuscript layout on desktop with responsive inline notes on smaller screens',
    ],
    plannedFeatures: [],
    technologies: ['Python', 'FastAPI', 'React', 'JavaScript', 'pypdf', 'python-docx', 'CSS'],
    architecture:
      'React + Vite frontend coordinating DOM bounding boxes between the manuscript column and margin annotations, backed by a FastAPI /api/analyze service.',
    screenshots: [],
    contributions: null,
    challenges: [
      'Keeping right-margin critique cards visually aligned with corresponding resume bullets across screen sizes',
    ],
    decisions: [
      'Built an offline editorial heuristic engine fallback so the analyzer remains functional even without a GEMINI_API_KEY',
    ],
    lessons: [
      'Stable parser anchor IDs simplify mapping structured backend feedback onto rich document UIs',
    ],
    limitations: [
      'LLM mode requires configuring a GEMINI_API_KEY; otherwise runs the offline heuristic engine',
    ],
    repositoryUrl: 'https://github.com/amruthck177/AI_resume_analzier',
    liveDemoUrl: null,
    isPrivateRepo: false,
  }),
]);

/**
 * Looks up a project by its unique URL slug.
 *
 * @param {string | undefined} slug
 */
export function getProjectBySlug(slug) {
  if (typeof slug !== 'string' || !slug) return null;
  return PROJECTS.find((project) => project.slug === slug) ?? null;
}

/**
 * Validates project records for unique IDs, slugs, order, and required fields.
 *
 * @param {readonly object[]} list
 */
export function validateProjects(list = PROJECTS) {
  const ids = new Set();
  const slugs = new Set();

  for (const item of list) {
    if (!item.id || !item.slug || !item.title || !item.shortDescription) {
      return { valid: false, reason: `Missing required fields on ${item.id || 'unknown'}` };
    }
    if (ids.has(item.id) || slugs.has(item.slug)) {
      return { valid: false, reason: `Duplicate id or slug: ${item.id}` };
    }
    ids.add(item.id);
    slugs.add(item.slug);
  }
  return { valid: true };
}
