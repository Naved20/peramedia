"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import FlyThrough3D from "@/components/FlyThrough3D";
import GenieScroll from "@/components/GenieScroll";
import LiquidCursor from "@/components/LiquidCursor";
import ParticleDisintegration from "@/components/ParticleDisintegration";
import { Arrow, Footer, Navbar } from "@/components/SiteChrome";
import SoundEngine from "@/components/SoundEngine";

const PHASES = [
  {
    num: "01",
    name: "Discover",
    window: "DAYS 01 — 04",
    headline: "Find the real bottleneck before writing a single line of code.",
    summary:
      "We shadow how your team actually works today — spreadsheets, WhatsApp threads, manual handoffs — and isolate the exact friction costing you time.",
    youDo: "One 45-min workflow walkthrough + share existing sheets/tools.",
    weDeliver: ["System Architecture Map", "Priority Scope Matrix", "Fixed-Pace Roadmap"],
    terminalLines: [
      "$ peramedia audit --workflows",
      "✓ Mapped 4 manual bottlenecks",
      "✓ Isolated data schema & role boundaries",
      "→ Output: 1-page technical blueprint",
    ],
    progress: 25,
  },
  {
    num: "02",
    name: "Design",
    window: "DAYS 05 — 10",
    headline: "Shape the workflow into an interface people enjoy opening.",
    summary:
      "No static 80-slide decks. We design live, clickable screens and 3D/motion states directly in the browser so you can feel the product early.",
    youDo: "Review interactive prototype links & react directly in-browser.",
    weDeliver: ["Interactive UI Prototype", "Design System & Tokens", "Motion & Audio Spec"],
    terminalLines: [
      "$ peramedia design --interactive",
      "✓ Tokenized palette, type & spacing",
      "✓ Built responsive mobile + desktop views",
      "→ Output: Clickable staging prototype",
    ],
    progress: 50,
  },
  {
    num: "03",
    name: "Build",
    window: "WEEKS 02 — 05",
    headline: "Ship real features every week on a live staging link.",
    summary:
      "Frontend, backend, database, AI pipelines, and WhatsApp/Instagram automations are built in tight weekly sprints — you test real software every Thursday.",
    youDo: "Test weekly staging builds with 2–3 real team members.",
    weDeliver: ["Full-Stack Production Code", "API & Automation Hooks", "Weekly Staging Demos"],
    terminalLines: [
      "$ peramedia build --sprint=weekly",
      "✓ Connected PostgreSQL + Auth + RLS",
      "✓ Wired 3D motion, bots & webhooks",
      "→ Output: Live staging URL updated weekly",
    ],
    progress: 75,
  },
  {
    num: "04",
    name: "Launch",
    window: "FINAL WEEK + ONGOING",
    headline: "Go live smoothly, train your team, and keep evolving.",
    summary:
      "We handle domain, SSL, monitoring, speed optimization, and live team onboarding — then stay close as your business grows and needs new capabilities.",
    youDo: "Final sign-off & 30-min team onboarding session.",
    weDeliver: ["Production Deployment", "Team Walkthrough & Docs", "Post-Launch Evolution"],
    terminalLines: [
      "$ peramedia deploy --prod --verify",
      "✓ 99+ Lighthouse & zero console errors",
      "✓ Team onboarded + backups automated",
      "→ Status: LIVE IN PRODUCTION ✳",
    ],
    progress: 100,
  },
];

const COMPARISONS = [
  {
    topic: "DISCOVERY",
    oldWay: "Weeks of paid meetings & 60-page PDF decks",
    peraWay: "Focused 45-min audit → live blueprint in days",
  },
  {
    topic: "VISIBILITY",
    oldWay: "Disappear for 2 months, then one big reveal",
    peraWay: "Live staging link every single week",
  },
  {
    topic: "DESIGN",
    oldWay: "Pretty static mockups that break in code",
    peraWay: "Built directly with real data, 3D motion & responsive rules",
  },
  {
    topic: "OWNERSHIP",
    oldWay: "Locked into proprietary builders & hidden fees",
    peraWay: "100% clean codebase, repo & infra owned by you",
  },
];

const WEEKLY_CADENCE = [
  { day: "MON", title: "Sprint Alignment", detail: "Lock the week's exact deliverables & priorities in 15 mins." },
  { day: "TUE", title: "Core Engineering", detail: "Database, APIs, auth, and automation pipelines built & tested." },
  { day: "WED", title: "UI & 3D Polish", detail: "Responsive layouts, spatial motion, and micro-interactions." },
  { day: "THU", title: "Live Staging Demo", detail: "You click through the real working build & share feedback." },
  { day: "FRI", title: "Refine & Ship", detail: "Edge cases fixed, performance audited, and changes merged." },
];

const LAUNCH_GATES = [
  { id: "vitals", label: "99+ Speed & Core Web Vitals Verified" },
  { id: "responsive", label: "Desktop, Tablet & Mobile Layout QA" },
  { id: "security", label: "Auth, Role Permissions & RLS Locked" },
  { id: "automation", label: "Webhooks, Emails & Bot Fallbacks Tested" },
  { id: "handoff", label: "Repo Access, Docs & Team Walkthrough" },
];

