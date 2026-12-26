export const studioInfo = {
  name: "PERAMEDIA",
  foundedYear: "2021",
  tagline: "Independent digital product studio building practical software for ambitious businesses.",
  location: "Bengaluru, India",
  email: "peramidea0@gmail.com",
  // Official studio phone & WhatsApp number
  phone: "+91 88785 02349",
  github: "https://github.com",
  linkedin: "https://www.linkedin.com",
  availability: "Open for new projects · 2021",
  projectRepos: [
    { label: "FieldDesk (WES OneDesk)", url: "https://github.com/Naved20/wes-onedesk" },
    { label: "Presence (Face Flow Hub)", url: "https://github.com/hackerpsyco/face-flow-hub-95" },
    { label: "Enterprise RAG Assistant", url: "https://github.com/Piyush105454/Rag-agent" },
    { label: "Thanks Giving", url: "https://github.com/Naved20/Thanks-Giving" },
  ],
};

export const services = [
  ["01", "Custom web applications", "Purpose-built platforms that turn complicated workflows into clear, dependable products."],
  ["02", "Business dashboards", "See the numbers that matter and make your next move with confidence."],
  ["03", "Customer portals", "One thoughtful place for customers to manage their account, requests, and next steps."],
  ["04", "Booking & scheduling", "Make it easy to book, reschedule, and stay informed."],
  ["05", "E-commerce systems", "A more considered way to discover, buy, and come back for more."],
  ["06", "Business automation", "Connect your tools and give repetitive work back to your team."],
  ["07", "AI-powered tools", "Put useful intelligence inside the processes your business relies on."],
  ["08", "Custom AI chatbots", "24/7 website, WhatsApp, and Instagram chatbots that answer, qualify leads, and book calls."],
];

