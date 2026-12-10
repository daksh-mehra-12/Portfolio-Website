export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectArchitectureLayer {
  label: string;
  detail: string;
  tech: string;
}

export interface Project {
  id: string;
  slug?: string;
  legacySlugs?: string[];
  title: string;
  subtitle: string;
  tagline?: string;
  corePrinciple?: string;
  teamNote?: string;
  category: string;
  type: "primary" | "secondary";
  featured?: boolean;
  status?: "Deployed" | "Active Development" | "Open Source";
  hostingProvider?: "Render" | "Vercel + Render";
  coldStartNote?: string;
  description: string;
  detailedDescription?: string;
  problemStatement?: string;
  proposedSolution?: string;
  disclaimer?: string;
  features: string[];
  technicalHighlights?: string[];
  architectureSummary?: string;
  architectureLayers?: ProjectArchitectureLayer[];
  workflowSteps?: string[];
  testingMilestones?: string[];
  plannedFeatures?: string[];
  technicalChallenges?: string[];
  securityAndResponsibleAi?: string[];
  contributions?: string[];
  primaryTechnologies?: string[];
  technologies: string[];
  searchKeywords?: string[];
  githubUrl: string;
  sourceCodeLabel?: string;
  documentationUrl?: string;
  documentationLabel?: string;
  productionBranchUrl?: string;
  healthCheckUrl?: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  visualBadgeText?: string;
  screenshots?: ProjectScreenshot[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  githubUrl?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  details?: string;
}

export interface AchievementItem {
  title: string;
  organization: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface TechCategory {
  name: string;
  skills: string[];
}

export const PROFILE_INFO = {
  name: "Daksh Mehra",
  title: "AI & Data Science Student",
  headline: "AI & Data Science Student | Python Developer | Machine Learning Enthusiast",
  intro:
    "I build practical applications across artificial intelligence, machine learning, backend development, career technology, and desktop automation.",
  aboutPara:
    "I am an Artificial Intelligence & Data Science student at JECRC, Jaipur (CGPA: 8.54/10). Driven by a passion for software engineering, Python, and machine learning, I engineer complete applications that bridge intelligent algorithms, robust backend APIs, and responsive user interfaces. I love solving complex computational problems and continuously pushing the boundaries of what practical software can achieve.",
  email: "dakshmehra817@gmail.com",
  phone: "+91-9268903379",
  location: "Jaipur, Rajasthan, India",
  college: "Jaipur Engineering College & Research Centre (JECRC), Jaipur",
  degree: "B.Tech in Artificial Intelligence & Data Science",
  graduation: "2027",
  cgpa: "8.54 / 10",
  socials: {
    github: "https://github.com/daksh-mehra-12",
    linkedin: "https://www.linkedin.com/in/daksh-mehra/",
    leetcode: "https://leetcode.com/u/CkddHtBNWB/",
  },
  resumeUrl: "/assets/aistudio/Daksh_Mehra_Resume_Clickable_4f2cc6ae.pdf",
  resumeFilename: "Daksh_Mehra_Resume.pdf",
};

export const RESUME_FILE = {
  url: "/assets/aistudio/Daksh_Mehra_Resume_Clickable_4f2cc6ae.pdf",
  filename: "Daksh_Mehra_Resume.pdf",
  label: "Download Resume",
  target: "_blank" as const,
  rel: "noopener noreferrer" as const,
};

export function getResumeNewTabProps() {
  return {
    href: RESUME_FILE.url,
    target: RESUME_FILE.target,
    rel: RESUME_FILE.rel,
    label: RESUME_FILE.label,
  };
}

export async function triggerResumeDownload(
  event?: { preventDefault?: () => void; stopPropagation?: () => void }
): Promise<boolean> {
  if (event?.preventDefault) {
    event.preventDefault();
  }
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  try {
    const response = await fetch(RESUME_FILE.url, { cache: "no-cache" });
    if (!response.ok) {
      throw new Error(`Failed to fetch resume PDF: ${response.status}`);
    }
    const rawBlob = await response.blob();
    const pdfBlob = new Blob([rawBlob], { type: "application/pdf" });
    const blobUrl = window.URL.createObjectURL(pdfBlob);

    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = RESUME_FILE.filename;
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => {
      window.URL.revokeObjectURL(blobUrl);
    }, 3000);
    return true;
  } catch {
    const fallbackLink = document.createElement("a");
    fallbackLink.href = RESUME_FILE.url;
    fallbackLink.download = RESUME_FILE.filename;
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noopener noreferrer";
    fallbackLink.style.display = "none";
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
    return false;
  }
}


export const PROJECTS: Project[] = [
  {
    id: "hirelogix",
    title: "HireLogix",
    subtitle: "AI-Powered Career Intelligence Platform",
    tagline:
      "Unified AI workspace for resume intelligence, ATS optimization, job matching, and application tracking.",
    category: "Artificial Intelligence | Full-Stack Development | Career Technology",
    type: "primary",
    featured: true,
    status: "Deployed",
    hostingProvider: "Render",
    coldStartNote:
      "Live demo hosted on Render. Initial loading may take longer when the server is inactive.",
    description:
      "An AI-powered career intelligence platform that helps job seekers analyze resumes, evaluate ATS compatibility, discover relevant job opportunities, identify skill gaps, optimize resumes, and manage job applications through a unified intelligent workspace.",
    detailedDescription:
      "HireLogix is a full-stack career intelligence platform combining generative AI, natural language processing, PDF/DOCX document parsing, TF-IDF keyword extraction, and intelligent job matching to simplify modern job searches. It supports explainable ATS compatibility scoring, personalized resume tailoring, skill-gap heatmaps, career analytics dashboards, recruiter outreach drafting, resume version management, and downloadable PDF reports backed by Firebase Authentication and user-scoped storage.",
    problemStatement:
      "Job seekers routinely submit resumes into Applicant Tracking Systems without visibility into keyword gaps, structural parsing failures, or role-specific alignment—while juggling spreadsheets, separate cover-letter tools, and fragmented outreach workflows.",
    proposedSolution:
      "HireLogix unifies document parsing (PDF via unpdf and DOCX via Mammoth), deterministic TF-IDF keyword analysis, and Gemini AI guidance into one authenticated workspace with explainable ATS diagnostics, versioned resume tailoring, and end-to-end application tracking.",
    features: [
      "AI-powered resume analysis & holographic scanner",
      "Explainable ATS compatibility scoring & skill-gap analysis",
      "PDF (unpdf) and DOCX (Mammoth) document parsing",
      "Intelligent job discovery, matching & application tracker",
      "Resume tailoring, version management & PDF report export",
      "Personalized cover letter & recruiter outreach studio",
      "Interactive career intelligence dashboards (D3 & Recharts)",
      "Firebase authentication & user-scoped session management",
    ],
    technicalHighlights: [
      "Natural language processing and TF-IDF keyword extraction for resume-to-JD compatibility",
      "Explainable ATS scoring breaking down keyword coverage, structure, and skill alignment",
      "Gemini AI (@google/genai) integration for tailored recommendations and outreach drafting",
      "Interactive skill bubble charts and industry heatmaps built with D3.js, Recharts, and Three.js",
      "Secure session-based REST API architecture with Express.js and Firebase Authentication",
      "User-scoped persistence via Cloud Firestore rules and structured JSON database engine",
      "Client-side PDF report generation via jsPDF and DOCX extraction via Mammoth",
      "Containerized Docker production deployment on Render with /api/health verification",
    ],
    architectureSummary:
      "React + TypeScript SPA communicates with an Express.js REST API layer that orchestrates PDF/DOCX parsing, TF-IDF NLP scoring, Gemini AI generation, and user-scoped data storage, deployed via Docker on Render.",
    architectureLayers: [
      {
        label: "Frontend & Visual Analytics",
        detail:
          "Interactive workspace, holographic resume scanner, D3 skill heatmaps, Recharts dashboards, and jsPDF export.",
        tech: "React • TypeScript • Vite • Tailwind CSS • D3.js • Recharts • Three.js",
      },
      {
        label: "API & Document Parsing Layer",
        detail:
          "Express.js REST endpoints handling PDF/DOCX ingestion, session cookies, and user-scoped workspace queries.",
        tech: "Node.js • Express.js • unpdf • Mammoth • REST APIs",
      },
      {
        label: "NLP & Generative AI Engine",
        detail:
          "TF-IDF keyword extraction, explainable ATS scoring heuristics, and Gemini AI career & outreach assistance.",
        tech: "Google Gemini AI (@google/genai) • TF-IDF NLP",
      },
      {
        label: "Auth, Storage & Cloud Deployment",
        detail:
          "Firebase Auth with Firestore security rules, user-scoped JSON store, and containerized Render web service.",
        tech: "Firebase Auth • Cloud Firestore • JSON Store • Docker • Render",
      },
    ],
    testingMilestones: [
      "90 automated tests passed during deployment verification",
      "Zero reported NPM audit vulnerabilities during the last verified audit",
      "Successful Docker-based production deployment on Render",
    ],
    technicalChallenges: [
      "Parsing diverse PDF layouts and DOCX formatting reliably into clean structured tokens for ATS analysis.",
      "Designing explainable ATS scoring so candidates understand why specific keywords or sections affect compatibility.",
      "Isolating user resumes, saved jobs, and version histories cleanly across sessions; note that the server-side JSON store on ephemeral hosting is non-persistent across container redeployments.",
    ],
    securityAndResponsibleAi: [
      "Enforces Firebase Authentication, user-scoped API queries, and Firestore security rules.",
      "Synthetic resume data is recommended for public live demos; all AI-generated edits and cover letters require human review before submission.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Vite",
      "Tailwind CSS",
      "Firebase",
      "Cloud Firestore",
      "Gemini AI",
      "NLP",
      "D3.js",
      "Recharts",
      "Three.js",
      "unpdf",
      "Mammoth (DOCX)",
      "jsPDF",
      "REST APIs",
      "Docker",
      "Render",
    ],
    githubUrl: "https://github.com/daksh-mehra-12/Hirelogix-",
    productionBranchUrl:
      "https://github.com/daksh-mehra-12/Hirelogix-/tree/production-deploy",
    liveUrl: "https://hirelogix-wd54.onrender.com",
    image: "/images/projects/hirelogix-hero.jpg",
    screenshots: [
      {
        src: "/images/projects/hirelogix-hero.jpg",
        alt: "HireLogix deployed landing page featuring holographic globe, ATS analysis, and career intelligence entry actions",
        caption: "Live Workspace Entry — Career Intelligence Platform",
      },
      {
        src: "/images/projects/hirelogix-auth.jpg",
        alt: "HireLogix candidate login dialog with Firebase email and session authentication",
        caption: "Candidate Authentication — Firebase & Session Management",
      },
    ],
  },
  {
    id: "aarogya-x",
    title: "AarogyaX",
    subtitle: "AI-Based Healthcare Intelligence System",
    tagline:
      "Multi-model machine learning platform for antimicrobial resistance prediction, stewardship, and clinical analytics.",
    category:
      "Artificial Intelligence | Machine Learning | Healthcare Technology | Full-Stack Development",
    type: "primary",
    featured: true,
    status: "Deployed",
    hostingProvider: "Render",
    coldStartNote:
      "Live demo hosted on Render. Initial loading may take longer when the server is inactive.",
    description:
      "An AI-powered healthcare intelligence platform combining machine learning-based antimicrobial resistance prediction, clinical decision support, patient management, adverse drug reaction reporting, and healthcare analytics within a unified application.",
    detailedDescription:
      "AarogyaX is an integrated healthcare intelligence platform built to support antimicrobial resistance (AMR) risk estimation, antimicrobial stewardship, pharmacovigilance, and structured clinical information management. It compares four supervised machine learning classifiers—Random Forest, Gradient Boosting, Decision Tree, and Logistic Regression—alongside patient & clinical case workflows, antibiogram visualization, medication interaction lookup, vital signs monitoring, adverse drug reaction (ADR) reporting, Gemini-powered healthcare assistance, and automated clinical PDF reporting.",
    problemStatement:
      "Antimicrobial resistance tracking, pharmacovigilance reporting, and patient clinical indicators are frequently fragmented across separate systems, making it hard for researchers and trainees to explore ML-based AMR risk patterns alongside stewardship workflows.",
    proposedSolution:
      "AarogyaX brings together a multi-model Scikit-learn AMR prediction backend (FastAPI + SQLAlchemy/SQLite), an Express/React clinical web interface, role-based access control, Firebase cloud synchronization, and interactive Recharts analytics inside one containerized full-stack platform.",
    disclaimer:
      "AarogyaX is an educational and research-oriented decision-support platform, not a clinically certified diagnostic system.",
    features: [
      "Multi-model ML antimicrobial resistance (AMR) risk prediction",
      "Patient management, clinical case tracking & vital signs monitoring",
      "Antimicrobial stewardship & antibiogram visualization",
      "Adverse drug reaction (ADR) reporting & medication interaction checker",
      "Healthcare analytics dashboard & Gemini-powered AI assistant",
      "Automated clinical PDF report generation (ReportLab & jsPDF)",
      "Role-based access control (RBAC), JWT & Firebase Auth",
      "Cloud Firestore synchronization & cross-user data isolation",
    ],
    technicalHighlights: [
      "Four supervised ML classifiers: Random Forest, Gradient Boosting, Decision Tree, and Logistic Regression",
      "Structured data preprocessing, feature engineering, model evaluation, and Joblib serialization",
      "Hybrid FastAPI (Python ML & SQLAlchemy) + Express.js + React 19 / TypeScript full-stack architecture",
      "SQLite in WAL mode with foreign-key enforcement via SQLAlchemy alongside Cloud Firestore sync",
      "JWT authentication (PyJWT + Werkzeug password hashing), RBAC, and strict cross-user data isolation",
      "Interactive clinical dashboards with Radix UI, TanStack React Query, Zod validation, and Recharts",
      "Containerized Docker deployment on Render with live /api/health endpoint monitoring",
    ],
    architectureSummary:
      "React 19 + TypeScript clinical UI backed by Express.js and a Python FastAPI ML service running four Scikit-learn classifiers, SQLAlchemy/SQLite (WAL) persistence, Firebase Auth/Firestore sync, and Gemini AI assistance.",
    architectureLayers: [
      {
        label: "Clinical Web Interface",
        detail:
          "Multi-tenant practitioner portal with AMR prediction forms, antibiograms, ADR logs, and PDF downloads.",
        tech: "React • TypeScript • Tailwind CSS • Radix UI • Recharts • TanStack Query",
      },
      {
        label: "Backend API & ML Inference",
        detail:
          "FastAPI + Express services running 4 Scikit-learn classifiers, feature preprocessing, and ReportLab PDF generation.",
        tech: "Python • FastAPI • Node.js • Express.js • Scikit-learn • Pandas • NumPy",
      },
      {
        label: "Relational & Cloud Data Layer",
        detail:
          "SQLAlchemy ORM on SQLite (WAL mode) paired with Cloud Firestore synchronization and cross-user isolation.",
        tech: "SQLAlchemy • SQLite • Firebase Auth • Cloud Firestore",
      },
      {
        label: "Security, AI & Cloud Deployment",
        detail:
          "JWT tokens, department-level RBAC, Gemini healthcare assistant, and Docker deployment on Render.",
        tech: "PyJWT • RBAC • Gemini AI • Docker • Render",
      },
    ],
    testingMilestones: [
      "66 automated tests passed during deployment verification (39 frontend tests, 27 backend tests)",
      "All four ML models (Random Forest, Gradient Boosting, Decision Tree, Logistic Regression) passed prediction tests",
      "Zero reported NPM audit vulnerabilities during the last verified audit",
      "Successfully deployed via Docker on Render with verified /api/health endpoint",
    ],
    technicalChallenges: [
      "Coordinating Python FastAPI ML inference with a React/Express web tier inside a single Docker production image.",
      "Maintaining strict cross-user workspace isolation across both SQLite relational tables and Cloud Firestore rules.",
      "Ensuring reliable concurrent SQLite access using WAL journal mode and busy-timeout pragmas.",
    ],
    securityAndResponsibleAi: [
      "Explicitly scoped as an educational and research decision-support prototype—never a clinically certified diagnostic tool.",
      "Enforces JWT + Firebase Authentication, department-role onboarding, and multi-tenant data isolation.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "SQLAlchemy",
      "SQLite",
      "Firebase",
      "Cloud Firestore",
      "Gemini AI",
      "Tailwind CSS",
      "Recharts",
      "ReportLab",
      "REST APIs",
      "Docker",
      "Render",
    ],
    githubUrl: "https://github.com/daksh-mehra-12/AarogyaX",
    productionBranchUrl:
      "https://github.com/daksh-mehra-12/AarogyaX/tree/production-deploy",
    healthCheckUrl: "https://aarogyax.onrender.com/api/health",
    liveUrl: "https://aarogyax.onrender.com",
    image: "/images/projects/aarogyax-login.jpg",
    screenshots: [
      {
        src: "/images/projects/aarogyax-login.jpg",
        alt: "AarogyaX live clinical portal login screen with bioinformatics DNA helix and AI-based AMR prediction branding",
        caption: "Clinical Portal Login — JWT & Firebase Authentication",
      },
      {
        src: "/images/projects/aarogyax-register.jpg",
        alt: "AarogyaX multi-tenant practitioner onboarding portal with clinical department role selector",
        caption: "Practitioner Onboarding — Role-Based Access Control (RBAC)",
      },
    ],
  },
  {
    id: "lablens-ai",
    title: "LabLens AI",
    subtitle: "AI-Powered Medical Report Decoder",
    tagline:
      "Turning complex medical reports into understandable, evidence-based health insights.",
    corePrinciple: "AI explains. Deterministic rules classify. Doctors diagnose.",
    teamNote:
      "Built collaboratively with Team TriLogix for the AAYU 2026 Hackathon (Problem Statement T02 — Report, Decoded) and deployed as a full-stack web platform.",
    category: "Artificial Intelligence | Healthcare Tech | Full-Stack Web Development",
    type: "primary",
    featured: true,
    status: "Deployed",
    hostingProvider: "Vercel + Render",
    coldStartNote:
      "Backend API hosted on Render (frontend on Vercel). Initial API requests may take longer after backend inactivity.",
    description:
      "An evidence-based medical laboratory report decoder that extracts biomarkers from uploaded reports, classifies values strictly against printed reference ranges using deterministic rules, and provides clear AI-generated educational explanations and appointment-ready doctor questions.",
    detailedDescription:
      "LabLens AI bridges the comprehension gap between dense clinical laboratory reports and patients. Designed around the non-negotiable architecture principle 'AI explains. Deterministic rules classify. Doctors diagnose.', the platform ingests lab reports, preserves raw extracted values with human-in-the-loop verification, computes In-Range / Below-Range / Above-Range statuses via deterministic rule engines against verified reference intervals, and uses Google Gemini AI solely to generate plain-language educational context and structured questions for upcoming doctor visits.",
    problemStatement:
      "Patients routinely receive dense laboratory PDFs filled with medical abbreviations, units, and reference intervals without clear explanations—leading to anxiety, misinterpretation, or reliance on ungrounded general web searches.",
    proposedSolution:
      "LabLens AI separates clinical safety from language generation: deterministic backend logic performs all biomarker range classifications, immutable records preserve original lab values and user edits, and Gemini AI delivers traceable, non-diagnostic explanations alongside longitudinal biomarker trends and exportable summaries.",
    disclaimer:
      "LabLens AI is an educational health literacy platform, not a diagnostic or clinically certified medical system. Deterministic rules classify printed ranges, AI provides educational context only, and all medical decisions require a licensed doctor.",
    features: [
      "Medical lab report PDF ingestion & structured biomarker extraction",
      "Deterministic rule-based reference interval classification (In / Below / Above Range)",
      "Gemini AI plain-language educational biomarker explanations",
      "Appointment-ready doctor question generator & health summary PDFs",
      "Longitudinal biomarker trend charts & private clinical vault",
      "Human-in-the-loop extraction verification & immutable audit trail",
      "Firebase Auth, Cloud Firestore sync & SQLAlchemy/SQLite backend",
    ],
    technicalHighlights: [
      "Strict separation of concerns: deterministic Python rules classify ranges while Gemini AI explains context",
      "FastAPI backend with Pydantic v2 schema validation, pypdf parsing, and ReportLab PDF generation",
      "SQLAlchemy ORM on SQLite (WAL mode + full synchronous integrity) with PostgreSQL-compatible schema",
      "React 19 + TypeScript frontend featuring Recharts biomarker timelines, Three.js visuals, and Vercel hosting",
      "Dual security layers: Firebase Authentication + Firestore security rules and JWT/bcrypt backend protection",
      "Split cloud deployment: high-speed Vercel frontend integrated with Render-hosted FastAPI backend",
    ],
    architectureSummary:
      "Decoupled full-stack pipeline: React 19 / TypeScript client on Vercel communicates with a Render-hosted FastAPI backend combining pypdf extraction, deterministic biomarker classification, Gemini AI educational explanations, Firebase Auth/Firestore, and SQLAlchemy/SQLite persistence.",
    architectureLayers: [
      {
        label: "React 19 Frontend (Vercel)",
        detail:
          "Clinical vault lock screen, report upload & verification UI, Recharts longitudinal trends, and 3D visual elements.",
        tech: "React 19 • TypeScript • Vite • Tailwind CSS • Recharts • Three.js",
      },
      {
        label: "FastAPI Backend & Extraction (Render)",
        detail:
          "REST endpoints, Pydantic v2 validation, pypdf document parsing, and ReportLab appointment-ready PDF export.",
        tech: "Python • FastAPI • Uvicorn • Pydantic • pypdf • ReportLab",
      },
      {
        label: "Deterministic Classification + Gemini AI",
        detail:
          "Pure rule-based biomarker interval classification paired with constrained Gemini AI educational explanations.",
        tech: "Deterministic Rules Engine • Google Gemini AI (google-genai)",
      },
      {
        label: "Auth & Dual Persistence Layer",
        detail:
          "Firebase Authentication & Cloud Firestore user vaults alongside SQLAlchemy + SQLite (WAL) structured storage.",
        tech: "Firebase Auth • Cloud Firestore • SQLAlchemy • SQLite • JWT",
      },
    ],
    workflowSteps: [
      "Upload laboratory report PDF into the private authenticated clinical vault",
      "Extract biomarker names, numeric measurements, units, and printed reference ranges",
      "Review and verify extracted values with human-in-the-loop correction support",
      "Classify every biomarker deterministically (In Range, Below Range, Above Range)",
      "Generate plain-language educational explanations and doctor consultation questions via Gemini AI",
      "Track longitudinal biomarker trends across visits and export structured PDF summaries",
    ],
    testingMilestones: [
      "85 total automated tests passed (39 backend pytest tests, 46 frontend tests)",
      "Zero reported frontend npm audit vulnerabilities at the time of testing",
      "Successful cloud deployment across Vercel (frontend) and Render (FastAPI backend)",
    ],
    technicalChallenges: [
      "Preventing LLM hallucination on clinical thresholds by isolating all numerical range classifications into deterministic backend rules.",
      "Handling heterogeneous laboratory report layouts, units, and reference range formats cleanly during PDF extraction.",
      "Coordinating cross-origin Vercel frontend requests with Render-hosted FastAPI services, Firebase Auth, and Firestore rules.",
    ],
    securityAndResponsibleAi: [
      "Enforces the non-negotiable guardrail: 'AI explains. Deterministic rules classify. Doctors diagnose.'",
      "Never diagnoses conditions, predicts disease probabilities, or recommends medication changes.",
      "Protects user archives with Firebase Authentication, tested Firestore security rules, and password/JWT backend hardening.",
      "Automated test counts validate tested code paths and do not imply clinical certification or exhaustive live-environment verification.",
    ],
    contributions: [
      "Full-stack architecture, FastAPI backend services, deterministic classification workflows, and React/TypeScript UI engineering within Team TriLogix.",
      "Firebase Authentication & Firestore security rules integration, automated backend/frontend test suites, and Vercel + Render deployment.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Firebase",
      "Cloud Firestore",
      "Gemini AI",
      "Recharts",
      "Three.js",
      "pypdf",
      "ReportLab",
      "JWT",
      "Docker",
      "Vercel",
      "Render",
    ],
    githubUrl: "https://github.com/daksh-mehra-12/LabLens-AI",
    healthCheckUrl: "https://lablens-ai-backend-340o.onrender.com/health",
    liveUrl: "https://lab-lens-ai.vercel.app/",
    image: "/images/projects/lablens-vault.jpg",
    screenshots: [
      {
        src: "/images/projects/lablens-vault.jpg",
        alt: "LabLens AI live clinical vault lock screen displaying verified reference intervals and sign-in controls",
        caption: "Clinical Vault Lock Screen — Privacy-First Authentication",
      },
      {
        src: "/images/projects/lablens-register.jpg",
        alt: "LabLens AI account setup screen for creating a private clinical archive and health tracking workspace",
        caption: "Private Clinical Archive — Account Onboarding",
      },
    ],
  },
  {
    id: "bhumi-ai",
    slug: "bhumi-ai",
    legacySlugs: ["nova-ai", "nova", "nova-ai-assistant"],
    title: "BHUMI AI",
    subtitle: "Intelligent Personal AI Companion & Desktop Assistant",
    tagline: "Beyond Conversations, Towards Intelligent Companionship.",
    category: "Artificial Intelligence | Agentic AI | Desktop Automation",
    type: "primary",
    featured: true,
    status: "Active Development",
    description:
      "BHUMI AI is a voice-first personal AI companion featuring an interactive anime avatar, hybrid cloud and local intelligence, persistent memory, smart reminders, WhatsApp Web integration, screen OCR and intelligent Windows desktop automation.",
    detailedDescription:
      "BHUMI AI is an intelligent personal AI companion designed to go beyond traditional chatbot interactions by combining natural voice conversations, expressive avatar interactions, contextual memory and real-world desktop assistance. The system integrates Google Gemini and optional local Ollama models with a modular FastAPI backend, real-time WebSocket communication, speech recognition, speech synthesis and SQLite-based persistent storage. BHUMI AI supports continuous voice interaction, intelligent reminders, task prioritization, proactive assistance, WhatsApp Web integration, explicit screen OCR and Windows desktop automation while providing configurable privacy, sleep and do-not-disturb controls.",
    problemStatement:
      "Conventional chat assistants remain isolated inside browser tabs—lacking continuous voice interaction, expressive companionship, persistent personal context, and safe integration with everyday Windows desktop workflows.",
    proposedSolution:
      "BHUMI AI pairs a modular FastAPI backend and real-time WebSocket voice pipeline with hybrid Google Gemini cloud AI and optional local Ollama inference, persistent SQLite memory, an expressive 15-emotion anime companion, and controlled Windows desktop automation.",
    features: [
      "Interactive anime companion with 15 emotional expressions",
      "Real-time audio-driven lip synchronization",
      "Wake-word activation and continuous voice interaction",
      "Voice interruption and echo suppression",
      "Hybrid Gemini and Ollama AI inference",
      "Optional offline speech recognition",
      "Persistent long-term memory",
      "Natural-language smart reminders",
      "Recurring reminders and follow-up management",
      "Intelligent task prioritization",
      "Context-aware proactive assistance",
      "WhatsApp Web integration",
      "Windows desktop and system automation",
      "Screen capture and OCR",
      "Floating desktop companion",
      "Real-time voice and performance diagnostics",
      "Sleep mode, quiet hours and DND controls",
      "Optional API authentication and encrypted secret storage",
    ],
    technicalHighlights: [
      "Modular backend architecture",
      "Asynchronous and multithreaded processing",
      "Hybrid cloud and local AI inference",
      "Real-time WebSocket communication",
      "Streaming AI responses",
      "Natural-language processing",
      "Voice activity detection",
      "Persistent database management",
      "Contextual memory management",
      "Desktop automation",
      "Human-in-the-loop interaction",
      "Automated regression testing",
    ],
    architectureSummary:
      "Voice-first modular architecture built on FastAPI, WebSockets, WAL SQLite, and non-blocking async/thread-pool workers coordinating hybrid Gemini/Ollama AI inference, Windows desktop automation, and expressive anime companion synthesis.",
    architectureLayers: [
      {
        label: "User Voice/Text Input",
        detail:
          "Continuous microphone capture (16 kHz SoundDevice), wake-word activation, barge-in interruption, and multi-mode UI (Immersive Companion, Floating Companion, Control Center).",
        tech: "HTML5 • CSS3 • JavaScript • SoundDevice • WebRTC VAD • Silero ONNX",
      },
      {
        label: "Speech Recognition",
        detail:
          "Real-time voice activity detection, noise gating, echo suppression, and hybrid online/offline speech-to-text decoding.",
        tech: "Whisper • Vosk • NumPy • SciPy",
      },
      {
        label: "FastAPI Backend",
        detail:
          "Non-blocking async REST, SSE streaming, and WebSocket server with bounded worker pools and optional API-token authentication.",
        tech: "Python • FastAPI • AsyncIO • WebSockets",
      },
      {
        label: "Intelligent Command Router",
        detail:
          "Natural-language intent routing with human-in-the-loop confirmation flows, session lifecycle guards, and sleep/DND/quiet-hours policies.",
        tech: "Python • NLP Routing • Lifecycle & Privacy Controls",
      },
      {
        label: "Gemini / Ollama / Desktop Tools",
        detail:
          "Hybrid cloud (Google Gemini) and local (Ollama) streaming inference alongside Windows desktop automation, WhatsApp Web CDP integration, and explicit screen OCR.",
        tech: "Google Gemini • Ollama • PyAutoGUI • PyWin32 • Windows WinRT OCR • Chrome DevTools Protocol",
      },
      {
        label: "SQLite Memory and Productivity Engine",
        detail:
          "WAL-mode SQLite persistent storage for long-term contextual memory, natural-language recurring reminders, priority tasks, follow-ups, and proactive check-ins.",
        tech: "SQLite • APScheduler • Encrypted Secret Storage • pytest",
      },
      {
        label: "Voice Response and Avatar Animation",
        detail:
          "Streaming text-to-speech synthesis driving real-time audio-synchronized lip movement and 15 emotional expressions across immersive and floating desktop companion views.",
        tech: "Edge TTS • pyttsx3 • WebSockets • Interactive Anime Avatar",
      },
    ],
    plannedFeatures: [
      "Windows standalone executable (.exe) packaging (Planned)",
      "Guided Windows installer distribution (Planned)",
      "Advanced 3D avatar animations and expressive gestures (Planned)",
      "Public interactive web demo (Planned)",
    ],
    securityAndResponsibleAi: [
      "Designed primarily for local Windows desktop execution with environment-based credential management and optional API-token authentication.",
      "Includes encrypted secret storage, explicit on-demand screen OCR, configurable memory controls, sleep mode, quiet hours, and Do-Not-Disturb guards.",
      "WhatsApp Web integration requires an authorized browser session and is not an official WhatsApp API.",
    ],
    primaryTechnologies: [
      "Python",
      "FastAPI",
      "JavaScript",
      "HTML5",
      "CSS3",
      "SQLite",
      "Google Gemini",
      "Ollama",
      "WebSockets",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "JavaScript",
      "HTML5",
      "CSS3",
      "SQLite",
      "Google Gemini",
      "Ollama",
      "WebSockets",
      "Whisper",
      "Vosk",
      "Edge TTS",
      "pyttsx3",
      "NumPy",
      "SciPy",
      "SoundDevice",
      "Silero ONNX",
      "WebRTC VAD",
      "APScheduler",
      "PyAutoGUI",
      "PyWin32",
      "Windows WinRT OCR",
      "AsyncIO",
      "Chrome DevTools Protocol",
      "pytest",
    ],
    searchKeywords: [
      "BHUMI AI",
      "bhumi-ai",
      "Personal AI Companion",
      "Desktop Assistant",
      "Agentic AI",
      "Voice-First AI",
      "FastAPI",
      "Google Gemini",
      "Ollama",
      "WebSockets",
      "SQLite",
      "Windows Desktop Automation",
      "Screen OCR",
      "WhatsApp Web Integration",
    ],
    githubUrl: "https://github.com/daksh-mehra-12/BHUMI-AI",
    sourceCodeLabel: "View Source Code",
    documentationUrl: "https://github.com/daksh-mehra-12/BHUMI-AI#readme",
    documentationLabel: "View Documentation",
    imageAlt:
      "BHUMI AI project illustration depicting the voice-first anime companion pipeline, floating desktop companion, control center, and hybrid Gemini and Ollama architecture",
    visualBadgeText: "Project Illustration · Voice-First Companion",
  },
  {
    id: "programming-fundamentals",
    title: "Programming Fundamentals",
    subtitle: "Algorithms, Core Principles & Problem Solving",
    category: "Computer Science Foundations",
    type: "secondary",
    status: "Open Source",
    description:
      "A structured repository of foundational algorithms, data structures, and computational implementations in Python and Java focusing on clean code, recursion, and object-oriented design.",
    features: [
      "Algorithmic implementations & asymptotic analysis",
      "Object-oriented programming patterns",
      "Searching, sorting, and recursion techniques",
      "Clean modular code structure",
    ],
    technologies: ["Python", "Java", "OOP", "Algorithms", "Data Structures"],
    githubUrl: "https://github.com/daksh-mehra-12/Programming-Fundamentals",
  },
  {
    id: "dsa-extra-questions",
    title: "DSA Extra Questions",
    subtitle: "Advanced Data Structures & Problem Solving",
    category: "Competitive Programming",
    type: "secondary",
    status: "Open Source",
    description:
      "Curated solutions to challenging DSA problems spanning dynamic programming, graphs, trees, two-pointer approaches, and backtracking with documented time/space complexity.",
    features: [
      "Tree and graph traversal algorithms",
      "Dynamic programming & memoization",
      "Stack, queue, and linked list manipulations",
      "Optimized complexity solutions",
    ],
    technologies: ["DSA", "Problem Solving", "Python", "Java", "Algorithms"],
    githubUrl: "https://github.com/daksh-mehra-12/DSA-Extra-Questions-",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "AI Project Intern",
    company: "JECRC Foundation | HireLogix",
    period: "February 2024 – May 2024",
    location: "Jaipur, Rajasthan, India",
    githubUrl: "https://github.com/daksh-mehra-12/Hirelogix-",
    responsibilities: [
      "Engineered backend microservices for HireLogix career intelligence platform using Python, FastAPI, and SQLAlchemy.",
      "Developed multi-source job discovery modules integrating JobSpy, BeautifulSoup, and Requests.",
      "Built automated resume parsing and ATS analysis pipeline with pypdf and pdfplumber.",
      "Implemented secure JWT authentication, bcrypt password hashing, and user-isolated database queries.",
      "Collaborated on responsive React/Vite frontend components with modern Tailwind CSS styling.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "React",
      "Vite",
      "Tailwind CSS",
      "JWT",
      "bcrypt",
      "JobSpy",
      "BeautifulSoup",
      "pypdf",
      "pdfplumber",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech — Artificial Intelligence & Data Science",
    institution: "JECRC Foundation, Jaipur",
    period: "2023 – 2027",
    score: "CGPA: 8.54 / 10",
    details:
      "Core curriculum in Machine Learning, Deep Learning, Data Analytics, DBMS, Operating Systems, Data Structures & Algorithms.",
  },
  {
    degree: "Class XII — CBSE",
    institution: "Bharat National Public School, Delhi",
    period: "2023",
    score: "67.33%",
    details: "Senior Secondary Education with focus on Science and Mathematics.",
  },
  {
    degree: "Class X — CBSE",
    institution: "Happy English School, Delhi",
    period: "2021",
    score: "85.5%",
    details: "Secondary School Examination with Distinction in Mathematics and Science.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Aayu '26 Hackathon — LabLens (Medical Report Decoder)",
    organization: "Aayu '26 Hackathon, Jodhpur",
    description:
      "Traveled to Jodhpur to compete on-site at Aayu '26 and built LabLens, an AI-powered clinical and laboratory report decoder that translates complex medical test metrics into clear, actionable health insights.",
  },
  {
    title: "Smart India Hackathon (SIH) Prelims Qualifier",
    organization: "Ministry of Education, Govt. of India",
    description:
      "Qualified the preliminary institutional rounds of India's largest innovation hackathon for solving real-world technological challenges.",
  },
  {
    title: "Top 4 Finalist — National Healthcare Hackathon (NHH 2.0)",
    organization: "JECRC University",
    description:
      "Achieved Top 4 standing among nationwide collegiate teams for prototyping an innovative healthcare decision-support technology solution.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Salesforce Administrator & App Builder",
    issuer: "Simplilearn SkillUp",
  },
  {
    title: "Python SkillUp",
    issuer: "GeeksforGeeks",
  },
  {
    title: "Programming with Python",
    issuer: "Internshala",
  },
  {
    title: "Java Programming Fundamentals",
    issuer: "Infosys Springboard",
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    name: "Programming",
    skills: ["Python", "Java", "SQL"],
  },
  {
    name: "Backend",
    skills: ["FastAPI", "Flask", "REST APIs", "SQLAlchemy"],
  },
  {
    name: "Frontend",
    skills: ["React", "TypeScript", "JavaScript", "Vite", "Tailwind CSS"],
  },
  {
    name: "AI & Data",
    skills: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Machine Learning",
      "Data Analytics",
    ],
  },
  {
    name: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Postman", "OpenCV"],
  },
  {
    name: "Core Computer Science",
    skills: ["DSA", "OOP", "DBMS", "Operating Systems"],
  },
];

export type ProjectFilterCategory = "all" | "ai-python" | "primary" | "secondary";

export const FEATURED_TECH_TAGS: string[] = [
  "All",
  "Python",
  "React",
  "TypeScript",
  "FastAPI",
  "Node.js",
  "Scikit-learn",
  "Firebase",
  "Gemini AI",
  "Ollama",
  "WebSockets",
  "Docker",
  "SQLAlchemy",
  "DSA",
];

export const PROJECT_SLUG_ALIASES: Record<string, string> = {
  "nova-ai": "bhumi-ai",
  nova: "bhumi-ai",
  "nova-ai-assistant": "bhumi-ai",
  "bhumi-ai": "bhumi-ai",
};

export interface ProjectSlugResolution {
  project: Project | null;
  canonicalSlug: string | null;
  wasRedirected: boolean;
}

export function resolveProjectBySlug(
  rawSlug: string | null | undefined,
  projects: Project[] = PROJECTS
): ProjectSlugResolution {
  if (!rawSlug) {
    return { project: null, canonicalSlug: null, wasRedirected: false };
  }
  const normalized = rawSlug.trim().toLowerCase().replace(/^\/+|\/+$/g, "");
  if (!normalized) {
    return { project: null, canonicalSlug: null, wasRedirected: false };
  }

  const aliased = PROJECT_SLUG_ALIASES[normalized] || normalized;
  const match =
    projects.find(
      (p) =>
        p.id.toLowerCase() === aliased ||
        (p.slug && p.slug.toLowerCase() === aliased) ||
        (p.legacySlugs &&
          p.legacySlugs.some((legacy) => legacy.toLowerCase() === normalized))
    ) || null;

  if (!match) {
    return { project: null, canonicalSlug: null, wasRedirected: false };
  }

  const canonicalSlug = match.slug || match.id;
  return {
    project: match,
    canonicalSlug,
    wasRedirected: normalized !== canonicalSlug.toLowerCase(),
  };
}

export function parseProjectSlugFromUrl(
  hash: string = "",
  search: string = "",
  pathname: string = ""
): string | null {
  const hashMatch = hash.match(/^#\/?projects?\/([a-z0-9-]+)$/i);
  if (hashMatch?.[1]) {
    return hashMatch[1].toLowerCase();
  }

  if (search) {
    const params = new URLSearchParams(search);
    const paramSlug = params.get("project");
    if (paramSlug && paramSlug.trim()) {
      return paramSlug.trim().toLowerCase();
    }
  }

  const pathMatch = pathname.match(/\/projects?\/([a-z0-9-]+)\/?$/i);
  if (pathMatch?.[1]) {
    return pathMatch[1].toLowerCase();
  }

  return null;
}

export interface PortfolioSeoMetadata {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
}

export const DEFAULT_PORTFOLIO_SEO: PortfolioSeoMetadata = {
  title: "Daksh Mehra — AI & Data Science Portfolio | BHUMI AI, HireLogix, AarogyaX & LabLens AI",
  description:
    "Personal portfolio of Daksh Mehra — AI & Data Science Student and Python Developer featuring BHUMI AI, HireLogix, AarogyaX, and LabLens AI.",
  keywords:
    "Daksh Mehra, AI Portfolio, Python Developer, Machine Learning, BHUMI AI, HireLogix, AarogyaX, LabLens AI, FastAPI, Google Gemini, Ollama, Agentic AI",
  ogTitle: "Daksh Mehra — AI & Data Science Portfolio",
  ogDescription:
    "Explore AI, Machine Learning, Agentic AI, and Full-Stack projects by Daksh Mehra including BHUMI AI, HireLogix, AarogyaX, and LabLens AI.",
};

export function getProjectSeoMetadata(
  project: Project | null
): PortfolioSeoMetadata {
  if (!project) {
    return DEFAULT_PORTFOLIO_SEO;
  }
  const fullTitle = `${project.title} – ${project.subtitle} | ${PROFILE_INFO.name}`;
  const keywordList = [
    project.title,
    project.slug || project.id,
    project.category,
    ...(project.searchKeywords || []),
    ...project.technologies.slice(0, 10),
    PROFILE_INFO.name,
  ];
  const uniqueKeywords = Array.from(new Set(keywordList)).join(", ");

  return {
    title: fullTitle,
    description: project.description,
    keywords: uniqueKeywords,
    ogTitle: `${project.title} – ${project.subtitle}`,
    ogDescription: project.tagline
      ? `${project.tagline} ${project.description}`
      : project.description,
  };
}

export function filterProjects(
  projects: Project[],
  category: ProjectFilterCategory = "all",
  techTag: string = "All"
): Project[] {
  const normalizedTag = techTag.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory =
      category === "all"
        ? true
        : category === "ai-python"
        ? project.type === "primary"
        : project.type === category;

    const matchesTech =
      !normalizedTag || normalizedTag === "all"
        ? true
        : project.technologies.some((t) => {
            const techLower = t.toLowerCase();
            if (techLower === normalizedTag || techLower.includes(normalizedTag)) {
              return true;
            }
            if (
              (normalizedTag === "gemini ai" || normalizedTag === "google gemini") &&
              techLower.includes("gemini")
            ) {
              return true;
            }
            return false;
          });

    return matchesCategory && matchesTech;
  });
}

