"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import FlyThrough3D from "@/components/FlyThrough3D";
import GenieScroll from "@/components/GenieScroll";
import HomeSectionDock from "@/components/HomeSectionDock";
import LiquidCursor from "@/components/LiquidCursor";
import ParticleDisintegration from "@/components/ParticleDisintegration";
import SoundEngine from "@/components/SoundEngine";
import { Arrow, Footer, Navbar } from "@/components/SiteChrome";

const services = [
  ["01", "Custom web applications", "Purpose-built platforms that turn complicated workflows into clear, dependable products."],
  ["02", "Business dashboards", "See the numbers that matter and make your next move with confidence."],
  ["03", "Customer portals", "One thoughtful place for customers to manage their account, requests, and next steps."],
  ["04", "Booking & scheduling", "Make it easy to book, reschedule, and stay informed."],
  ["05", "E-commerce systems", "A more considered way to discover, buy, and come back for more."],
  ["06", "Business automation", "Connect your tools and give repetitive work back to your team."],
  ["07", "AI-powered tools", "Put useful intelligence inside the processes your business relies on."],
];
const projects = [
  {
    number: "01",
    name: "FieldDesk",
    title: "FieldDesk – Enterprise HRMS & Operations Platform",
    category: "ENTERPRISE SAAS / HRMS / AI / OPERATIONS",
    description: "An AI-powered enterprise HRMS bringing employee management, facial biometric attendance, payroll, leave workflows, task management, and institutional reporting into one workspace.",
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
    technologies: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "TensorFlow.js", "Face API", "Firebase Cloud Messaging", "Deno Edge Functions", "React Router", "TanStack Query", "Docker", "Workbox"],
    tags: ["Enterprise SaaS", "HRMS", "AI", "Computer Vision", "Operations Management", "Full Stack"],
    type: "fielddesk",
    previewTitle: "FieldDesk",
    previewLabel: "ONE WORKSPACE. EVERY OPERATION.",
    liveDemo: "https://wes-onedesk.vercel.app/",
    source: "https://github.com/Naved20/wes-onedesk",
    flagship: true,
  },
  {
    number: "02",
    name: "Presence",
    title: "Presence – Face Attendance Platform",
    category: "AI / COMPUTER VISION / SAAS",
    description: "An enterprise-grade, multi-tenant face recognition attendance platform for contactless employee check-ins and intelligent attendance analytics.",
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
    technologies: ["React 19", "TanStack Start", "TypeScript", "Tailwind CSS", "Python", "Flask 3", "PostgreSQL", "Neon", "RetinaFace", "ArcFace", "Recharts"],
    tags: ["AI", "Computer Vision", "SaaS", "Full Stack"],
    type: "presence",
    previewTitle: "Presence",
    previewLabel: "ATTENDANCE, WITHOUT THE WAIT",
    liveDemo: "https://face-flow-hub-95.vercel.app/",
    source: "https://github.com/hackerpsyco/face-flow-hub-95",
  },
  {
    number: "03",
    name: "Enterprise RAG Knowledge Assistant",
    category: "AI / RAG / ENTERPRISE SAAS",
    description: "An AI-powered knowledge assistant for document uploads, semantic search, and contextual answers with source citations.",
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
    technologies: ["Next.js 14", "FastAPI", "Python", "PostgreSQL", "pgvector", "SQLAlchemy", "LangGraph", "BAAI/bge-small-en-v1.5", "BAAI/bge-reranker-base", "Groq", "Docker", "AWS"],
    tags: ["AI", "RAG", "Generative AI", "Enterprise SaaS", "NLP"],
    type: "rag",
    previewTitle: "Knowledge, connected.",
    previewLabel: "ASK YOUR DOCUMENTS",
    liveDemo: "http://98.93.71.36:3000/chat",
    source: "https://github.com/Piyush105454/Rag-agent",
  },
  {
    number: "04",
    name: "NEURALIB",
    title: "NEURALIB – Digital Book Library",
    category: "WEB APPLICATION / DIGITAL LIBRARY / AI",
    description: "A digital book library for organizing, discovering, and managing personal collections, with AI-powered book cover scanning.",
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
  },
  {
    number: "05",
    name: "Thanks Giving",
    title: "Thanks Giving – Role-Based Zakat & Direct Giving Platform",
    category: "SOCIAL IMPACT / ZAKAT / DIRECT GIVING",
    description: "A role-based giving platform connecting donors with verified recipients through private profiles, direct donation commitments, and offline payment confirmations.",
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
    technologies: ["Next.js 16", "React 19", "Tailwind CSS 4", "Supabase Auth", "PostgreSQL", "Row-Level Security", "Cloudinary"],
    tags: ["Social Impact", "FinTech", "Role-Based Access", "Full Stack"],
    type: "thanks-giving",
    previewTitle: "Thanks Giving",
    previewLabel: "GIVING, WITH TRUST",
    liveDemo: "https://thanks-giving.vercel.app/",
    source: "https://github.com/Naved20/Thanks-Giving",
  },
  {
    number: "06",
    name: "Pawty",
    title: "Pawty – Pet Dating App & Playful Social PWA",
    category: "PET DATING / ABSURD CONCEPT / PWA / WEBRTC",
    description: "Built on a delightfully absurd idea: a full-blown dating app for pets and their owners — blending Tinder-style swipe matching and Compatibility % court verdicts with an Instagram-style feed, stories, events, and WebRTC calling.",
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
    technologies: ["Next.js 16", "React 19", "Tailwind CSS 4", "MongoDB", "NextAuth v5", "WebRTC", "Cloudinary", "Leaflet", "Nodemailer", "lucide-react"],
    tags: ["Pet Dating", "Absurd Idea", "PWA", "WebRTC", "Full Stack"],
    type: "pawty",
    previewTitle: "Pawty",
    previewLabel: "A DATING APP. FOR PETS.",
    liveDemo: "https://mayhem-gold.vercel.app/",
    sourceUnavailable: true,
  },
];
const projectCount = String(projects.length).padStart(2, "0");
const steps = [
  ["01", "Discover", "Understand your business, users, and the work getting in the way."],
  ["02", "Design", "Shape the right problem into a product experience people can move through."],
  ["03", "Build", "Develop, test, and refine alongside the people who will use the software."],
  ["04", "Launch", "Put it to work, help your team get comfortable, and keep improving."],
];
const problems = [["Manual booking", "Online booking"], ["Spreadsheets", "Business dashboard"], ["Phone calls", "Customer portal"], ["Repetitive work", "Automation"], ["Disconnected tools", "One connected system"]];