export const projects = [
  {
    number: "01",
    name: "FieldDesk",
    title: "FieldDesk – Enterprise HRMS & Operations Platform",
    category: "ENTERPRISE SAAS / HRMS / AI / OPERATIONS",
    filterGroup: ["Enterprise SaaS", "AI & Vision"],
    description:
      "An AI-powered enterprise HRMS bringing employee management, facial biometric attendance, payroll, leave workflows, task management, and institutional reporting into one workspace.",
    details: [
      "FieldDesk is a comprehensive HRMS and operations platform for World Education Services (WES) and educational institutions. It connects AI-powered facial attendance with automated shift and leave management, payroll, collaborative task workflows, academic reporting, and performance management.",
      "FaceHub combines TensorFlow.js and Face API for biometric attendance, with liveness detection, GPS geo-fencing, and kiosk authentication. Multi-institution access controls, real-time notifications, document management, and administrative workflows support day-to-day operations.",
    ],
    features: [
      "FaceHub facial recognition attendance and biometric enrollment",
      "Liveness detection, GPS geo-fencing, and kiosk OTP security",
      "Automated attendance, shift, and holiday management",
      "Leave workflows with automated balance policies",
      "Payroll processing and PDF payslip generation",
      "Kanban task boards, assignment groups, and peer reviews",
      "Teacher academic and operations reporting",
      "Performance appraisals and evaluations",
      "Centralized company document repository",
      "Multi-institution management and role-based access control",
      "Real-time push notifications",
      "Progressive Web App with offline support",
    ],
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "TensorFlow.js",
      "Face API",
      "Firebase Cloud Messaging",
      "Deno Edge Functions",
      "React Router",
      "TanStack Query",
      "Docker",
      "Workbox",
    ],
    tags: ["Enterprise SaaS", "HRMS", "AI", "Computer Vision", "Operations Management", "Full Stack"],
    type: "fielddesk",
    previewTitle: "FieldDesk",
    previewLabel: "ONE WORKSPACE. EVERY OPERATION.",
    liveDemo: "https://wes-onedesk.vercel.app/",
    source: "https://github.com/Naved20/wes-onedesk",
    flagship: true,
    impact: "Flagship multi-institution HRMS combining biometric AI attendance, payroll, tasks & offline PWA support.",
  },
  {
    number: "02",
    name: "Presence",
    title: "Presence – Face Attendance Platform",
    category: "AI / COMPUTER VISION / SAAS",
    filterGroup: ["AI & Vision", "Enterprise SaaS"],
    description:
      "An enterprise-grade, multi-tenant face recognition attendance platform for contactless employee check-ins and intelligent attendance analytics.",
    details: [
      "Presence automates employee attendance through webcam-based kiosk terminals, guided multi-angle face enrollment, and biometric identity matching.",
      "RetinaFace detects faces and ArcFace extracts 512-dimensional embeddings. The platform also brings together tenant-isolated data, secure authentication, employee management, and attendance monitoring.",
    ],
    features: [
      "Real-time face recognition attendance",
      "Contactless webcam-based kiosk check-ins",
      "Three-angle facial enrollment",
      "512-dimensional biometric embeddings",
      "Employee attendance management",
      "Present, Absent, and Late tracking",
      "Multi-tenant architecture",
      "Real-time analytics and audit logs",
      "JWT authentication and device API key verification",
    ],
    technologies: [
      "React 19",
      "TanStack Start",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Flask 3",
      "PostgreSQL",
      "Neon",
      "RetinaFace",
      "ArcFace",
      "Recharts",
    ],
    tags: ["AI", "Computer Vision", "SaaS", "Full Stack"],
    type: "presence",
    previewTitle: "Presence",
    previewLabel: "ATTENDANCE, WITHOUT THE WAIT",
    liveDemo: "https://face-flow-hub-95.vercel.app/",
    source: "https://github.com/hackerpsyco/face-flow-hub-95",
    impact: "Contactless multi-tenant kiosk attendance powered by 512-D RetinaFace + ArcFace embeddings.",
  },
  {
    number: "03",
    name: "Enterprise RAG Knowledge Assistant",
    title: "Enterprise RAG Knowledge Assistant",
    category: "AI / RAG / ENTERPRISE SAAS",
    filterGroup: ["AI & Vision", "Enterprise SaaS"],
    description:
      "An AI-powered knowledge assistant for document uploads, semantic search, and contextual answers with source citations.",
    details: [
      "This Retrieval-Augmented Generation system turns organizational documents into a searchable knowledge base. Documents are parsed, chunked, embedded, and stored in PostgreSQL with pgvector.",
      "For each question, semantic retrieval, query rewriting, and cross-encoder reranking identify relevant context. LangGraph orchestrates the pipeline, and Groq-powered inference generates cited responses. Role-Based Access Control protects document access.",
    ],
    features: [
      "PDF, PPTX, TXT, and Markdown document uploads",
      "Automated document parsing and ingestion",
      "Text chunking and vector embeddings",
      "Semantic search using pgvector",
      "Two-stage retrieval and reranking",
      "LangGraph-based RAG orchestration",
      "Contextual AI conversations with clickable citations",
      "Confidence scoring and hallucination guardrails",
      "Role-Based Access Control (RBAC)",
      "Real-time response streaming using SSE",
      "Secure document access isolation",
    ],
    technologies: [
      "Next.js 14",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "pgvector",
      "SQLAlchemy",
      "LangGraph",
      "BAAI/bge-small-en-v1.5",
      "BAAI/bge-reranker-base",
      "Groq",
      "Docker",
      "AWS",
    ],
    tags: ["AI", "RAG", "Generative AI", "Enterprise SaaS", "NLP"],
    type: "rag",
    previewTitle: "Knowledge, connected.",
    previewLabel: "ASK YOUR DOCUMENTS",
    liveDemo: "http://98.93.71.36:3000/chat",
    source: "https://github.com/Piyush105454/Rag-agent",
    impact: "Two-stage RAG pipeline with clickable citations, RBAC isolation, and streaming SSE inference.",
  },
  {
    number: "04",
    name: "NEURALIB",
    title: "NEURALIB – Digital Book Library",
    category: "WEB APPLICATION / DIGITAL LIBRARY / AI",
    filterGroup: ["Web Apps", "AI & Vision"],
    description:
      "A digital book library for organizing, discovering, and managing personal collections, with AI-powered book cover scanning.",
    details: [
      "NEURALIB makes personal book collection management simple with a centralized digital bookshelf, book discovery, and reading progress tracking.",
      "Users can search by title, author, ISBN, or topic, organize their collection, and use NEURALIB Vision AI to identify books from their covers.",
    ],
    features: [
      "Personal digital bookshelf",
      "Search by title, author, ISBN, and topic",
      "Book ownership management",
      "Add books to a personal library",
      "AI-powered book cover scanning",
      "Reading status management",
      "Reading categories and labels",
      "Grid and list viewing options",
      "Clean and intuitive library interface",
    ],
    technologies: [],
    tags: ["Web Application", "Digital Library", "AI", "UI/UX"],
    type: "neuralib",
    previewTitle: "A library of your own.",
    previewLabel: "YOUR BOOKS, IN ONE PLACE",
    liveDemo: "https://pixel-perfect-replica-opal-nu.vercel.app/",
    sourceUnavailable: true,
    impact: "Centralized personal reading workspace with AI cover recognition and clean discovery.",
  },
  {
    number: "05",
    name: "Thanks Giving",
    title: "Thanks Giving – Role-Based Zakat & Direct Giving Platform",
    category: "SOCIAL IMPACT / ZAKAT / DIRECT GIVING",
    filterGroup: ["Social Impact", "Web Apps"],
    description:
      "A role-based giving platform connecting donors with verified recipients through private profiles, direct donation commitments, and offline payment confirmations.",
    details: [
      "Thanks Giving connects givers with recipients whose profiles and support requests can be reviewed by verifiers. Recipient identity and sensitive information stay private while public directory views provide a privacy-aware way to discover cases.",
      "Givers can commit Zakat, Sadaqah, or Lillah through offline payment methods, with confirmation workflows for both giver and recipient. Administrators can manage users, cases, and activity while protected documents are delivered through authorized, signed Cloudinary requests.",
    ],
    features: [
      "Separate Giver, Taker, Verifier, and Admin experiences",
      "Recipient profiles and requests with verification states",
      "Privacy-aware public recipient directory",
      "Direct Zakat, Sadaqah, and Lillah commitments",
      "Offline payment and giver/recipient confirmation workflows",
      "Protected document upload and authorized viewing",
      "Role-specific dashboards and administration tools",
      "English, Hindi, Urdu, and Arabic with RTL support",
      "Responsive layouts for mobile, tablet, and desktop",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS 4",
      "Supabase Auth",
      "PostgreSQL",
      "Row-Level Security",
      "Cloudinary",
    ],
    tags: ["Social Impact", "FinTech", "Role-Based Access", "Full Stack"],
    type: "thanks-giving",
    previewTitle: "Thanks Giving",
    previewLabel: "GIVING, WITH TRUST",
    liveDemo: "https://thanks-giving.vercel.app/",
    source: "https://github.com/Naved20/Thanks-Giving",
    impact: "Privacy-first 4-role platform supporting English, Hindi, Urdu & Arabic with full RTL.",
  },
  {
    number: "06",
    name: "Pawty",
    title: "Pawty – Pet Dating App & Playful Social PWA",
    category: "PET DATING / ABSURD CONCEPT / PWA / WEBRTC",
    filterGroup: ["Web Apps", "Social Impact"],
    description:
      "Built on a delightfully absurd idea: a full-blown dating app for pets and their owners — blending Tinder-style swipe matching and Compatibility % court verdicts with an Instagram-style feed, stories, events, and WebRTC calling.",
    details: [
      "Pawty takes an intentionally absurd premise—dating for pets—and builds it with full production craft: Tinder-style swipe discovery, Compatibility % & Court Verdicts, Super Paw / Save, and a weekly Red Flag Leaderboard of the most chaotic pets.",
      "Around the dating core, it features a priority Home Feed with double-tap pet sounds, 24-hour photo stories, multi-pet Instagram-style profiles with shareable cards, DMs with playdate invites, a Pawty Events board, Leaflet map spots for pet-friendly cafes, and free peer-to-peer WebRTC voice and video calls.",
    ],
    features: [
      "Pet dating swipe discovery with Compatibility % & Court Verdict",
      "Weekly Red Flag Leaderboard for the most chaotic pets",
      "Priority Home Feed, double-tap pet sounds & 24-hr stories",
      "Instagram-style multi-pet profiles & downloadable share cards",
      "DMs with playdate invites, story replies & post-date vibe reviews",
      "Peer-to-peer WebRTC voice & video calling with draggable PiP",
      "Pawty Events board & Leaflet map for pet-friendly parks/cafes",
      "Google OAuth, Gmail SMTP OTP reset & installable PWA support",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS 4",
      "MongoDB",
      "NextAuth v5",
      "WebRTC",
      "Cloudinary",
      "Leaflet",
      "Nodemailer",
      "lucide-react",
    ],
    tags: ["Pet Dating", "Absurd Idea", "PWA", "WebRTC", "Full Stack"],
    type: "pawty",
    previewTitle: "Pawty",
    previewLabel: "A DATING APP. FOR PETS.",
    liveDemo: "https://mayhem-gold.vercel.app/",
    sourceUnavailable: true,
    impact: "An absurd idea turned real: full-stack pet dating PWA with swipe compatibility, Red Flag leaderboard & WebRTC calls.",
  },
];