export function shouldLazyRenderCard(
  projectId: string,
  observedMap: Record<string, boolean>,
  hasIntersectionObserverSupport: boolean = true
): boolean {
  if (!hasIntersectionObserverSupport) {
    return true;
  }
  return Boolean(observedMap[projectId]);
}

export function calculateScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0 || !Number.isFinite(scrollTop) || scrollTop <= 0) {
    return 0;
  }
  const ratio = (scrollTop / maxScroll) * 100;
  return Math.max(0, Math.min(100, Number(ratio.toFixed(2))));
}

export interface SocialLinkItem {
  id: "linkedin" | "github" | "leetcode";
  label: string;
  handle: string;
  url: string;
  badge: string;
}

export function getRecruiterSocialLinks(): SocialLinkItem[] {
  return [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "linkedin.com/in/daksh-mehra",
      url: PROFILE_INFO.socials.linkedin,
      badge: "Connect",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/daksh-mehra-12",
      url: PROFILE_INFO.socials.github,
      badge: "Repositories",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      handle: "leetcode.com/u/CkddHtBNWB",
      url: PROFILE_INFO.socials.leetcode,
      badge: "DSA Profile",
    },
  ];
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text || typeof window === "undefined") {
    return false;
  }
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below for iframe clipboard permissions
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function computeCarouselWheelScroll(
  currentScrollLeft: number,
  maxScrollLeft: number,
  deltaX: number,
  deltaY: number,
  deltaMode: number = 0
): { shouldIntercept: boolean; nextScrollLeft: number } {
  if (maxScrollLeft <= 0) {
    return { shouldIntercept: false, nextScrollLeft: 0 };
  }
  const modeMultiplier = deltaMode === 1 ? 36 : deltaMode === 2 ? 360 : 1;
  const scaledDeltaX = deltaX * modeMultiplier;
  const scaledDeltaY = deltaY * modeMultiplier;
  const primaryDelta =
    Math.abs(scaledDeltaX) > Math.abs(scaledDeltaY)
      ? scaledDeltaX
      : scaledDeltaY;
  if (Math.abs(primaryDelta) < 0.5) {
    return { shouldIntercept: false, nextScrollLeft: currentScrollLeft };
  }
  const canScrollRight =
    primaryDelta > 0 && currentScrollLeft < maxScrollLeft - 0.5;
  const canScrollLeft = primaryDelta < 0 && currentScrollLeft > 0.5;
  if (!canScrollRight && !canScrollLeft) {
    return { shouldIntercept: false, nextScrollLeft: currentScrollLeft };
  }
  const nextScrollLeft = Math.max(
    0,
    Math.min(maxScrollLeft, currentScrollLeft + primaryDelta * 1.25)
  );
  return { shouldIntercept: true, nextScrollLeft };
}