function Reveal({ children, className = "" }) {
  return <div className={`reveal ${className}`}>{children}</div>
    ;
}

function InterfaceArt({ type, compact = false }) {
  const heading = type === "clinicos" ? "Good morning, Maya" : type === "stockpilot" ? "Your business, at a glance" : type === "fielddesk" ? "Monday, 14 September" : "Your day, in motion";
  const metric = type === "stockpilot" ? "$24,680" : type === "clinicos" ? "18" : "24";
  return <div className={`interface-art art-${type}${compact ? " art-compact" : ""}`} aria-hidden="true">
    <div className="art-window">
      <div className="art-sidebar">
        <Image src="/logo-mark.png" alt="" className="art-brand-logo" width={16} height={20} />
        <i />
        <i />
        <i />
        <i />
        <span className="art-avatar">A</span>
      </div>
      <div className="art-main">
        <div className="art-topline">
          <span className="art-kicker">OVERVIEW / 2021</span>
          <span className="art-dots">•••</span>
        </div>
        <div className="art-heading">{heading}</div>
        <div className="art-stat-row">
          <div className="art-stat">
            <small>{type === "stockpilot" ? "NET SALES" : "OPEN JOBS"}</small>
            <strong>{metric}</strong>
            <em>↗ 12.8%</em>
          </div>
          <div className="art-stat">
            <small>COMPLETED</small>
            <strong>86%</strong>
            <em>↗ 8.2%</em>
          </div>
          <div className="art-stat art-stat-muted">
            <small>ON TRACK</small>
            <strong>94%</strong>
            <em>THIS MONTH</em>
          </div>
        </div>
        <div className="art-chart">
          <div className="chart-label">
            <span>Performance</span>
            <span>Last 30 days⌄</span>
          </div>
          <div className="chart-lines">
            <i />
            <i />
            <i />
            <i />
            <b />
          </div>
          <div className="chart-axis">
            <span>01 SEP</span>
            <span>08 SEP</span>
            <span>15 SEP</span>
            <span>22 SEP</span>
            <span>30 SEP</span>
          </div>
        </div>
        <div className="art-bottom-row">
          <span>
            <i />{type === "clinicos" ? "Upcoming appointments" : "Recent activity"}</span>
          <span>View all <Arrow diagonal />
          </span>
        </div>
      </div>
    </div>
    <div className="art-float art-float-top">
      <span className="float-icon">↗</span>
      <span>
        <small>THIS MONTH</small>
        <strong>+18.4%</strong>
      </span>
    </div>
    <div className="art-float art-float-bottom">
      <span className="float-check">✓</span>
      <span>
        <small>ALL SYSTEMS</small>
        <strong>Looking good</strong>
      </span>
    </div>
  </div>
    ;
}