export const steps = [
  ["01", "Discover", "Understand your business, users, and the work getting in the way."],
  ["02", "Design", "Shape the right problem into a product experience people can move through."],
  ["03", "Build", "Develop, test, and refine alongside the people who will use the software."],
  ["04", "Launch", "Put it to work, help your team get comfortable, and keep improving."],
];

export const problems = [
  ["Manual booking", "Online booking"],
  ["Spreadsheets", "Business dashboard"],
  ["Phone calls", "Customer portal"],
  ["Repetitive work", "Automation"],
  ["Disconnected tools", "One connected system"],
];

export const studioTimeline = [
  {
    phase: "2021 · DAY 01",
    title: "Peramedia is born",
    summary:
      "Started with a simple belief: growing businesses deserve custom, reliable software without agency bloat, confusing jargon, or rigid templates.",
  },
  {
    phase: "SHIP 01 · FLAGSHIP",
    title: "FieldDesk HRMS & FaceHub",
    summary:
      "Delivered an enterprise operations platform for World Education Services (WES) and educational institutions — uniting biometric attendance, payroll, tasks, and offline PWA support.",
  },
  {
    phase: "SHIP 02 · AI & VISION",
    title: "Presence Attendance SaaS",
    summary:
      "Engineered a multi-tenant contactless face recognition terminal using RetinaFace, ArcFace 512-D embeddings, and real-time audit analytics.",
  },
  {
    phase: "SHIP 03 · GEN AI",
    title: "Enterprise RAG Assistant",
    summary:
      "Built a secure two-stage Retrieval-Augmented Generation knowledge base with LangGraph, pgvector, RBAC isolation, and clickable source citations.",
  },
  {
    phase: "SHIP 04 · CONSUMER WEB",
    title: "NEURALIB Digital Library",
    summary:
      "Crafted a personal digital bookshelf with search by title, author, or ISBN, reading tracking, and NEURALIB Vision AI cover scanning.",
  },
  {
    phase: "SHIP 05 · SOCIAL IMPACT",
    title: "Thanks Giving Platform",
    summary:
      "Launched a privacy-first Zakat, Sadaqah, and Lillah direct-giving platform with 4 role-specific dashboards and English, Hindi, Urdu, and Arabic RTL support.",
  },
  {
    phase: "SHIP 06 · PET DATING & PWA",
    title: "Pawty — Pet Dating App",
    summary:
      "Turned an intentionally absurd idea—a dating app for pets—into a full-stack PWA with swipe compatibility verdicts, a Red Flag leaderboard, Instagram-style stories, Leaflet spots, and peer-to-peer WebRTC calling.",
  },
];