export function calculateCarouselScrollState(
  scrollLeft: number,
  maxScrollLeft: number,
  totalSlides: number
): { progressPercent: number; activeIndex: number } {
  if (totalSlides <= 1 || maxScrollLeft <= 0) {
    return { progressPercent: 100, activeIndex: 0 };
  }
  const clampedScroll = Math.max(0, Math.min(maxScrollLeft, scrollLeft));
  const ratio = clampedScroll / maxScrollLeft;
  const minPercent = 100 / totalSlides;
  const progressPercent = Number(
    (minPercent + ratio * (100 - minPercent)).toFixed(2)
  );
  const activeIndex = Math.min(
    totalSlides - 1,
    Math.max(0, Math.round(ratio * (totalSlides - 1)))
  );
  return { progressPercent, activeIndex };
}

export interface TerminalStackSequence {
  id: string;
  command: string;
  stackText: string;
  badge: string;
}

export const HERO_TERMINAL_STACK_SEQUENCES: TerminalStackSequence[] = [
  {
    id: "ai-ml",
    command: "python3 ai_engineer.py --stack",
    stackText: "Python • FastAPI • Scikit-Learn • Machine Learning",
    badge: "AI / ML",
  },
  {
    id: "backend-api",
    command: "uvicorn main:app --tech",
    stackText: "FastAPI • Flask • SQLAlchemy • REST APIs • JWT",
    badge: "Backend",
  },
  {
    id: "data-analytics",
    command: "python3 analytics_pipeline.py",
    stackText: "Pandas • NumPy • SQL • Data Analytics • OpenCV",
    badge: "Data Science",
  },
  {
    id: "fullstack-cs",
    command: "npm run build && g++ dsa.cpp",
    stackText: "React • TypeScript • Tailwind CSS • Java • DSA",
    badge: "Full Stack & CS",
  },
];