function triggerDisintegrate(selector) {
  const angle = Math.random() * Math.PI * 2;
  window.dispatchEvent(
    new CustomEvent("peramedia:disintegrate", {
      detail: {
        selector,
        dirX: Math.cos(angle) * 1.1,
        dirY: Math.sin(angle) * 1.1 - 0.35,
      },
    })
  );
}

export default function ProcessExperience() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeDay, setActiveDay] = useState(3); // THU highlighted by default
  const [checkedGates, setCheckedGates] = useState([
    "vitals",
    "responsive",
    "security",
    "automation",
  ]);
  const chapterRefs = useRef([]);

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
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));

    // Scroll-spy for the 4 Process Chapters -> syncs Sticky Blueprint Monitor
    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-phase-index"));
            if (!Number.isNaN(idx)) {
              setActivePhase(idx);
            }
          }
        });
      },
      { threshold: 0.45, rootMargin: "-15% 0px -35% 0px" }
    );

    chapterRefs.current.forEach((el) => {
      if (el) chapterObserver.observe(el);
    });

    document.documentElement.classList.add("motion-ready");
    return () => {
      revealObserver.disconnect();
      chapterObserver.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  const currentPhase = PHASES[activePhase];
  const readinessPct = Math.round((checkedGates.length / LAUNCH_GATES.length) * 100);

  const toggleGate = (id) => {
    setCheckedGates((prev) => {
      const next = prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id];
      if (next.length === LAUNCH_GATES.length) {
        triggerDisintegrate(".process-readiness-box");
      }
      return next;
    });
  };

  const jumpToPhase = (idx) => {
    setActivePhase(idx);
    triggerDisintegrate(".process-terminal");
    const target = chapterRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <>
      <FlyThrough3D />
      <GenieScroll />
      <Navbar currentPage="process" />

      <main className="process-page" id="top">
        {/* 1. Kinetic Full-Width Architectural Hero (Distinct from About & Services) */}
        <section className="process-hero section-wrap">
          <div className="hero-inner process-hero-inner">
            <div className="process-hero-top">
              <p className="eyebrow">
                <span className="status-dot" /> 01 / THE PERAMEDIA METHOD <b>·</b> ZERO BLACK BOX
              </p>
              <span className="process-hero-tag">WEEKLY DEMOS · FULL OWNERSHIP</span>
            </div>

            <h1 className="process-hero-title">
              No guesswork.
              <br />
              Just four sharp moves
              <br />
              from <span>problem</span> to <span>product</span>
              <span className="hero-period">.</span>
            </h1>

            {/* Interactive 4-Phase Kinetic Track */}
            <div className="process-kinetic-bar" role="tablist" aria-label="Process phases">
              {PHASES.map((phase, idx) => (
                <button
                  key={phase.num}
                  type="button"
                  role="tab"
                  aria-selected={activePhase === idx}
                  className={`process-kinetic-step${activePhase === idx ? " is-active" : ""}`}
                  onClick={() => jumpToPhase(idx)}
                >
                  <div className="process-kinetic-head">
                    <span>{phase.num}</span>
                    <small>{phase.window}</small>
                  </div>
                  <strong>{phase.name}</strong>
                  <span className="process-kinetic-line">
                    <i style={{ width: activePhase >= idx ? "100%" : "0%" }} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Scroll-Synced Sticky Blueprint Chamber */}
        <section className="process-chamber section-wrap" id="anatomy">
          <div className="process-chamber-grid">
            {/* Left: 4 Scrollable Chapters */}
            <div className="process-chapters">
              {PHASES.map((phase, idx) => (
                <article
                  key={phase.num}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  data-phase-index={idx}
                  className={`process-chapter${activePhase === idx ? " is-active" : ""}`}
                  onClick={() => {
                    setActivePhase(idx);
                    triggerDisintegrate(".process-terminal");
                  }}
                >
                  <div className="process-chapter-meta">
                    <span>PHASE {phase.num}</span>
                    <span>{phase.window}</span>
                  </div>
                  <h2>{phase.name}</h2>
                  <h3>{phase.headline}</h3>
                  <p>{phase.summary}</p>

                  <div className="process-chapter-io">
                    <div>
                      <small>YOUR TIME</small>
                      <span>{phase.youDo}</span>
                    </div>
                    <div>
                      <small>YOU RECEIVE</small>
                      <span>{phase.weDeliver.join(" · ")}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right: Sticky Live Studio Blueprint Monitor */}
            <aside className="process-terminal-wrap">
              <div className="process-terminal" aria-live="polite">
                <div className="process-terminal-bar">
                  <span>
                    <i className="status-dot" /> STUDIO MONITOR · PHASE {currentPhase.num}
                  </span>
                  <span>{currentPhase.progress}% COMPLETE</span>
                </div>

                <div className="process-terminal-dial">
                  <div className="process-progress-ring">
                    <svg viewBox="0 0 120 120" aria-hidden="true">
                      <circle className="ring-track" cx="60" cy="60" r="50" />
                      <circle
                        className="ring-fill"
                        cx="60"
                        cy="60"
                        r="50"
                        style={{
                          strokeDashoffset: 314 - (314 * currentPhase.progress) / 100,
                        }}
                      />
                    </svg>
                    <div className="ring-center">
                      <strong>{currentPhase.num}</strong>
                      <small>{currentPhase.name.toUpperCase()}</small>
                    </div>
                  </div>

                  <div className="process-terminal-meta">
                    <span className="process-terminal-window">{currentPhase.window}</span>
                    <h4>{currentPhase.name} Deliverables</h4>
                    <ul>
                      {currentPhase.weDeliver.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="process-terminal-console">
                  {currentPhase.terminalLines.map((line) => (
                    <code key={line}>{line}</code>
                  ))}
                </div>

                <div className="process-terminal-foot">
                  <span>TRANSPARENT WEEKLY EXECUTION</span>
                  <Link href="/#contact">
                    Start phase 01 <Arrow diagonal />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 3. Old Agency vs Peramedia Contrast Band */}
        <section className="process-contrast">
          <div className="section-wrap">
            <div className="process-contrast-head">
              <p className="eyebrow">
                <span className="status-dot" /> 02 / THE DIFFERENCE
              </p>
              <h2>
                Why our process
                <br />
                <span>feels lighter.</span>
              </h2>
            </div>

            <div className="process-contrast-table">
              {COMPARISONS.map((row) => (
                <div className="process-contrast-row" key={row.topic}>
                  <span className="process-contrast-topic">{row.topic}</span>
                  <span className="process-contrast-old">{row.oldWay}</span>
                  <span className="process-contrast-arrow" aria-hidden="true">
                    →
                  </span>
                  <span className="process-contrast-new">{row.peraWay}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Weekly Sprint Cadence Strip (Mon -> Fri) */}
        <section className="process-cadence section-wrap">
          <div className="about-section-head">
            <Reveal>
              <p className="eyebrow section-label">03 / WEEKLY SPRINT RHYTHM</p>
            </Reveal>
            <Reveal>
              <h2>
                Monday to Friday.
                <br />
                <span>Visible momentum.</span>
              </h2>
            </Reveal>
            <Reveal>
              <p className="section-note">
                Hover or tap any day to inspect how a typical build week runs inside Peramedia.
              </p>
            </Reveal>
          </div>

          <div className="process-cadence-grid">
            {WEEKLY_CADENCE.map((item, idx) => (
              <button
                key={item.day}
                type="button"
                className={`process-cadence-day${activeDay === idx ? " is-active" : ""}`}
                onMouseEnter={() => setActiveDay(idx)}
                onClick={() => setActiveDay(idx)}
              >
                <span className="process-day-code">{item.day}</span>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </button>
            ))}
          </div>
        </section>

        {/* 5. Interactive Launch Readiness Gate */}
        <section className="process-readiness section-wrap">
          <div className="process-readiness-box">
            <div className="process-readiness-left">
              <p className="eyebrow section-label">04 / LAUNCH QUALITY GATE</p>
              <h2>
                Every ship passes
                <br />
                <span>the same bar.</span>
              </h2>
              <p>
                Nothing goes live on guesswork. Toggle the checks below to see the exact
                pre-launch checklist we run before handing over the keys.
              </p>
              <div className="process-readiness-meter">
                <div className="process-readiness-meter-head">
                  <span>LAUNCH READINESS</span>
                  <strong>{readinessPct}%</strong>
                </div>
                <div className="process-readiness-track">
                  <span style={{ width: `${readinessPct}%` }} />
                </div>
              </div>
            </div>

            <div className="process-gates-list">
              {LAUNCH_GATES.map((gate) => {
                const checked = checkedGates.includes(gate.id);
                return (
                  <button
                    key={gate.id}
                    type="button"
                    className={`process-gate-item${checked ? " is-checked" : ""}`}
                    onClick={() => toggleGate(gate.id)}
                    aria-pressed={checked}
                  >
                    <span className="process-gate-box">{checked ? "✓" : ""}</span>
                    <span>{gate.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Big Dark CTA */}
        <section className="big-cta">
          <div className="cta-ghost" aria-hidden="true">
            DISCOVER · DESIGN · BUILD · LAUNCH ·
          </div>
          <div className="big-cta-inner section-wrap">
            <Reveal>
              <p className="eyebrow">
                <span className="status-dot" /> READY FOR DAY 01
              </p>
            </Reveal>
            <Reveal>
              <h2>
                Let&apos;s kick off
                <br />
                your <span>first sprint.</span>
              </h2>
            </Reveal>
            <div className="cta-bottom">
              <Reveal>
                <p>
                  No pitch deck needed. Tell us the problem,
                  <br />
                  and we&apos;ll map Phase 01 within 48 hours.
                </p>
              </Reveal>
              <Reveal>
                <Link className="button button-accent" href="/#contact">
                  Start a project <Arrow diagonal />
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
      </main>

      <Footer currentPage="process" />
      <ParticleDisintegration />
      <LiquidCursor />
      <SoundEngine />
    </>
  );
}

function Reveal({ children, className = "" }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