export const principles = [
  {
    num: "01",
    lead: "Practical over flashy.",
    detail: "Every line of code, animation, and database table exists to remove friction from a real team's day.",
  },
  {
    num: "02",
    lead: "Real users over screenshots.",
    detail: "We design for messy real-world workflows — offline schools, kiosk terminals, RTL languages, and role-based security.",
  },
  {
    num: "03",
    lead: "Small team, high velocity.",
    detail: "You talk directly to the engineers and designers shipping your product — no layers, no black box, no big reveal.",
  },
  {
    num: "04",
    lead: "Built to evolve.",
    detail: "Clean architectures on PostgreSQL, React, Next.js, and Python so your software keeps scaling after launch day.",
  },
];

export const techCategories = [
  {
    label: "Frontend & UI",
    items: ["React 18", "React 19", "Next.js 14", "Next.js 16", "TypeScript", "Vite", "TanStack Start", "TanStack Query", "React Router", "Tailwind CSS", "Tailwind CSS 4", "Recharts", "Workbox", "Leaflet", "lucide-react"],
  },
  {
    label: "Backend & Data",
    items: ["Python", "FastAPI", "Flask 3", "Supabase", "Supabase Auth", "PostgreSQL", "pgvector", "Neon", "MongoDB", "NextAuth v5", "WebRTC", "Nodemailer", "Row-Level Security", "SQLAlchemy", "Deno Edge Functions", "Firebase Cloud Messaging"],
  },
  {
    label: "AI & Computer Vision",
    items: ["TensorFlow.js", "Face API", "RetinaFace", "ArcFace", "LangGraph", "BAAI/bge-small-en-v1.5", "BAAI/bge-reranker-base", "Groq"],
  },
  {
    label: "Cloud & Delivery",
    items: ["Docker", "AWS", "Cloudinary"],
  },
];