export interface TerminalTypingFrame {
  sequenceIndex: number;
  command: string;
  badge: string;
  displayedText: string;
  fullText: string;
  phase: "typing" | "pausing" | "deleting";
}

export function getTerminalTypingFrame(
  elapsedMs: number,
  sequences: TerminalStackSequence[] = HERO_TERMINAL_STACK_SEQUENCES,
  charTypeMs: number = 42,
  holdPauseMs: number = 1850,
  charDeleteMs: number = 20,
  betweenPauseMs: number = 280
): TerminalTypingFrame {
  if (!sequences.length) {
    return {
      sequenceIndex: 0,
      command: "",
      badge: "",
      displayedText: "",
      fullText: "",
      phase: "pausing",
    };
  }

  const safeElapsed = Math.max(0, elapsedMs);
  const durations = sequences.map((seq) => {
    const len = seq.stackText.length;
    const typeDuration = len * charTypeMs;
    const deleteDuration = len * charDeleteMs;
    return {
      len,
      typeDuration,
      deleteDuration,
      total: typeDuration + holdPauseMs + deleteDuration + betweenPauseMs,
    };
  });

  const totalCycleMs = durations.reduce((acc, d) => acc + d.total, 0);
  let cursorMs = totalCycleMs > 0 ? safeElapsed % totalCycleMs : 0;

  for (let i = 0; i < sequences.length; i++) {
    const seq = sequences[i];
    const d = durations[i];
    if (cursorMs < d.total || i === sequences.length - 1) {
      if (cursorMs < d.typeDuration) {
        const chars = Math.max(1, Math.min(d.len, Math.floor(cursorMs / charTypeMs) + 1));
        return {
          sequenceIndex: i,
          command: seq.command,
          badge: seq.badge,
          displayedText: seq.stackText.slice(0, chars),
          fullText: seq.stackText,
          phase: "typing",
        };
      }
      const afterType = cursorMs - d.typeDuration;
      if (afterType < holdPauseMs) {
        return {
          sequenceIndex: i,
          command: seq.command,
          badge: seq.badge,
          displayedText: seq.stackText,
          fullText: seq.stackText,
          phase: "pausing",
        };
      }
      const afterHold = afterType - holdPauseMs;
      if (afterHold < d.deleteDuration) {
        const deletedChars = Math.floor(afterHold / charDeleteMs);
        const remaining = Math.max(0, d.len - deletedChars);
        return {
          sequenceIndex: i,
          command: seq.command,
          badge: seq.badge,
          displayedText: seq.stackText.slice(0, remaining),
          fullText: seq.stackText,
          phase: "deleting",
        };
      }
      return {
        sequenceIndex: i,
        command: seq.command,
        badge: seq.badge,
        displayedText: "",
        fullText: seq.stackText,
        phase: "deleting",
      };
    }
    cursorMs -= d.total;
  }

  const first = sequences[0];
  return {
    sequenceIndex: 0,
    command: first.command,
    badge: first.badge,
    displayedText: first.stackText,
    fullText: first.stackText,
    phase: "pausing",
  };
}

export const AVATAR_THEME_PALETTE = {
  background: "#070810",
  innerShirtCharcoal: "#151722",
  innerCollarRib: "#11131D",
  bomberJacketNavy: "#101A2D",
  bomberRibMatteBlack: "#0B0D15",
  primaryViolet: "#A855F7",
  softLavender: "#C4A1FF",
  cyanAccent: "#35D6E7",
  naturalSkin: "#D8A483",
  headphonesMatteBlack: "#0D101A",
  headphonesCushion: "#141722",
} as const;

export type BomberTriangleGroup =
  | "inner_open_front"
  | "violet_stitch"
  | "matte_black_rib"
  | "midnight_navy_shell";

export function getBomberFrontOpeningHalfWidth(y: number): number {
  if (y > 11.72) {
    return 0.78;
  }
  return 0.35 + Math.max(0, (y - 8.4) * 0.048);
}

export function classifyBomberTriangleGroup(
  cx: number,
  cy: number,
  cz: number
): BomberTriangleGroup {
  const halfOpen = getBomberFrontOpeningHalfWidth(cy);
  if ((cz > -0.04 && Math.abs(cx) < halfOpen && cy > 7.18) || cy > 11.84) {
    return "inner_open_front";
  }
  if (
    (cz > 0.02 &&
      Math.abs(cx) >= halfOpen &&
      Math.abs(cx) < halfOpen + 0.072 &&
      cy > 7.42 &&
      cy <= 11.72) ||
    (cy > 10.65 && Math.abs(Math.abs(cx) - 1.35) < 0.052)
  ) {
    return "violet_stitch";
  }
  if (
    (cy > 11.38 && cy <= 11.84 && Math.abs(cx) < 1.12) ||
    Math.abs(cx) > 5.18 ||
    (cy < 7.36 && Math.abs(cx) < 1.42)
  ) {
    return "matte_black_rib";
  }
  return "midnight_navy_shell";
}