function Hero() {
  return <section className="hero" id="top">
    <div className="hero-backdrop" aria-hidden="true">
      <div className="hero-backdrop-art">
        <Image src="/hero-art.png" alt="" fill priority quality={90} className="hero-backdrop-photo" sizes="(max-width: 760px) 100vw, 75vw" />
      </div>
      <div className="hero-backdrop-gradient" />
    </div>
    <div className="section-wrap hero-inner">
      <div className="hero-copy">
        <Reveal>
          <p className="eyebrow">
            <span className="status-dot" /> SOFTWARE STUDIO </p>
        </Reveal>
        <Reveal className="hero-title-reveal">
          <h1>We build software<br />that moves business<span className="hero-period">.</span>
          </h1>
        </Reveal>
        <div className="hero-bottom">
          <Reveal>
            <p className="hero-description">Custom digital products for businesses ready to leave spreadsheets, manual work, and off-the-shelf tools behind.</p>
          </Reveal>
          <Reveal>
            <div className="hero-actions">
              <Link className="button button-dark" href="/contact">Start a project <Arrow diagonal />
              </Link>
              <a className="text-link" href="#work">Explore our work <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="hero-art-indicator" aria-hidden="true">
        <span>01</span>
        <span className="indicator-line" />
        <span>04</span>
        <span className="indicator-arrows">
          <span>↑</span>
          <span>↓</span>
        </span>
      </div>
      <div className="hero-index">
        <span>INDEPENDENT DIGITAL PRODUCT STUDIO</span>
        <span>WORKING ACROSS THE INDIA <i>↓</i>
        </span>
      </div>
    </div>
  </section>
    ;
}

function Marquee() {
  const words = ["CUSTOM SOFTWARE", "WEB APPLICATIONS", "AUTOMATION", "AI", "DIGITAL PRODUCTS"];
  return <div className="marquee" aria-label="Custom software, web applications, automation, AI, digital products">
    <div className="marquee-track" aria-hidden="true">{[0, 1, 2, 3].map((copy) => <div className="marquee-group" key={copy}>{words.map((word, index) => <span key={`${copy}-${word}`}>{word}<b>{index === words.length - 1 ? "✳" : "·"}</b>
    </span>
    )}</div>
    )}</div>
  </div>
    ;
}

function Introduction() {
  return <section className="intro section-wrap" id="intro-section">

    <div className="intro-grid">
      <Reveal>
        <h2>Your business has a problem.<br />
          <span>We build the software that solves it.</span>
        </h2>
      </Reveal>
      <Reveal>
        <div className="intro-aside">
          <span className="crosshair">✳</span>
          <p>Peramedia works with growing businesses to turn operational problems into simple, scalable digital products.</p>
          <Link className="text-link" href="/contact">Tell us what needs to work better <Arrow />
          </Link>
        </div>
      </Reveal>
    </div>
    <div className="intro-foot">
      <span>STRATEGY <b>+</b> DESIGN <b>+</b> ENGINEERING</span>
      <span>BUILT FOR THE WAY YOU WORK</span>
    </div>
  </section>
    ;
}

function Services() {
  const [active, setActive] = useState(0);
  const handleActivate = (index) => {
    if (index !== active) {
      setActive(index);
      window.dispatchEvent(
        new CustomEvent("peramedia:disintegrate", {
          detail: { selector: ".service-preview" },
        })
      );
    }
  };
  const previewType = active === 3 ? "clinicos" : active === 4 ? "stockpilot" : active === 5 ? "fielddesk" : "serviceflow";
  return <section className="services section-wrap" id="services">
    <div className="section-heading">
      <Reveal>
        <h2>What we<br />
          <span>build.</span>
        </h2>
      </Reveal>
      <Reveal>

      </Reveal>
      <Reveal>
        <p className="section-note">The right digital tools can change the way a business runs. Here are a few ways we can help.</p>
      </Reveal>
    </div>
    <div className="services-layout">
      <div className="service-list">{services.map(([number, name, description], index) => <Link className={`service-row${active === index ? " is-active" : ""}`} href="/services" key={number} onMouseEnter={() => handleActivate(index)} onFocus={() => handleActivate(index)}>
        <span className="service-number">{number}</span>
        <span className="service-main">
          <strong>{name}</strong>
          <span>{description}</span>
        </span>
        <span className="service-arrow">
          <Arrow diagonal />
        </span>
      </Link>
      )}</div>
      <div className="service-preview">
        <div className="preview-top">
          <span>PERAMEDIA / CAPABILITIES</span>
          <span>0{active + 1} — 0{services.length}</span>
        </div>
        <InterfaceArt type={previewType} compact />
        <div className="preview-caption">
          <span>MADE AROUND YOUR BUSINESS</span>
          <span>↗</span>
        </div>
      </div>
    </div>
  </section>
    ;
}