export const allUniqueTechCount = new Set(
  projects.flatMap((p) => p.technologies)
).size;

export const studioServicesCatalog = [
  {
    number: "01",
    id: "web-dev",
    category: "Web & 3D",
    title: "Custom Web Development",
    tagline: "Fast, scalable web apps, SaaS platforms & portals built from scratch.",
    description:
      "We engineer production-grade websites, multi-tenant SaaS products, booking engines, e-commerce storefronts, and internal dashboards tailored around your exact business logic.",
    deliverables: [
      "Next.js & React full-stack web apps",
      "Role-based admin & customer portals",
      "High-converting landing pages & SEO",
      "PostgreSQL, Supabase & secure APIs",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    turnaround: "2–6 Weeks",
    metric: "99+ Lighthouse Speed",
  },
  {
    number: "02",
    id: "3d-motion",
    category: "Web & 3D",
    title: "3D Studio & Spatial Motion",
    tagline: "Interactive 3D scenes, particle physics, scroll choreography & studio audio.",
    description:
      "Stand out from flat templates. As a 3D digital studio, we craft immersive spatial fly-throughs, interactive 3D product cards, liquid cursors, particle disintegration, and sound-reactive UI.",
    deliverables: [
      "3D page fly-through & parallax depth",
      "Interactive 3D product & art showcases",
      "Custom shaders, particles & genie scroll",
      "Tactile Web Audio motion feedback",
    ],
    stack: ["Canvas 3D", "CSS 3D", "SVG Filters", "Web Audio API", "60fps RAF"],
    turnaround: "1–3 Weeks",
    metric: "60fps Fluid Motion",
  },
  {
    number: "03",
    id: "whatsapp",
    category: "WhatsApp & Automation",
    title: "WhatsApp Business Automation",
    tagline: "Turn WhatsApp into an automated 24/7 booking, sales & support engine.",
    description:
      "Connect the official WhatsApp Business Cloud API directly to your website, inventory, and calendar so leads get instant replies, invoices, reminders, and human handoff when needed.",
    deliverables: [
      "Automated lead capture & qualification",
      "Appointment booking & order tracking",
      "Instant PDF quotes, receipts & alerts",
      "CRM, Google Sheets & webhook sync",
    ],
    stack: ["WhatsApp Cloud API", "Node.js", "Webhooks", "Supabase", "FastAPI"],
    turnaround: "1–2 Weeks",
    metric: "24/7 Instant Reply",
  },
  {
    number: "04",
    id: "instagram",
    category: "Social & Growth",
    title: "Instagram Growth & DM Systems",
    tagline: "Scroll-stopping 3D motion visuals paired with automated DM lead funnels.",
    description:
      "We combine high-craft brand visuals, animated reels/launch assets, and Instagram DM automation so every comment, story reply, or ad click flows straight into qualified conversations.",
    deliverables: [
      "Comment & Story-reply DM triggers",
      "3D motion launch reels & brand kits",
      "Link-in-bio microsites & lead capture",
      "Creator & campaign analytics tracking",
    ],
    stack: ["Instagram Graph API", "3D Motion", "Next.js", "Automated Funnels"],
    turnaround: "1–3 Weeks",
    metric: "3× Faster Lead Capture",
  },
  {
    number: "05",
    id: "automation",
    category: "WhatsApp & Automation",
    title: "End-to-End Business Automation",
    tagline: "Connect spreadsheets, payments, emails & ops into one hands-free pipeline.",
    description:
      "Eliminate copy-paste busywork across your team. We wire together forms, billing, payroll, notifications, and reporting so repetitive tasks happen reliably in the background.",
    deliverables: [
      "Automated invoicing & PDF generation",
      "Multi-channel email & push alerts",
      "Inventory, shift & attendance sync",
      "Custom API bridges & cron pipelines",
    ],
    stack: ["Edge Functions", "Python", "REST / Webhooks", "PostgreSQL"],
    turnaround: "1–3 Weeks",
    metric: "15+ Hrs Saved / Week",
  },
  {
    number: "06",
    id: "ai-systems",
    category: "AI Systems",
    title: "Applied AI & Vision Systems",
    tagline: "RAG knowledge assistants, biometric vision & intelligent workflow agents.",
    description:
      "Put practical AI inside the tools your team actually uses — from document search with source citations to contactless facial attendance and automated cover/image recognition.",
    deliverables: [
      "Enterprise RAG chat with citations",
      "Facial biometric & vision pipelines",
      "AI lead scoring & smart triage",
      "Role-based data isolation & guardrails",
    ],
    stack: ["LangGraph", "pgvector", "TensorFlow.js", "RetinaFace", "Groq"],
    turnaround: "3–6 Weeks",
    metric: "Verified Citations",
  },
  {
    number: "07",
    id: "ui-ux",
    category: "Web & 3D",
    title: "Brand Systems & UI/UX Design",
    tagline: "Sharp editorial interfaces, design systems & interactive prototypes.",
    description:
      "Every product we build starts with clarity. We craft cohesive typography, color systems, responsive layouts, and micro-interactions that feel effortless on desktop and mobile.",
    deliverables: [
      "Complete design system & tokens",
      "Mobile-first responsive interfaces",
      "Interactive clickable prototypes",
      "Accessibility & RTL language support",
    ],
    stack: ["Design Tokens", "CSS Architecture", "RTL Systems", "Prototyping"],
    turnaround: "1–2 Weeks",
    metric: "Pixel-True Delivery",
  },
  {
    number: "08",
    id: "chatbots",
    category: "AI Systems",
    title: "Custom Chatbots & AI Agents",
    tagline: "Smart conversational bots for websites, WhatsApp & Instagram that convert 24/7.",
    description:
      "We design and train custom chatbots tailored to your business — answering customer questions from your docs, qualifying leads, booking appointments, and handing off to humans smoothly.",
    deliverables: [
      "Website AI chat widgets & lead capture",
      "WhatsApp & Instagram DM conversational bots",
      "Knowledge-base (RAG) trained support agents",
      "CRM sync, booking & human handoff triggers",
    ],
    stack: ["Next.js", "LangGraph", "WhatsApp Cloud API", "Groq", "pgvector"],
    turnaround: "1–3 Weeks",
    metric: "24/7 Instant Support",
  },
];

export const automationFlows = [
  {
    id: "insta-to-whatsapp",
    badge: "FLOW 01 · SOCIAL TO SALES",
    title: "Instagram Reel → Auto DM → WhatsApp Booking",
    summary:
      "A prospect comments or replies on your Instagram Reel. Within seconds, an automated DM sends your interactive microsite, captures their details, and confirms their slot on WhatsApp.",
    nodes: [
      { step: "01", channel: "INSTAGRAM", action: "User comments 'DEMO' on Reel or Story" },
      { step: "02", channel: "AUTO DM", action: "Instant branded reply + quick-pick link" },
      { step: "03", channel: "WHATSAPP", action: "Calendar slot confirmed + reminder queued" },
      { step: "04", channel: "DASHBOARD", action: "Lead synced to Peramedia CRM & team notified" },
    ],
  },
  {
    id: "web-to-ops",
    badge: "FLOW 02 · WEB TO OPERATIONS",
    title: "3D Website Inquiry → AI Triage → Instant Proposal",
    summary:
      "When a client submits a project on your custom web app, AI summarizes the scope, generates a PDF brief, notifies your team on WhatsApp, and sends a branded confirmation email.",
    nodes: [
      { step: "01", channel: "3D WEB APP", action: "Client picks scope & submits inquiry" },
      { step: "02", channel: "AI TRIAGE", action: "Scope tagged, estimated & summarized" },
      { step: "03", channel: "WHATSAPP ALERT", action: "Founder gets instant summary on phone" },
      { step: "04", channel: "CLIENT EMAIL", action: "Branded confirmation + next-steps sent" },
    ],
  },
  {
    id: "ecommerce-sync",
    badge: "FLOW 03 · COMMERCE & SUPPORT",
    title: "Storefront Order → WhatsApp Updates → Repeat Buy",
    summary:
      "Every online order automatically triggers WhatsApp order confirmations, live dispatch tracking, invoice PDFs, and smart post-delivery feedback prompts.",
    nodes: [
      { step: "01", channel: "STOREFRONT", action: "Order placed via custom checkout" },
      { step: "02", channel: "WHATSAPP", action: "Order receipt & invoice PDF delivered" },
      { step: "03", channel: "LOGISTICS", action: "Dispatch & tracking updates pushed live" },
      { step: "04", channel: "RETENTION", action: "Automated reorder & review follow-up" },
    ],
  },
];