export interface AvatarCameraConfig {
  fov: number;
  positionY: number;
  positionZ: number;
  zoom: number;
}

export function getResponsiveAvatarCameraConfig(
  viewportWidth: number
): AvatarCameraConfig {
  if (!Number.isFinite(viewportWidth) || viewportWidth > 1024) {
    // Desktop balanced framing: upper-torso, hands, keyboard, and sleek low-poly desk centered cleanly between left/right text columns
    return {
      fov: 14.5,
      positionY: 10.85,
      positionZ: 43.5,
      zoom: 1.0,
    };
  }
  if (viewportWidth >= 768) {
    // Tablet framing inside dedicated 360px hero slot
    return {
      fov: 14.5,
      positionY: 10.9,
      positionZ: 39.0,
      zoom: 1.0,
    };
  }
  // Mobile framing inside dedicated 230px hero slot
  return {
    fov: 15.0,
    positionY: 10.9,
    positionZ: 37.5,
    zoom: 1.0,
  };
}

export interface BoundingBoxSummary {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

export interface LowPolyDeskPlacement {
  topY: number;
  centerX: number;
  centerZ: number;
  legHeight: number;
}

export const LOW_POLY_DESK_CONFIG = {
  name: "LowPolyDeveloperDesk",
  width: 6.1,
  depth: 2.95,
  topThickness: 0.22,
  bevelApronHeight: 0.15,
  floorY: 3.36,
  defaultTopY: 8.48,
  defaultCenterX: 0.0,
  defaultCenterZ: 2.18,
  colors: {
    tabletopSlate: "#141D33",
    bevelApronDark: "#0D1322",
    deskMatCarbon: "#090D18",
    deskMatBorder: "#1E293B",
    legTitanium: "#18233C",
    crossbarSlate: "#101729",
    violetAccent: "#A855F7",
    cyanAccent: "#35D6E7",
  },
} as const;

export function computeLowPolyDeskPlacement(
  keyboardBounds?: BoundingBoxSummary | null,
  tableBounds?: BoundingBoxSummary | null
): LowPolyDeskPlacement {
  let topY: number = LOW_POLY_DESK_CONFIG.defaultTopY;
  if (
    keyboardBounds &&
    Number.isFinite(keyboardBounds.minY) &&
    keyboardBounds.minY >= 6.0 &&
    keyboardBounds.minY <= 9.8
  ) {
    topY = Number((keyboardBounds.minY - 0.02).toFixed(3));
  } else if (
    tableBounds &&
    Number.isFinite(tableBounds.maxY) &&
    tableBounds.maxY >= 6.0 &&
    tableBounds.maxY <= 9.8
  ) {
    topY = Number(tableBounds.maxY.toFixed(3));
  }

  let centerX: number = LOW_POLY_DESK_CONFIG.defaultCenterX;
  if (keyboardBounds && Number.isFinite(keyboardBounds.minX) && Number.isFinite(keyboardBounds.maxX)) {
    const kbMidX = (keyboardBounds.minX + keyboardBounds.maxX) * 0.5;
    if (kbMidX >= -1.8 && kbMidX <= 1.8) {
      centerX = Number(kbMidX.toFixed(3));
    }
  } else if (tableBounds && Number.isFinite(tableBounds.minX) && Number.isFinite(tableBounds.maxX)) {
    const tblMidX = (tableBounds.minX + tableBounds.maxX) * 0.5;
    if (tblMidX >= -1.8 && tblMidX <= 1.8) {
      centerX = Number(tblMidX.toFixed(3));
    }
  }

  let centerZ: number = LOW_POLY_DESK_CONFIG.defaultCenterZ;
  if (keyboardBounds && Number.isFinite(keyboardBounds.minZ) && Number.isFinite(keyboardBounds.maxZ)) {
    const kbMidZ = (keyboardBounds.minZ + keyboardBounds.maxZ) * 0.5;
    if (kbMidZ >= 0.5 && kbMidZ <= 4.5) {
      // Shift desk center slightly forward (+0.28) from keyboard center so both keyboard and monitor base sit comfortably on the desk
      centerZ = Number((kbMidZ + 0.28).toFixed(3));
    }
  } else if (tableBounds && Number.isFinite(tableBounds.minZ) && Number.isFinite(tableBounds.maxZ)) {
    const tblMidZ = (tableBounds.minZ + tableBounds.maxZ) * 0.5;
    if (tblMidZ >= 0.5 && tblMidZ <= 4.5) {
      centerZ = Number(tblMidZ.toFixed(3));
    }
  }

  const legHeight = Math.max(
    2.2,
    Number(
      (
        topY -
        LOW_POLY_DESK_CONFIG.topThickness -
        LOW_POLY_DESK_CONFIG.floorY
      ).toFixed(3)
    )
  );

  return {
    topY,
    centerX,
    centerZ,
    legHeight,
  };
}

export interface LiveBackgroundNode {
  id: string;
  cx: number;
  cy: number;
  r: number;
  tone: "violet" | "cyan";
  pulseDurationSec: number;
  pulseDelaySec: number;
}

export interface LiveBackgroundEdge {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  tone: "violet" | "cyan";
  hasSignal: boolean;
  signalDurationSec?: number;
  signalDelaySec?: number;
}

export interface LiveBackgroundParticle {
  id: string;
  leftPercent: number;
  topPercent: number;
  sizePx: number;
  tone: "violet" | "cyan";
  opacity: number;
  driftDurationSec: number;
  driftDelaySec: number;
}

export const LIVE_BACKGROUND_NODES: LiveBackgroundNode[] = [
  // Left Wing Constellation Nodes
  { id: "ln-1", cx: 90, cy: 180, r: 3.2, tone: "violet", pulseDurationSec: 5.4, pulseDelaySec: 0.2 },
  { id: "ln-2", cx: 210, cy: 250, r: 3.8, tone: "cyan", pulseDurationSec: 6.2, pulseDelaySec: 1.4 },
  { id: "ln-3", cx: 155, cy: 390, r: 2.8, tone: "violet", pulseDurationSec: 4.8, pulseDelaySec: 2.7 },
  { id: "ln-4", cx: 310, cy: 320, r: 3.4, tone: "cyan", pulseDurationSec: 6.8, pulseDelaySec: 0.9 },
  { id: "ln-5", cx: 275, cy: 490, r: 3.8, tone: "violet", pulseDurationSec: 5.9, pulseDelaySec: 3.1 },
  { id: "ln-6", cx: 75, cy: 540, r: 2.8, tone: "cyan", pulseDurationSec: 7.1, pulseDelaySec: 1.8 },
  { id: "ln-7", cx: 195, cy: 670, r: 3.2, tone: "violet", pulseDurationSec: 5.2, pulseDelaySec: 4.0 },
  { id: "ln-8", cx: 385, cy: 195, r: 2.6, tone: "violet", pulseDurationSec: 6.5, pulseDelaySec: 2.2 },
  // Right Wing Constellation Nodes
  { id: "rn-1", cx: 1340, cy: 165, r: 3.2, tone: "cyan", pulseDurationSec: 5.7, pulseDelaySec: 0.6 },
  { id: "rn-2", cx: 1210, cy: 245, r: 3.8, tone: "violet", pulseDurationSec: 6.4, pulseDelaySec: 1.9 },
  { id: "rn-3", cx: 1285, cy: 385, r: 2.8, tone: "cyan", pulseDurationSec: 5.1, pulseDelaySec: 3.3 },
  { id: "rn-4", cx: 1120, cy: 335, r: 3.4, tone: "violet", pulseDurationSec: 7.0, pulseDelaySec: 1.1 },
  { id: "rn-5", cx: 1165, cy: 510, r: 3.8, tone: "cyan", pulseDurationSec: 5.6, pulseDelaySec: 2.5 },
  { id: "rn-6", cx: 1365, cy: 555, r: 2.8, tone: "violet", pulseDurationSec: 6.9, pulseDelaySec: 0.4 },
  { id: "rn-7", cx: 1255, cy: 685, r: 3.2, tone: "cyan", pulseDurationSec: 5.5, pulseDelaySec: 3.7 },
  { id: "rn-8", cx: 1045, cy: 190, r: 2.6, tone: "cyan", pulseDurationSec: 6.3, pulseDelaySec: 2.9 },
];

export const LIVE_BACKGROUND_EDGES: LiveBackgroundEdge[] = [
  // Left Wing Edges
  { id: "le-1", x1: 90, y1: 180, x2: 210, y2: 250, tone: "violet", hasSignal: true, signalDurationSec: 6.5, signalDelaySec: 0.4 },
  { id: "le-2", x1: 210, y1: 250, x2: 155, y2: 390, tone: "violet", hasSignal: false },
  { id: "le-3", x1: 210, y1: 250, x2: 310, y2: 320, tone: "cyan", hasSignal: true, signalDurationSec: 7.2, signalDelaySec: 2.1 },
  { id: "le-4", x1: 210, y1: 250, x2: 385, y2: 195, tone: "violet", hasSignal: false },
  { id: "le-5", x1: 385, y1: 195, x2: 310, y2: 320, tone: "cyan", hasSignal: false },
  { id: "le-6", x1: 155, y1: 390, x2: 275, y2: 490, tone: "violet", hasSignal: true, signalDurationSec: 8.0, signalDelaySec: 1.3 },
  { id: "le-7", x1: 310, y1: 320, x2: 275, y2: 490, tone: "violet", hasSignal: false },
  { id: "le-8", x1: 155, y1: 390, x2: 75, y2: 540, tone: "cyan", hasSignal: false },
  { id: "le-9", x1: 275, y1: 490, x2: 195, y2: 670, tone: "cyan", hasSignal: true, signalDurationSec: 7.6, signalDelaySec: 3.5 },
  { id: "le-10", x1: 75, y1: 540, x2: 195, y2: 670, tone: "violet", hasSignal: false },
  // Right Wing Edges
  { id: "re-1", x1: 1340, y1: 165, x2: 1210, y2: 245, tone: "cyan", hasSignal: true, signalDurationSec: 6.8, signalDelaySec: 1.0 },
  { id: "re-2", x1: 1210, y1: 245, x2: 1285, y2: 385, tone: "cyan", hasSignal: false },
  { id: "re-3", x1: 1210, y1: 245, x2: 1120, y2: 335, tone: "violet", hasSignal: true, signalDurationSec: 7.4, signalDelaySec: 2.8 },
  { id: "re-4", x1: 1210, y1: 245, x2: 1045, y2: 190, tone: "cyan", hasSignal: false },
  { id: "re-5", x1: 1045, y1: 190, x2: 1120, y2: 335, tone: "violet", hasSignal: false },
  { id: "re-6", x1: 1285, y1: 385, x2: 1165, y2: 510, tone: "cyan", hasSignal: true, signalDurationSec: 8.2, signalDelaySec: 0.7 },
  { id: "re-7", x1: 1120, y1: 335, x2: 1165, y2: 510, tone: "cyan", hasSignal: false },
  { id: "re-8", x1: 1285, y1: 385, x2: 1365, y2: 555, tone: "violet", hasSignal: false },
  { id: "re-9", x1: 1165, y1: 510, x2: 1255, y2: 685, tone: "violet", hasSignal: true, signalDurationSec: 7.1, signalDelaySec: 4.1 },
  { id: "re-10", x1: 1365, y1: 555, x2: 1255, y2: 685, tone: "cyan", hasSignal: false },
];

export const LIVE_BACKGROUND_PARTICLES: LiveBackgroundParticle[] = [
  { id: "p-1", leftPercent: 8, topPercent: 22, sizePx: 2.2, tone: "violet", opacity: 0.36, driftDurationSec: 19, driftDelaySec: 0 },
  { id: "p-2", leftPercent: 14, topPercent: 64, sizePx: 1.8, tone: "cyan", opacity: 0.32, driftDurationSec: 23, driftDelaySec: 3 },
  { id: "p-3", leftPercent: 22, topPercent: 38, sizePx: 2.5, tone: "violet", opacity: 0.42, driftDurationSec: 21, driftDelaySec: 6 },
  { id: "p-4", leftPercent: 29, topPercent: 16, sizePx: 1.6, tone: "cyan", opacity: 0.28, driftDurationSec: 25, driftDelaySec: 2 },
  { id: "p-5", leftPercent: 34, topPercent: 74, sizePx: 2.0, tone: "violet", opacity: 0.34, driftDurationSec: 20, driftDelaySec: 8 },
  { id: "p-6", leftPercent: 41, topPercent: 28, sizePx: 1.5, tone: "cyan", opacity: 0.24, driftDurationSec: 26, driftDelaySec: 4 },
  { id: "p-7", leftPercent: 46, topPercent: 14, sizePx: 2.0, tone: "violet", opacity: 0.3, driftDurationSec: 22, driftDelaySec: 11 },
  { id: "p-8", leftPercent: 54, topPercent: 18, sizePx: 1.8, tone: "cyan", opacity: 0.28, driftDurationSec: 24, driftDelaySec: 5 },
  { id: "p-9", leftPercent: 59, topPercent: 31, sizePx: 1.6, tone: "violet", opacity: 0.25, driftDurationSec: 27, driftDelaySec: 9 },
  { id: "p-10", leftPercent: 66, topPercent: 72, sizePx: 2.2, tone: "cyan", opacity: 0.35, driftDurationSec: 18, driftDelaySec: 1 },
  { id: "p-11", leftPercent: 72, topPercent: 19, sizePx: 2.4, tone: "violet", opacity: 0.38, driftDurationSec: 22, driftDelaySec: 7 },
  { id: "p-12", leftPercent: 78, topPercent: 44, sizePx: 1.8, tone: "cyan", opacity: 0.32, driftDurationSec: 20, driftDelaySec: 12 },
  { id: "p-13", leftPercent: 85, topPercent: 68, sizePx: 2.2, tone: "violet", opacity: 0.36, driftDurationSec: 23, driftDelaySec: 4 },
  { id: "p-14", leftPercent: 91, topPercent: 26, sizePx: 1.9, tone: "cyan", opacity: 0.3, driftDurationSec: 21, driftDelaySec: 10 },
  { id: "p-15", leftPercent: 18, topPercent: 84, sizePx: 2.0, tone: "cyan", opacity: 0.28, driftDurationSec: 25, driftDelaySec: 6 },
  { id: "p-16", leftPercent: 82, topPercent: 82, sizePx: 2.1, tone: "violet", opacity: 0.3, driftDurationSec: 24, driftDelaySec: 2 },
];

export interface BackgroundParallaxOffsets {
  networkX: number;
  networkY: number;
  particlesX: number;
  particlesY: number;
  glowX: number;
  glowY: number;
}

export function computeBackgroundParallax(
  clientX: number,
  clientY: number,
  viewportWidth: number,
  viewportHeight: number,
  prefersReducedMotion: boolean = false,
  isCoarsePointer: boolean = false
): BackgroundParallaxOffsets {
  if (
    prefersReducedMotion ||
    isCoarsePointer ||
    !Number.isFinite(viewportWidth) ||
    !Number.isFinite(viewportHeight) ||
    viewportWidth <= 0 ||
    viewportHeight <= 0
  ) {
    return {
      networkX: 0,
      networkY: 0,
      particlesX: 0,
      particlesY: 0,
      glowX: 0,
      glowY: 0,
    };
  }

  // Normalized cursor offset in [-1, 1]
  const normX = Math.max(-1, Math.min(1, (clientX / viewportWidth - 0.5) * 2));
  const normY = Math.max(-1, Math.min(1, (clientY / viewportHeight - 0.5) * 2));

  return {
    networkX: Number((-normX * 10).toFixed(2)),
    networkY: Number((-normY * 8).toFixed(2)),
    particlesX: Number((-normX * 15).toFixed(2)),
    particlesY: Number((-normY * 12).toFixed(2)),
    glowX: Number((normX * 8).toFixed(2)),
    glowY: Number((normY * 6).toFixed(2)),
  };
}

export interface SceneBloomParams {
  strength: number;
  radius: number;
  threshold: number;
  resolutionScale: number;
  accentEmissiveIntensity: {
    headphoneVioletRing: number;
    glassesAccent: number;
    bomberPiping: number;
    keyboardKeycaps: number;
    deskLedTrim: number;
    networkNodeCore: number;
    networkNodeHalo: number;
  };
}

export const SCENE_BLOOM_CONFIG = {
  defaultStrength: 0.22,
  reducedMotionStrength: 0.14,
  mobileStrength: 0.18,
  radius: 0.42,
  threshold: 0.68,
  tintCyan: "#35D6E7",
  tintViolet: "#A855F7",
  accentEmissiveIntensity: {
    headphoneVioletRing: 0.78,
    glassesAccent: 0.72,
    bomberPiping: 0.70,
    keyboardKeycaps: 0.74,
    deskLedTrim: 0.76,
    networkNodeCore: 0.85,
    networkNodeHalo: 0.72,
  },
} as const;

export function computeSceneBloomParams(
  viewportWidth: number,
  isSoftwareGl: boolean = false,
  prefersReducedMotion: boolean = false
): SceneBloomParams {
  const isMobile = Number.isFinite(viewportWidth) && viewportWidth > 0 && viewportWidth < 768;
  let strength: number = SCENE_BLOOM_CONFIG.defaultStrength;

  if (prefersReducedMotion) {
    strength = SCENE_BLOOM_CONFIG.reducedMotionStrength;
  } else if (isMobile) {
    strength = SCENE_BLOOM_CONFIG.mobileStrength;
  }

  const resolutionScale = isSoftwareGl ? 0.5 : isMobile ? 0.75 : 1.0;

  return {
    strength,
    radius: SCENE_BLOOM_CONFIG.radius,
    threshold: SCENE_BLOOM_CONFIG.threshold,
    resolutionScale,
    accentEmissiveIntensity: { ...SCENE_BLOOM_CONFIG.accentEmissiveIntensity },
  };
}

export interface Scene3DNetworkNode {
  id: string;
  x: number;
  y: number;
  z: number;
  radius: number;
  tone: "cyan" | "violet";
  pulseSpeed: number;
  phaseOffset: number;
}

export interface Scene3DNetworkEdge {
  id: string;
  fromId: string;
  toId: string;
  tone: "cyan" | "violet";
}

export const SCENE_3D_NETWORK_NODES: Scene3DNetworkNode[] = [
  // Left background constellation cluster
  { id: "s3d-l1", x: -3.45, y: 13.55, z: -4.2, radius: 0.052, tone: "violet", pulseSpeed: 1.35, phaseOffset: 0.2 },
  { id: "s3d-l2", x: -2.48, y: 12.65, z: -3.8, radius: 0.058, tone: "cyan", pulseSpeed: 1.15, phaseOffset: 1.1 },
  { id: "s3d-l3", x: -3.65, y: 11.45, z: -4.5, radius: 0.048, tone: "cyan", pulseSpeed: 1.45, phaseOffset: 2.3 },
  { id: "s3d-l4", x: -2.62, y: 10.35, z: -3.9, radius: 0.055, tone: "violet", pulseSpeed: 1.25, phaseOffset: 3.4 },
  { id: "s3d-l5", x: -3.38, y: 9.25, z: -4.3, radius: 0.05, tone: "cyan", pulseSpeed: 1.5, phaseOffset: 4.2 },
  // Right background constellation cluster
  { id: "s3d-r1", x: 3.42, y: 13.6, z: -4.2, radius: 0.052, tone: "cyan", pulseSpeed: 1.3, phaseOffset: 0.7 },
  { id: "s3d-r2", x: 2.46, y: 12.6, z: -3.8, radius: 0.058, tone: "violet", pulseSpeed: 1.2, phaseOffset: 1.8 },
  { id: "s3d-r3", x: 3.62, y: 11.4, z: -4.5, radius: 0.048, tone: "violet", pulseSpeed: 1.4, phaseOffset: 2.9 },
  { id: "s3d-r4", x: 2.6, y: 10.3, z: -3.9, radius: 0.055, tone: "cyan", pulseSpeed: 1.18, phaseOffset: 3.9 },
  { id: "s3d-r5", x: 3.35, y: 9.2, z: -4.3, radius: 0.05, tone: "violet", pulseSpeed: 1.48, phaseOffset: 4.8 },
  // Upper distant constellation nodes
  { id: "s3d-c1", x: -1.65, y: 14.05, z: -4.6, radius: 0.044, tone: "cyan", pulseSpeed: 1.22, phaseOffset: 1.5 },
  { id: "s3d-c2", x: 1.65, y: 14.05, z: -4.6, radius: 0.044, tone: "violet", pulseSpeed: 1.28, phaseOffset: 2.6 },
];

export const SCENE_3D_NETWORK_EDGES: Scene3DNetworkEdge[] = [
  { id: "s3d-el1", fromId: "s3d-l1", toId: "s3d-l2", tone: "violet" },
  { id: "s3d-el2", fromId: "s3d-l2", toId: "s3d-l3", tone: "cyan" },
  { id: "s3d-el3", fromId: "s3d-l2", toId: "s3d-l4", tone: "cyan" },
  { id: "s3d-el4", fromId: "s3d-l3", toId: "s3d-l4", tone: "violet" },
  { id: "s3d-el5", fromId: "s3d-l4", toId: "s3d-l5", tone: "cyan" },
  { id: "s3d-el6", fromId: "s3d-l2", toId: "s3d-c1", tone: "cyan" },
  { id: "s3d-er1", fromId: "s3d-r1", toId: "s3d-r2", tone: "cyan" },
  { id: "s3d-er2", fromId: "s3d-r2", toId: "s3d-r3", tone: "violet" },
  { id: "s3d-er3", fromId: "s3d-r2", toId: "s3d-r4", tone: "violet" },
  { id: "s3d-er4", fromId: "s3d-r3", toId: "s3d-r4", tone: "cyan" },
  { id: "s3d-er5", fromId: "s3d-r4", toId: "s3d-r5", tone: "violet" },
  { id: "s3d-er6", fromId: "s3d-r2", toId: "s3d-c2", tone: "violet" },
  { id: "s3d-ec1", fromId: "s3d-c1", toId: "s3d-c2", tone: "cyan" },
];

export interface ContactFormInput {
  name?: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactFormValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

const SIMPLE_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  input: ContactFormInput
): ContactFormValidationResult {
  const errors: ContactFormErrors = {};
  const trimmedEmail = (input.email ?? "").trim();
  const trimmedMessage = (input.message ?? "").trim();

  if (!trimmedEmail) {
    errors.email = "Email address is required.";
  } else if (!SIMPLE_EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address (e.g., name@domain.com).";
  }

  if (!trimmedMessage) {
    errors.message = "Message cannot be empty.";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export type TimelineFilterCategory = "all" | "internship" | "education";

export interface TimelineMilestone {
  id: string;
  category: "internship" | "education";
  badgeLabel: string;
  title: string;
  organization: string;
  period: string;
  location?: string;
  score?: string;
  highlights: string[];
  technologies?: string[];
  githubUrl?: string;
}

export function getTopAiMlProjects(projects: Project[] = PROJECTS): Project[] {
  return projects.filter((project) => project.type === "primary");
}

export function getTimelineMilestones(
  filter: TimelineFilterCategory = "all",
  experiences: ExperienceItem[] = EXPERIENCES,
  educationList: EducationItem[] = EDUCATION
): TimelineMilestone[] {
  const internshipMilestones: TimelineMilestone[] = experiences.map(
    (exp, index) => ({
      id: `internship-${index + 1}`,
      category: "internship",
      badgeLabel: "Internship Experience",
      title: exp.role,
      organization: exp.company,
      period: exp.period,
      location: exp.location,
      highlights: exp.responsibilities,
      technologies: exp.technologies,
      githubUrl: exp.githubUrl,
    })
  );

  const educationMilestones: TimelineMilestone[] = educationList.map(
    (edu, index) => ({
      id: `education-${index + 1}`,
      category: "education",
      badgeLabel: "Educational Background",
      title: edu.degree,
      organization: edu.institution,
      period: edu.period,
      score: edu.score,
      highlights: edu.details ? [edu.details] : [],
      technologies:
        index === 0
          ? [
              "Machine Learning",
              "Deep Learning",
              "Data Science",
              "DSA",
              "DBMS",
              "Operating Systems",
            ]
          : undefined,
    })
  );

  // Interleave in chronological/priority order: B.Tech (2023-2027) & AI Project Intern (2024), followed by Class XII (2023) and Class X (2021)
  const combined: TimelineMilestone[] = [];
  if (internshipMilestones.length > 0) {
    combined.push(...internshipMilestones);
  }
  if (educationMilestones.length > 0) {
    combined.push(...educationMilestones);
  }

  if (filter === "internship") {
    return combined.filter((item) => item.category === "internship");
  }
  if (filter === "education") {
    return combined.filter((item) => item.category === "education");
  }
  return combined;
}

export type MarqueeDomainFilter =
  | "all"
  | "AI & ML"
  | "Backend & Data"
  | "Frontend & CS";

export interface MarqueeSkillItem {
  id: string;
  name: string;
  category: string;
  domain: "AI & ML" | "Backend & Data" | "Frontend & CS";
  highlight: string;
  accent: "violet" | "cyan";
}

export const MARQUEE_SKILLS: MarqueeSkillItem[] = [
  {
    id: "python",
    name: "Python",
    category: "Core Language",
    domain: "AI & ML",
    highlight: "Core language powering AarogyaX, HireLogix, LabLens AI, and BHUMI AI pipelines",
    accent: "cyan",
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    category: "Deep Learning",
    domain: "AI & ML",
    highlight: "Deep neural network training, model optimization, and inference workflows",
    accent: "violet",
  },
  {
    id: "pytorch",
    name: "PyTorch",
    category: "Neural Networks",
    domain: "AI & ML",
    highlight: "Dynamic computation graphs and experimental deep learning architectures",
    accent: "cyan",
  },
  {
    id: "react",
    name: "React",
    category: "Frontend UI",
    domain: "Frontend & CS",
    highlight: "Component-driven clinical and career analytics dashboards in Aarogya X & HireLogix",
    accent: "violet",
  },
  {
    id: "sql",
    name: "SQL",
    category: "Database Query",
    domain: "Backend & Data",
    highlight: "Relational schema design, indexing, and analytical queries across SQLite & PostgreSQL",
    accent: "cyan",
  },
  {
    id: "scikit-learn",
    name: "Scikit-learn",
    category: "Machine Learning",
    domain: "AI & ML",
    highlight: "Antimicrobial resistance (AMR) risk classification & predictive modeling",
    accent: "violet",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Backend API",
    domain: "Backend & Data",
    highlight: "High-throughput asynchronous REST microservices and JWT auth in HireLogix",
    accent: "cyan",
  },
  {
    id: "flask",
    name: "Flask",
    category: "Microservices",
    domain: "Backend & Data",
    highlight: "Clinical decision-support backend and RBAC API endpoints in Aarogya X",
    accent: "violet",
  },
  {
    id: "pandas",
    name: "Pandas",
    category: "Data Engineering",
    domain: "AI & ML",
    highlight: "Feature engineering, clinical dataset preprocessing, and tabular analytics",
    accent: "cyan",
  },
  {
    id: "numpy",
    name: "NumPy",
    category: "Scientific Computing",
    domain: "AI & ML",
    highlight: "Vectorized matrix operations and numerical computing foundations",
    accent: "violet",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Type-Safe Web",
    domain: "Frontend & CS",
    highlight: "Strict end-to-end type safety across interactive React/Vite web applications",
    accent: "cyan",
  },
  {
    id: "sqlalchemy",
    name: "SQLAlchemy",
    category: "ORM & Persistence",
    domain: "Backend & Data",
    highlight: "User-isolated database persistence and ORM modeling for production APIs",
    accent: "violet",
  },
  {
    id: "opencv",
    name: "OpenCV",
    category: "Computer Vision",
    domain: "AI & ML",
    highlight: "Computer vision pipelines and screen/visual capture workflows for desktop intelligence",
    accent: "cyan",
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    category: "Core CS",
    domain: "Frontend & CS",
    highlight: "Trees, graphs, dynamic programming, and complexity-optimized problem solving",
    accent: "violet",
  },
];

export function filterMarqueeSkills(
  skills: MarqueeSkillItem[] = MARQUEE_SKILLS,
  domain: MarqueeDomainFilter = "all"
): MarqueeSkillItem[] {
  if (!domain || domain === "all") {
    return skills;
  }
  return skills.filter((item) => item.domain === domain);
}

export function getMarqueeSkillsTrack(
  skills: MarqueeSkillItem[] = MARQUEE_SKILLS,
  repeatCount: number = 2
): MarqueeSkillItem[] {
  const safeRepeat = Math.max(1, Math.min(4, Math.floor(repeatCount)));
  const track: MarqueeSkillItem[] = [];
  for (let r = 0; r < safeRepeat; r++) {
    for (const item of skills) {
      track.push({
        ...item,
        id: `${item.id}-copy-${r + 1}`,
      });
    }
  }
  return track;
}

export interface FooterContactData {
  name: string;
  role: string;
  institution: string;
  location: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  leetcodeUrl: string;
  resumeUrl: string;
}

export function getFooterContactData(): FooterContactData {
  return {
    name: PROFILE_INFO.name,
    role: PROFILE_INFO.title,
    institution: PROFILE_INFO.college,
    location: PROFILE_INFO.location,
    email: PROFILE_INFO.email,
    phone: PROFILE_INFO.phone,
    linkedinUrl: PROFILE_INFO.socials.linkedin,
    githubUrl: PROFILE_INFO.socials.github,
    leetcodeUrl: PROFILE_INFO.socials.leetcode,
    resumeUrl: RESUME_FILE.url,
  };
}

export interface ClickSoundParams {
  shouldPlay: boolean;
  primaryFreqHz: number;
  endFreqHz: number;
  durationSec: number;
  peakGain: number;
  variant: "interactive" | "ambient";
}

export function getClickSoundParams(
  isInteractiveTarget: boolean,
  soundEnabled: boolean = true,
  prefersReducedMotion: boolean = false
): ClickSoundParams {
  if (!soundEnabled) {
    return {
      shouldPlay: false,
      primaryFreqHz: 0,
      endFreqHz: 0,
      durationSec: 0,
      peakGain: 0,
      variant: isInteractiveTarget ? "interactive" : "ambient",
    };
  }

  const gainMultiplier = prefersReducedMotion ? 0.65 : 1;

  if (isInteractiveTarget) {
    return {
      shouldPlay: true,
      primaryFreqHz: 1180,
      endFreqHz: 340,
      durationSec: 0.036,
      peakGain: Number((0.085 * gainMultiplier).toFixed(4)),
      variant: "interactive",
    };
  }

  return {
    shouldPlay: true,
    primaryFreqHz: 860,
    endFreqHz: 260,
    durationSec: 0.026,
    peakGain: Number((0.048 * gainMultiplier).toFixed(4)),
    variant: "ambient",
  };
}

export type PortfolioLanguage = "en" | "hi";

export function togglePortfolioLanguage(
  current: PortfolioLanguage = "en"
): PortfolioLanguage {
  return current === "en" ? "hi" : "en";
}

export const MAIN_SCROLL_SECTION_IDS = [
  "landingDiv",
  "about",
  "what-i-do",
  "career",
  "work",
  "skills-marquee",
  "tech",
  "education",
  "contact",
  "footer",
] as const;

export function shouldRevealSection(
  entryIsIntersecting: boolean,
  boundingTop: number,
  viewportHeight: number,
  prefersReducedMotion: boolean = false
): boolean {
  if (prefersReducedMotion) {
    return true;
  }
  if (entryIsIntersecting) {
    return true;
  }
  if (
    Number.isFinite(boundingTop) &&
    Number.isFinite(viewportHeight) &&
    viewportHeight > 0
  ) {
    return boundingTop <= viewportHeight * 0.92;
  }
  return false;
}

export interface PortfolioTranslationBundle {
  langCode: PortfolioLanguage;
  langLabel: string;
  switchButtonCode: string;
  switchButtonTitle: string;
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
    contact: string;
    downloadResume: string;
    home: string;
    resume: string;
  };
  hero: {
    greeting: string;
    roleTitle: string;
    downloadResume: string;
    leetcodeProfile: string;
  };
  about: {
    title: string;
    para: string;
    btechTitle: string;
    btechSub: string;
    standingTitle: string;
    standingPrefix: string;
    fullstackTitle: string;
    fullstackSub: string;
    locationTitle: string;
    locationValue: string;
  };
  whatIDo: {
    titleLine1Prefix: string;
    titleLine1Accent: string;
    titleLine2Prefix: string;
    titleLine2Accent: string;
    skillsetHeading: string;
    pillars: {
      title: string;
      subtitle: string;
      description: string;
    }[];
  };
  career: {
    kicker: string;
    titleMain: string;
    titleAccent: string;
    titleSuffix: string;
    subtitle: string;
    tabAll: string;
    tabInternship: string;
    tabEducation: string;
    badgeInternship: string;
    badgeEducation: string;
    codebase: string;
  };
  projects: {
    kicker: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    tabAll: string;
    tabTopAi: string;
    tabCs: string;
    filterLabel: string;
    carouselMode: string;
    gridMode: string;
    architectureBtn: string;
    sourceBtn: string;
    liveDemoBtn: string;
    viewDetailsBtn: string;
    deployedBadge: string;
    featuredBadge: string;
  };
  marquee: {
    kicker: string;
    titleMain: string;
    titleAccent: string;
    filterAll: string;
    filterAi: string;
    filterBackend: string;
    filterFrontend: string;
    pause: string;
    resume: string;
  };
  techStack: {
    badge: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    allSkills: string;
    competencies: string;
  };
  education: {
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    academicTitle: string;
    honorsTitle: string;
    honorsBadge: string;
    certsTitle: string;
    verifiedBadge: string;
  };
  contact: {
    kicker: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    recruiterBadge: string;
    copyEmail: string;
    emailCopied: string;
    emailNow: string;
    directChannels: string;
    officialEmail: string;
    phoneWhatsapp: string;
    locationInst: string;
    officialResumeProfiles: string;
    downloadOfficialResume: string;
    sendMessageTitle: string;
    yourName: string;
    namePlaceholder: string;
    yourEmail: string;
    subject: string;
    subjectPlaceholder: string;
    messageLabel: string;
    sendBtn: string;
    formNote: string;
  };
  footer: {
    role: string;
    bio: string;
    contactInfoTitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    profilesTitle: string;
    copy: string;
    copied: string;
    allRightsReserved: string;
    backToTop: string;
  };
}

export const PORTFOLIO_TRANSLATIONS: Record<
  PortfolioLanguage,
  PortfolioTranslationBundle
> = {
  en: {
    langCode: "en",
    langLabel: "English",
    switchButtonCode: "EN / हिं",
    switchButtonTitle: "Switch language to Hindi (हिंदी)",
    nav: {
      about: "ABOUT",
      experience: "EXPERIENCE",
      projects: "PROJECTS",
      skills: "SKILLS",
      education: "EDUCATION",
      contact: "CONTACT",
      downloadResume: "Download Resume",
      home: "Home",
      resume: "Resume",
    },
    hero: {
      greeting: "Hello, I'm",
      roleTitle: "AI & Data Science Student",
      downloadResume: "Download Resume",
      leetcodeProfile: "LeetCode Profile",
    },
    about: {
      title: "About Me",
      para: PROFILE_INFO.aboutPara,
      btechTitle: "B.Tech AI & Data Science",
      btechSub: "JECRC Foundation, Jaipur (2023–2027)",
      standingTitle: "Academic Standing",
      standingPrefix: "Current CGPA:",
      fullstackTitle: "Full-Stack & ML Engineering",
      fullstackSub: "FastAPI, Flask, React, Scikit-learn, SQLAlchemy",
      locationTitle: "Location",
      locationValue: PROFILE_INFO.location,
    },
    whatIDo: {
      titleLine1Prefix: "W",
      titleLine1Accent: "HAT",
      titleLine2Prefix: "I ",
      titleLine2Accent: "DO",
      skillsetHeading: "Skillset & tools",
      pillars: [
        {
          title: "ARTIFICIAL INTELLIGENCE & ML",
          subtitle: "Predictive Modeling & Healthcare AI",
          description:
            "Designing machine learning pipelines for predictive decision support, such as antimicrobial resistance risk assessment, clinical analytics, and resume intelligence algorithms.",
        },
        {
          title: "BACKEND & FULL STACK",
          subtitle: "High-Performance Microservices & UIs",
          description:
            "Building reliable backend services with FastAPI and Flask, architecting relational databases with SQLAlchemy, enforcing JWT security, and delivering responsive React frontends.",
        },
        {
          title: "SYSTEMS & AUTOMATION",
          subtitle: "Desktop Automation & Web Intelligence",
          description:
            "Developing automated workflows, desktop voice assistants, multi-source scrapers using JobSpy and BeautifulSoup, and multithreaded system integrations.",
        },
      ],
    },
    career: {
      kicker: "Career & Academic Journey",
      titleMain: "Experience",
      titleAccent: "& Education",
      titleSuffix: "Timeline",
      subtitle:
        "A chronological vertical timeline of my AI/Python internship experience and formal academic background in Artificial Intelligence & Data Science.",
      tabAll: "All Milestones",
      tabInternship: "Internship Experience",
      tabEducation: "Educational Background",
      badgeInternship: "Internship Experience",
      badgeEducation: "Educational Background",
      codebase: "Codebase",
    },
    projects: {
      kicker: "Deployed AI, Machine Learning & Full-Stack Showcase",
      titleMain: "Featured",
      titleAccent: "Projects",
      subtitle:
        "Production-deployed AI platforms and engineering case studies with live demos, architecture breakdowns, testing milestones, and source repositories.",
      tabAll: "All Showcase",
      tabTopAi: "Top AI/ML",
      tabCs: "CS & DSA",
      filterLabel: "Filter by Tech Stack:",
      carouselMode: "Carousel",
      gridMode: "Grid",
      architectureBtn: "View Project Details",
      sourceBtn: "GitHub Code",
      liveDemoBtn: "View Live Demo",
      viewDetailsBtn: "View Details",
      deployedBadge: "Live Deployed",
      featuredBadge: "Featured",
    },
    marquee: {
      kicker: "Technical Expertise · Dynamic Skill Stream",
      titleMain: "Core AI, Machine Learning &",
      titleAccent: "Full-Stack Stack",
      filterAll: "All Expertise",
      filterAi: "AI & ML",
      filterBackend: "Backend & Data",
      filterFrontend: "Frontend & CS",
      pause: "Pause",
      resume: "Resume",
    },
    techStack: {
      badge: "Interactive Neural Skill Matrix",
      titleMain: "Technology",
      titleAccent: "Stack",
      subtitle:
        "Core competencies across programming, machine learning, backend frameworks, and computer science fundamentals.",
      allSkills: "All Skills",
      competencies: "competencies",
    },
    education: {
      titleMain: "Education",
      titleAccent: "& Credentials",
      subtitle:
        "Formal education in Artificial Intelligence & Data Science, along with hackathon achievements and industry certifications.",
      academicTitle: "Academic Background",
      honorsTitle: "Recognitions & Hackathons",
      honorsBadge: "Honors",
      certsTitle: "Certifications",
      verifiedBadge: "Verified",
    },
    contact: {
      kicker: "Open to Internships & Software / AI Engineering Roles",
      titleMain: "Contact",
      titleAccent: "Me",
      subtitle:
        "Looking to hire or collaborate on AI, Machine Learning, or Full-Stack Python projects? Send a message below or connect directly via email, LinkedIn, and GitHub.",
      recruiterBadge: "Direct Recruiter Line",
      copyEmail: "Copy Email",
      emailCopied: "Email Copied!",
      emailNow: "Email Now",
      directChannels: "Direct Contact Channels",
      officialEmail: "Official Email",
      phoneWhatsapp: "Phone / WhatsApp",
      locationInst: "Location & Institution",
      officialResumeProfiles: "Official Resume & Profiles",
      downloadOfficialResume: "Download Official Resume (PDF)",
      sendMessageTitle: "Send a Message",
      yourName: "Your Name",
      namePlaceholder: "Recruiter or Engineering Lead",
      yourEmail: "Your Email",
      subject: "Subject",
      subjectPlaceholder: "Internship Opportunity / Project Inquiry",
      messageLabel: "Message",
      sendBtn: "Send Message",
      formNote:
        "Validates your email and message before launching your default email client.",
    },
    footer: {
      role: "AI & Data Science Student",
      bio: "B.Tech in Artificial Intelligence & Data Science at Jaipur Engineering College & Research Centre (JECRC), Jaipur (CGPA: 8.54 / 10). Building intelligent ML systems, Python backends, and full-stack applications.",
      contactInfoTitle: "Contact Information",
      emailLabel: "Email Address",
      phoneLabel: "Phone / WhatsApp",
      locationLabel: "Location",
      profilesTitle: "LinkedIn & GitHub Profiles",
      copy: "Copy",
      copied: "Copied",
      allRightsReserved: "All rights reserved.",
      backToTop: "Top",
    },
  },
  hi: {
    langCode: "hi",
    langLabel: "हिंदी (Hindi)",
    switchButtonCode: "हिं / EN",
    switchButtonTitle: "Switch language to English",
    nav: {
      about: "परिचय",
      experience: "अनुभव",
      projects: "प्रोजेक्ट्स",
      skills: "कौशल",
      education: "शिक्षा",
      contact: "संपर्क",
      downloadResume: "रिज़्यूमे डाउनलोड",
      home: "होम",
      resume: "रिज़्यूमे",
    },
    hero: {
      greeting: "नमस्ते, मैं हूँ",
      roleTitle: "AI और डेटा साइंस छात्र",
      downloadResume: "रिज़्यूमे डाउनलोड",
      leetcodeProfile: "लीटकोड प्रोफ़ाइल",
    },
    about: {
      title: "मेरे बारे में",
      para: "मैं JECRC, जयपुर में आर्टिफिशियल इंटेलिजेंस और डेटा साइंस (B.Tech) का छात्र हूँ (CGPA: 8.54/10)। सॉफ्टवेयर इंजीनियरिंग, Python और मशीन लर्निंग के प्रति समर्पित होकर मैं ऐसे व्यावहारिक अनुप्रयोग बनाता हूँ जो स्मार्ट एल्गोरिदम, मज़बूत बैकएंड API और आधुनिक यूज़र इंटरफ़ेस को जोड़ते हैं।",
      btechTitle: "बी.टेक — AI और डेटा साइंस",
      btechSub: "JECRC फाउंडेशन, जयपुर (2023–2027)",
      standingTitle: "शैक्षणिक प्रदर्शन",
      standingPrefix: "वर्तमान CGPA:",
      fullstackTitle: "फुल-स्टैक और ML इंजीनियरिंग",
      fullstackSub: "FastAPI, Flask, React, Scikit-learn, SQLAlchemy",
      locationTitle: "स्थान",
      locationValue: "जयपुर, राजस्थान, भारत",
    },
    whatIDo: {
      titleLine1Prefix: "मेरा ",
      titleLine1Accent: "कार्य",
      titleLine2Prefix: "और ",
      titleLine2Accent: "विशेषज्ञता",
      skillsetHeading: "प्रमुख कौशल और टूल्स",
      pillars: [
        {
          title: "आर्टिफिशियल इंटेलिजेंस और ML",
          subtitle: "प्रेडिक्टिव मॉडलिंग और हेल्थकेयर AI",
          description:
            "एंटीमाइक्रोबियल रेजिस्टेंस (AMR) जोखिम विश्लेषण, क्लिनिकल एनालिटिक्स और रिज़्यूमे इंटेलिजेंस एल्गोरिदम के लिए मशीन लर्निंग पाइपलाइन का निर्माण।",
        },
        {
          title: "बैकएंड और फुल-स्टैक",
          subtitle: "हाई-परफॉर्मेंस माइक्रोसर्विसेज़ और UI",
          description:
            "FastAPI और Flask के साथ विश्वसनीय बैकएंड सेवाएँ, SQLAlchemy डेटाबेस आर्किटेक्चर, JWT सुरक्षा और रिस्पॉन्सिव React फ्रंटएंड का विकास।",
        },
        {
          title: "सिस्टम्स और ऑटोमेशन",
          subtitle: "डेस्कटॉप ऑटोमेशन और वेब इंटेलिजेंस",
          description:
            "स्वचालित वर्कफ़्लो, पर्सनल AI कंपैनियन व डेस्कटॉप असिस्टेंट (BHUMI AI), JobSpy व BeautifulSoup स्क्रैपर्स और मल्टीथ्रेडेड सिस्टम इंटीग्रेशन का निर्माण।",
        },
      ],
    },
    career: {
      kicker: "करियर और शैक्षणिक यात्रा",
      titleMain: "अनुभव",
      titleAccent: "और शिक्षा",
      titleSuffix: "टाइमलाइन",
      subtitle:
        "मेरे AI/Python इंटर्नशिप अनुभव और आर्टिफिशियल इंटेलिजेंस एवं डेटा साइंस में औपचारिक शैक्षणिक पृष्ठभूमि की कालानुक्रमिक टाइमलाइन।",
      tabAll: "सभी चरण",
      tabInternship: "इंटर्नशिप अनुभव",
      tabEducation: "शैक्षणिक पृष्ठभूमि",
      badgeInternship: "इंटर्नशिप अनुभव",
      badgeEducation: "शैक्षणिक पृष्ठभूमि",
      codebase: "कोडबेस",
    },
    projects: {
      kicker: "डिप्लॉयड AI, मशीन लर्निंग और फुल-स्टैक शोकेस",
      titleMain: "प्रमुख",
      titleAccent: "प्रोजेक्ट्स",
      subtitle:
        "लाइव डेमो, तकनीकी आर्किटेक्चर, टेस्टिंग उपलब्धियों और गिटहब सोर्स कोड के साथ फुल-स्टैक AI प्रोजेक्ट्स।",
      tabAll: "सभी प्रोजेक्ट्स",
      tabTopAi: "प्रमुख AI/ML",
      tabCs: "CS और DSA",
      filterLabel: "टेक स्टैक द्वारा फ़िल्टर करें:",
      carouselMode: "कैरोसेल",
      gridMode: "ग्रिड",
      architectureBtn: "प्रोजेक्ट विवरण देखें",
      sourceBtn: "गिटहब कोड",
      liveDemoBtn: "लाइव डेमो देखें",
      viewDetailsBtn: "विवरण देखें",
      deployedBadge: "लाइव डिप्लॉयड",
      featuredBadge: "प्रमुख",
    },
    marquee: {
      kicker: "तकनीकी विशेषज्ञता · गतिशील कौशल प्रवाह",
      titleMain: "प्रमुख AI, मशीन लर्निंग और",
      titleAccent: "फुल-स्टैक कौशल",
      filterAll: "सभी कौशल",
      filterAi: "AI और ML",
      filterBackend: "बैकएंड और डेटा",
      filterFrontend: "फ्रंटएंड और CS",
      pause: "रोकें",
      resume: "चलाएँ",
    },
    techStack: {
      badge: "इंटरैक्टिव न्यूरल स्किल मैट्रिक्स",
      titleMain: "टेक्नोलॉजी",
      titleAccent: "स्टैक",
      subtitle:
        "प्रोग्रामिंग, मशीन लर्निंग, बैकएंड फ्रेमवर्क और कंप्यूटर साइंस के मूल सिद्धांतों में मुख्य दक्षताएँ।",
      allSkills: "सभी कौशल",
      competencies: "कौशल",
    },
    education: {
      titleMain: "शिक्षा",
      titleAccent: "और उपलब्धियाँ",
      subtitle:
        "आर्टिफिशियल इंटेलिजेंस और डेटा साइंस में औपचारिक शिक्षा, हैकाथॉन उपलब्धियाँ और उद्योग प्रमाणपत्र।",
      academicTitle: "शैक्षणिक पृष्ठभूमि",
      honorsTitle: "सम्मान और हैकाथॉन",
      honorsBadge: "सम्मान",
      certsTitle: "प्रमाणपत्र",
      verifiedBadge: "सत्यापित",
    },
    contact: {
      kicker: "इंटर्नशिप और सॉफ्टवेयर / AI इंजीनियरिंग भूमिकाओं के लिए उपलब्ध",
      titleMain: "संपर्क",
      titleAccent: "करें",
      subtitle:
        "AI, मशीन लर्निंग या फुल-स्टैक Python प्रोजेक्ट्स पर सहयोग या भर्ती के लिए नीचे संदेश भेजें या सीधे ईमेल, लिंक्डइन और गिटहब के माध्यम से जुड़ें।",
      recruiterBadge: "सीधा रिक्रूटर संपर्क",
      copyEmail: "ईमेल कॉपी करें",
      emailCopied: "ईमेल कॉपी हो गया!",
      emailNow: "ईमेल भेजें",
      directChannels: "प्रत्यक्ष संपर्क माध्यम",
      officialEmail: "आधिकारिक ईमेल",
      phoneWhatsapp: "फ़ोन / व्हाट्सऐप",
      locationInst: "स्थान और संस्थान",
      officialResumeProfiles: "आधिकारिक रिज़्यूमे और प्रोफ़ाइल",
      downloadOfficialResume: "आधिकारिक रिज़्यूमे डाउनलोड करें (PDF)",
      sendMessageTitle: "संदेश भेजें",
      yourName: "आपका नाम",
      namePlaceholder: "रिक्रूटर या इंजीनियरिंग लीड",
      yourEmail: "आपका ईमेल",
      subject: "विषय",
      subjectPlaceholder: "इंटर्नशिप अवसर / प्रोजेक्ट पूछताछ",
      messageLabel: "संदेश",
      sendBtn: "संदेश भेजें",
      formNote:
        "आपका डिफ़ॉल्ट ईमेल क्लाइंट खोलने से पहले ईमेल और संदेश की जाँच करता है।",
    },
    footer: {
      role: "AI और डेटा साइंस छात्र",
      bio: "जयपुर इंजीनियरिंग कॉलेज एंड रिसर्च सेंटर (JECRC), जयपुर में आर्टिफिशियल इंटेलिजेंस और डेटा साइंस में B.Tech (CGPA: 8.54 / 10)। इंटेलिजेंट ML सिस्टम्स, Python बैकएंड और फुल-स्टैक एप्लिकेशन का निर्माण।",
      contactInfoTitle: "संपर्क जानकारी",
      emailLabel: "ईमेल पता",
      phoneLabel: "फ़ोन / व्हाट्सऐप",
      locationLabel: "स्थान",
      profilesTitle: "लिंक्डइन और गिटहब प्रोफ़ाइल",
      copy: "कॉपी",
      copied: "कॉपी हुआ",
      allRightsReserved: "सर्वाधिकार सुरक्षित।",
      backToTop: "ऊपर जाएँ",
    },
  },
};

export function getPortfolioTranslations(
  lang: PortfolioLanguage = "en"
): PortfolioTranslationBundle {
  return PORTFOLIO_TRANSLATIONS[lang] || PORTFOLIO_TRANSLATIONS.en;
}