function ProjectArt({ project, showLive = false, onToggleLive }) {
  const canEmbed = Boolean(project.liveDemo && project.liveDemo.startsWith("https://"));

  if (showLive && canEmbed) {
    return <div className={`project-visual project-visual-live project-${project.type}`} aria-label={`${project.name} live website preview`}>
      <div className="project-visual-top">
        <span>
          <i /> LIVE WEBSITE PREVIEW</span>
        <button type="button" className="project-preview-toggle is-active" onClick={onToggleLive}>
          CLOSE PREVIEW ×
        </button>
      </div>
      <div className="project-live-frame-wrap">
        <iframe
          src={project.liveDemo}
          title={`${project.name} live website preview`}
          className="project-live-frame"
          loading="lazy"
        />
      </div>
      <div className="project-visual-index">
        <span>INTERACTIVE EMBED</span>
        <span>{project.number} — {projectCount}</span>
      </div>
    </div>;
  }

  if (project.previewTitle) {
    return <div className={`project-visual project-visual-branded project-${project.type}`} aria-label={`${project.name} branded project preview`}>
      <div className="project-visual-top">
        <span>
          <i /> PERAMEDIA / PROJECT PREVIEW</span>
        {canEmbed
          ? <button type="button" className="project-preview-toggle" onClick={(e) => { e.stopPropagation(); onToggleLive?.(); }}>
            PREVIEW SITE ↗
          </button>
          : <span>{project.number} — {projectCount}</span>
        }
      </div>
      <div className={`project-preview project-preview-${project.type}`} aria-hidden="true">
        <span className="project-preview-sheen" />
        <span className="project-preview-label">{project.previewLabel}</span>
        <div className="project-preview-symbol">
          <i />
          <i />
          <i />
        </div>
        <strong>{project.previewTitle}</strong>
        <span className="project-preview-chip">{project.tags[0]} · LIVE</span>
        <span className="project-preview-caption">A BRANDED PREVIEW · NOT A PRODUCT SCREENSHOT</span>
      </div>
      <div className="project-visual-index">
        <span>VISUAL PREVIEW</span>
        <span>2021</span>
      </div>
    </div>
      ;
  }
  return <div className={`project-visual project-${project.type}`}>
    <div className="project-visual-top">
      <span>
        <i /> PERAMEDIA / FIELD NOTES</span>
      <span>{project.number} — 04</span>
    </div>
    <InterfaceArt type={project.type} />
    <div className="project-visual-index">
      <span>PRODUCT SYSTEMS</span>
      <span>2021</span>
    </div>
  </div>
    ;
}

function FeaturedProject({ project, index }) {
  const [showLive, setShowLive] = useState(true);
  const canEmbed = Boolean(project.liveDemo && project.liveDemo.startsWith("https://"));

  return <article className={`project-card project-card-${index + 1} project-card-featured${project.flagship ? " project-card-flagship" : ""}`} key={project.name}>
    <ProjectArt project={project} showLive={showLive} onToggleLive={() => setShowLive((v) => !v)} />
    <div className="project-info">
      <div>
        <p className="project-category">{project.number} <i>·</i>
          {project.category}</p>
        <h3>{project.title || project.name}</h3>
        <p className="project-description">{project.description}</p>
        {project.flagship && <span className="project-flagship-label">PERAMEDIA FLAGSHIP PROJECT</span>
        }
      </div>
      <a className="project-open" href={project.liveDemo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live demo`}>
        <Arrow diagonal />
      </a>
      <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>
      )}</div>
    </div>
    <div className="project-actions">
      <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">Live demo <Arrow diagonal />
      </a>
      {canEmbed && (
        <button type="button" className="project-action-btn" onClick={() => setShowLive((v) => !v)}>
          {showLive ? "Hide preview" : "Live preview"} <Arrow />
        </button>
      )}
      {project.source
        ? <a href={project.source} target="_blank" rel="noopener noreferrer">GitHub <Arrow diagonal />
        </a>
        : <span className="project-source-unavailable">GitHub source unavailable</span>
      }
    </div>
    <details className="project-details">
      <summary>Project details &amp; technologies</summary>
      <div className="project-details-content">
        {project.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>
        )}
        <h4>Key features</h4>
        <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>
        )}</ul>
        {project.technologies.length > 0
          ? <>
            <h4>Technology stack</h4>
            <div className="project-tech-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>
            )}</div>
          </>
          : <p className="project-stack-note">Technology stack not listed because the supplied repository could not be verified.</p>
        }
      </div>
    </details>
  </article>
    ;
}

function Work() {
  return <section className="work section-wrap" id="work">
    <div className="work-heading">
      <Reveal>
        <p className="eyebrow section-label">03 / A FEW GOOD PROBLEMS</p>
      </Reveal>
      <Reveal>
        <h2>Selected<br />
          <span>work.</span>
        </h2>
      </Reveal>
      <Reveal>
        <p>Thoughtful systems for ambitious teams doing the work.</p>
      </Reveal>
      <span className="work-index">STUDIO PROJECTS<br />2021 — 2024</span>
    </div>
    <div className="project-grid">{projects.map((project, index) => project.liveDemo
      ? <FeaturedProject project={project} index={index} key={project.name} />
      : <article className={`project-card project-card-${index + 1}`} key={project.name}>
        <Link className="project-link" href="/contact" aria-label={`Discuss a project like ${project.name}`}>
          <ProjectArt project={project} />
          <div className="project-info">
            <div>
              <p className="project-category">{project.number} <i>·</i>
                {project.category}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
            </div>
            <span className="project-open">
              <Arrow diagonal />
            </span>
            <div className="project-tags">{project.tags.split(" · ").map((tag) => <span key={tag}>{tag}</span>
            )}</div>
          </div>
        </Link>
      </article>
    )}</div>
    <div className="work-end">
      <span>GOOD WORK STARTS WITH THE RIGHT QUESTION.</span>
      <Link className="text-link" href="/contact">Have one for us? <Arrow />
      </Link>
    </div>
  </section>
    ;
}

function ProblemSolution() {
  const [transformed, setTransformed] = useState([]);
  const allTransformed = transformed.length === problems.length;

  const toggleRow = (key) => {
    setTransformed((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const toggleAll = () => {
    setTransformed(allTransformed ? [] : problems.map(([before]) => before));
    window.dispatchEvent(
      new CustomEvent("peramedia:disintegrate", {
        detail: { selector: ".problem-list" },
      })
    );
  };

  return <section className="problem section-wrap">
    <div className="problem-heading">
      <Reveal>
        <p className="eyebrow section-label">04 / THE BEFORE & AFTER</p>
      </Reveal>
      <Reveal>
        <h2>Still running your<br />business on <span>spreadsheets?</span>
        </h2>
      </Reveal>
      <Reveal>
        <p>There is a better way to run the work behind your work.</p>
      </Reveal>
    </div>
    <div className="problem-list">{problems.map(([before, after], index) => {
      const isFlipped = transformed.includes(before);
      return <button type="button" className={`problem-row${isFlipped ? " is-transformed" : ""}`} key={before} onClick={() => toggleRow(before)} aria-pressed={isFlipped}>
        <span className="problem-index">0{index + 1}</span>
        <span className="problem-before">{before}</span>
        <span className="problem-arrow">
          <Arrow />
        </span>
        <span className="problem-after">{after}</span>
        <span className="problem-check">↗</span>
      </button>;
    })}</div>
    <div className="problem-note">
      <span>YOUR NEXT SYSTEM</span>
      <button type="button" className="problem-toggle-btn" onClick={toggleAll}>
        {allTransformed ? "RESET VIEW ↺" : "TRANSFORM ALL →"}
      </button>
      <span>SHOULD FEEL LIKE A RELIEF <b>✳</b>
      </span>
    </div>
  </section>
    ;
}

function Process() {
  return <section className="process section-wrap" id="process">
    <div className="process-heading">
      <Reveal>
        <p className="eyebrow section-label">05 / HOW WE WORK</p>
      </Reveal>
      <Reveal>
        <h2>From problem<br />to <span>product.</span>
        </h2>
      </Reveal>
      <Reveal>
        <p>A close, considered process. Built around the people who know your business best: you.</p>
      </Reveal>
    </div>
    <div className="process-steps">{steps.map(([number, name, detail]) => <Reveal className="process-step" key={number}>
      <span className="step-number">{number}</span>
      <span className="step-rule" />
      <h3>{name}<Arrow diagonal />
      </h3>
      <p>{detail}</p>
    </Reveal>)}</div>
    <div className="process-foot">
      <span>SMALL TEAM. CLOSE COLLABORATION.</span>
      <span>NO BLACK BOX. NO BIG REVEAL.</span>
    </div>
  </section>
    ;
}

function WhyPeramedia() {
  const statements = [["Built around your business.", "Not around a template."], ["Designed for real users.", "Not just screenshots."], ["Focused on outcomes.", "Not unnecessary features."], ["Built to evolve.", "Not disappear after launch."]];
  return <section className="why section-wrap">
    <div className="why-intro">
      <Reveal>
        <p className="eyebrow section-label">06 / THE PERAMEDIA POINT OF VIEW</p>
      </Reveal>
      <Reveal>
        <h2>Technology should<br />make business <span>simpler.</span>
        </h2>
      </Reveal>
    </div>
    <div className="why-list">{statements.map(([lead, end], index) => <Reveal className="why-row" key={lead}>
      <span>0{index + 1}</span>
      <p>{lead}<br />
        <i>{end}</i>
      </p>
      <span className="why-spark">✳</span>
    </Reveal>)}</div>
  </section>
    ;
}

function About() {
  return <section className="about section-wrap" id="about">
    <div className="about-mark">
      <Image src="/studio-lighthouse.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 45vw" className="about-mark-artwork" aria-hidden="true" />
      <Image src="/logo-mark.png" alt="Peramedia" className="about-logo-mark" width={65} height={80} />
      <i>GOOD SOFTWARE<br />FEELS LIKE<br />A BETTER DAY.</i>
    </div>
    <div className="about-copy">
      <Reveal>
        <p className="eyebrow section-label">07 / A SMALL INTRODUCTION</p>
      </Reveal>
      <Reveal>
        <h2>Practical by nature.<br />
          <span>Ambitious by design.</span>
        </h2>
      </Reveal>
      <Reveal>
        <p>Peramedia is a digital product studio focused on building practical software for ambitious businesses. We bring strategy, thoughtful design, engineering, and automation together to create digital systems that help businesses operate better.</p>
      </Reveal>
      <Reveal>
        <Link className="text-link" href="/about">A little more about us <Arrow />
        </Link>
      </Reveal>
    </div>
  </section>
    ;
}

function BigCta() {
  return <section className="big-cta">
    <div className="cta-ghost" aria-hidden="true">MOVE FORWARD · MOVE FORWARD ·</div>
    <div className="big-cta-inner section-wrap">
      <Reveal>
        <p className="eyebrow">
          <span className="status-dot" /> YOUR NEXT CHAPTER STARTS HERE</p>
      </Reveal>
      <Reveal>
        <h2>Have a business<br />problem worth<br />
          <span>solving?</span>
        </h2>
      </Reveal>
      <div className="cta-bottom">
        <Reveal>
          <p>Tell us what is slowing your business down.<br />We will help you figure out what to build.</p>
        </Reveal>
        <Reveal>
          <Link className="button button-accent" href="/contact">Start a project <Arrow diagonal />
          </Link>
        </Reveal>
      </div>
      <span className="cta-orbit" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </div>
  </section>
    ;
}

export default function Home() {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      requestAnimationFrame(() => {
        if (!window.location.hash) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      });
    }
    const revealItems = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => observer.observe(item));
    document.documentElement.classList.add("motion-ready");
    return () => { observer.disconnect(); document.documentElement.classList.remove("motion-ready"); };
  }, []);
  return <>
    <FlyThrough3D />
    <GenieScroll />
    <Navbar />
    <main>
      <Hero />
      <Marquee />
      <Introduction />
      <Services />
      <Work />
      <ProblemSolution />
      <Process />
      <WhyPeramedia />
      <About />
      <BigCta />
    </main>
    <Footer />
    <ParticleDisintegration />
    <LiquidCursor />
    <HomeSectionDock />
    <SoundEngine />
  </>;
}