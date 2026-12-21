"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import FlyThrough3D from "@/components/FlyThrough3D";
import GenieScroll from "@/components/GenieScroll";
import LiquidCursor from "@/components/LiquidCursor";
import ParticleDisintegration from "@/components/ParticleDisintegration";
import { Arrow, Footer, Navbar } from "@/components/SiteChrome";
import SoundEngine from "@/components/SoundEngine";
import { aeoFaqs } from "@/lib/seoData";
import {
  automationFlows,
  steps,
  studioServicesCatalog,
} from "@/lib/studioData";

const SERVICE_FILTERS = [
  "All",
  "Web & 3D",
  "Social & Growth",
  "WhatsApp & Automation",
  "AI Systems",
];

const HERO_MODES = [
  {
    code: "01",
    label: "WEB",
    title: "Full-Stack Web Apps",
    stat: "Next.js · React · Postgres",
    src: "/service-web.jpg",
    width: 1344,
    height: 756,
  },
  {
    code: "02",
    label: "3D",
    title: "3D Studio & Motion",
    stat: "60fps · Spatial · Sound",
    src: "/service-3d.jpg",
    width: 1344,
    height: 756,
  },
  {
    code: "03",
    label: "INSTA",
    title: "Instagram Growth",
    stat: "Reels · Auto DM · Funnels",
    src: "/service-insta.jpg",
    width: 1344,
    height: 756,
  },
  {
    code: "04",
    label: "WHATSAPP",
    title: "WhatsApp Bots",
    stat: "Cloud API · 24/7 Booking",
    src: "/service-whatsapp.jpg",
    width: 1344,
    height: 756,
  },
  {
    code: "05",
    label: "CHATBOT",
    title: "Custom AI Chatbots",
    stat: "24/7 · Web · WhatsApp · RAG",
    src: "/service-chatbot.jpg",
    width: 1344,
    height: 756,
  },
  {
    code: "06",
    label: "AI",
    title: "Applied AI & Ops",
    stat: "RAG · Vision · Workflows",
    src: "/service-ai.jpg",
    width: 1344,
    height: 756,
  },
];

const ANIM_VARIANT_COUNT = 6;

function pickNextAnim(prev) {
  const candidates = [];
  for (let i = 0; i < ANIM_VARIANT_COUNT; i++) {
    if (i !== prev) candidates.push(i);
  }
  return candidates[Math.floor(Math.random() * candidates.length)];
}

const TIMELINES = ["2–3 Weeks Sprint", "4–6 Weeks Standard", "Ongoing Studio Partner"];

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

export default function ServicesExperience() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedServiceId, setSelectedServiceId] = useState(studioServicesCatalog[0].id);
  const [activeFlow, setActiveFlow] = useState(0);
  const [heroMode, setHeroMode] = useState(0);
  const [stageAnim, setStageAnim] = useState(0);
  const [stageSwitching, setStageSwitching] = useState(false);
  const [scopeItems, setScopeItems] = useState(["web-dev", "3d-motion", "whatsapp"]);
  const [selectedTimeline, setSelectedTimeline] = useState(TIMELINES[1]);
  const stagePausedRef = useRef(false);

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
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((item) => observer.observe(item));
    document.documentElement.classList.add("motion-ready");
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timerId = null;
    const interval = window.setInterval(() => {
      if (stagePausedRef.current) return;
      setHeroMode((prev) => (prev + 1) % HERO_MODES.length);
      setStageAnim((v) => pickNextAnim(v));
      setStageSwitching(false);
      requestAnimationFrame(() => setStageSwitching(true));
      if (timerId) window.clearTimeout(timerId);
      timerId = window.setTimeout(() => setStageSwitching(false), 620);
    }, 3600);
    return () => {
      window.clearInterval(interval);
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  const switchHeroMode = (nextIndex, withParticles = true) => {
    setHeroMode(nextIndex);
    setStageAnim((v) => pickNextAnim(v));
    setStageSwitching(false);
    requestAnimationFrame(() => setStageSwitching(true));
    window.setTimeout(() => setStageSwitching(false), 620);
    if (withParticles) {
      triggerDisintegrate(".services-stage-card");
    }
  };

  const filteredServices = useMemo(() => {
    if (activeFilter === "All") return studioServicesCatalog;
    return studioServicesCatalog.filter((s) => s.category === activeFilter);
  }, [activeFilter]);

  const activeBlueprint = useMemo(() => {
    return (
      studioServicesCatalog.find((s) => s.id === selectedServiceId) ||
      filteredServices[0] ||
      studioServicesCatalog[0]
    );
  }, [selectedServiceId, filteredServices]);

  const handleFilterChange = (filter) => {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
    const nextList =
      filter === "All"
        ? studioServicesCatalog
        : studioServicesCatalog.filter((s) => s.category === filter);
    if (nextList.length && !nextList.some((s) => s.id === selectedServiceId)) {
      setSelectedServiceId(nextList[0].id);
    }
    triggerDisintegrate(".services-catalog-grid");
  };

  const handleSelectService = (id) => {
    if (id === selectedServiceId) return;
    setSelectedServiceId(id);
    triggerDisintegrate(".services-blueprint-panel");
  };

  const toggleScopeItem = (id) => {
    setScopeItems((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const currentMode = HERO_MODES[heroMode];
  const currentFlow = automationFlows[activeFlow];

  return (
    <>
      <FlyThrough3D />
      <GenieScroll />
      <Navbar currentPage="services" />

      <main className="services-page" id="top">
        {/* 1. 3D Studio Services Hero */}
        <section className="services-hero section-wrap">
          <div className="hero-inner services-hero-inner">
            <div className="services-hero-grid">
              {/* Left: Wide Interactive 3D Studio Stage Card */}
              <div
                className="services-stage-wrap"
                onMouseEnter={() => {
                  stagePausedRef.current = true;
                }}
                onMouseLeave={() => {
                  stagePausedRef.current = false;
                }}
              >
                <div
                  className={`services-stage-card${stageSwitching ? " is-art-switching" : ""}`}
                  data-art-anim={stageAnim}
                  role="button"
                  tabIndex={0}
                  onClick={() => switchHeroMode((heroMode + 1) % HERO_MODES.length, true)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      switchHeroMode((heroMode + 1) % HERO_MODES.length, true);
                    }
                  }}
                  aria-label="Cycle 3D studio capability preview"
                  title="Click to switch & dissolve"
                >
                  <div className="services-stage-top">
                    <span>
                      <i className="status-dot" /> 3D STUDIO ENGINE · {currentMode.code} / {String(HERO_MODES.length).padStart(2, "0")}
                    </span>
                    <span>CLICK TO SWITCH ✳</span>
                  </div>

                  <div className="services-stage-core">
                    <Image
                      key={currentMode.code}
                      src={currentMode.src}
                      alt={currentMode.title}
                      width={currentMode.width}
                      height={currentMode.height}
                      priority
                      className="services-stage-photo"
                    />
                    <div className="services-stage-scrim" aria-hidden="true" />
                    <div className="services-stage-cube">
                      <span className="services-stage-badge">{currentMode.label}</span>
                      <strong>{currentMode.title}</strong>
                      <small>{currentMode.stat}</small>
                    </div>
                  </div>

                  <div className="services-stage-modes" onClick={(e) => e.stopPropagation()}>
                    {HERO_MODES.map((m, idx) => (
                      <button
                        key={m.code}
                        type="button"
                        className={heroMode === idx ? "is-active" : undefined}
                        onClick={() => {
                          if (idx === heroMode) {
                            switchHeroMode((idx + 1) % HERO_MODES.length, true);
                            return;
                          }
                          switchHeroMode(idx, true);
                        }}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Services Hero Copy */}
              <div className="services-hero-copy">
                <p className="eyebrow">
                  <span className="status-dot" /> 01 / PERAMEDIA 3D STUDIO <b>·</b> SERVICES
                </p>
                <h1>
                  Web, 3D Motion,
                  <br />
                  Insta, WhatsApp
                  <br />
                  <span>&amp; Automation</span>
                  <span className="hero-period">.</span>
                </h1>
                <p className="services-hero-lead">
                  From high-velocity web platforms and interactive 3D experiences to automated
                  Instagram DM funnels, WhatsApp Cloud bots, and AI workflows — we engineer complete
                  digital ecosystems under one roof.
                </p>
                <div className="services-hero-actions">
                  <a className="button button-dark" href="#scope-builder">
                    Build your scope <Arrow diagonal />
                  </a>
                  <a className="text-link" href="#catalog">
                    Explore 08 capabilities <Arrow />
                  </a>
                </div>
              </div>
            </div>

            <div className="about-jump-strip">
              <a href="#catalog">01 CAPABILITIES</a>
              <a href="#automation-lab">02 INSTA &amp; WHATSAPP LAB</a>
              <a href="#scope-builder">03 SCOPE BUILDER</a>
              <a href="#studio-process">04 PROCESS</a>
            </div>
          </div>
        </section>

        {/* 2. Dark Studio Capabilities Marquee */}
        <div
          className="marquee"
          aria-label="Web development, 3D motion, Instagram growth, WhatsApp automation, AI systems"
        >
          <div className="marquee-track" aria-hidden="true">
            {[0, 1, 2, 3].map((copy) => (
              <div className="marquee-group" key={copy}>
                {[
                  "WEB DEVELOPMENT",
                  "3D MOTION",
                  "INSTAGRAM SYSTEMS",
                  "WHATSAPP BOTS",
                  "AI CHATBOTS",
                  "AUTOMATION",
                  "APPLIED AI",
                ].map((word, idx, arr) => (
                  <span key={`${copy}-${word}`}>
                    {word}
                    <b>{idx === arr.length - 1 ? "✳" : "·"}</b>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 3. Interactive Capabilities Catalog + Live Blueprint */}
        <section className="services-catalog-section section-wrap" id="catalog">
          <div className="about-section-head">
            <Reveal>
              <p className="eyebrow section-label">02 / WHAT WE DO</p>
            </Reveal>
            <Reveal>
              <h2>
                Every channel.
                <br />
                <span>One 3D studio.</span>
              </h2>
            </Reveal>
            <Reveal>
              <p className="section-note">
                Filter by domain and select any capability to inspect deliverables, stack, and
                turnaround.
              </p>
            </Reveal>
          </div>

          <div className="about-filter-bar" role="tablist" aria-label="Filter studio services">
            {SERVICE_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`about-filter-pill${activeFilter === filter ? " is-active" : ""}`}
                onClick={() => handleFilterChange(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="services-catalog-layout">
            <div className="services-catalog-grid">
              {filteredServices.map((service) => {
                const isSelected = activeBlueprint.id === service.id;
                return (
                  <article
                    key={service.id}
                    className={`services-catalog-card${isSelected ? " is-selected" : ""}`}
                    onClick={() => handleSelectService(service.id)}
                    onMouseEnter={() => setSelectedServiceId(service.id)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectService(service.id);
                      }
                    }}
                  >
                    <div className="services-card-head">
                      <span className="service-number">{service.number}</span>
                      <span className="services-card-cat">{service.category.toUpperCase()}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.tagline}</p>
                    <div className="services-card-foot">
                      <span>{service.turnaround}</span>
                      <Arrow diagonal />
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Live Blueprint Inspector */}
            <aside className="services-blueprint-panel" aria-live="polite">
              <div className="preview-top">
                <span>BLUEPRINT · {activeBlueprint.number}</span>
                <span>{activeBlueprint.metric.toUpperCase()}</span>
              </div>

              <div className="services-blueprint-body">
                <span className="services-blueprint-tag">
                  {activeBlueprint.category.toUpperCase()}
                </span>
                <h3>{activeBlueprint.title}</h3>
                <p className="services-blueprint-desc">{activeBlueprint.description}</p>

                <h4>WHAT&apos;S INCLUDED</h4>
                <ul className="services-blueprint-list">
                  {activeBlueprint.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h4>TYPICAL STACK</h4>
                <div className="project-tech-tags">
                  {activeBlueprint.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className="services-blueprint-foot">
                <div>
                  <small>ESTIMATED TIMELINE</small>
                  <strong>{activeBlueprint.turnaround}</strong>
                </div>
                <Link className="button button-dark" href="/contact">
                  Book this <Arrow diagonal />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* 4. Instagram + WhatsApp + Web Automation Lab */}
        <section className="services-automation-lab" id="automation-lab">
          <div className="section-wrap">
            <div className="about-section-head">
              <Reveal>
                <p className="eyebrow section-label">03 / INSTA · WHATSAPP · WEB</p>
              </Reveal>
              <Reveal>
                <h2>
                  Connected flows
                  <br />
                  <span>that run 24/7.</span>
                </h2>
              </Reveal>
              <Reveal>
                <p className="section-note">
                  See how we link Instagram, WhatsApp, custom web apps, and AI into automated
                  revenue pipelines.
                </p>
              </Reveal>
            </div>

            <div className="services-flow-tabs" role="tablist" aria-label="Automation pipelines">
              {automationFlows.map((flow, idx) => (
                <button
                  key={flow.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFlow === idx}
                  className={`about-filter-pill${activeFlow === idx ? " is-active" : ""}`}
                  onClick={() => {
                    setActiveFlow(idx);
                    triggerDisintegrate(".services-flow-stage");
                  }}
                >
                  {flow.badge}
                </button>
              ))}
            </div>

            <div className="services-flow-stage">
              <div className="services-flow-intro">
                <h3>{currentFlow.title}</h3>
                <p>{currentFlow.summary}</p>
              </div>

              <div className="services-flow-nodes">
                {currentFlow.nodes.map((node, index) => (
                  <div className="services-flow-node" key={node.step}>
                    <div className="services-flow-node-top">
                      <span>{node.step}</span>
                      <b>{node.channel}</b>
                    </div>
                    <p>{node.action}</p>
                    {index < currentFlow.nodes.length - 1 && (
                      <span className="services-flow-connector" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Interactive Studio Scope Builder */}
        <section className="services-scope-section section-wrap" id="scope-builder">
          <div className="services-scope-grid">
            <div className="services-scope-left">
              <p className="eyebrow section-label">04 / INTERACTIVE SCOPE BUILDER</p>
              <h2>
                Pick what you need.
                <br />
                <span>We&apos;ll build it.</span>
              </h2>
              <p className="services-scope-note">
                Select one or multiple services below to assemble your custom studio package, then
                jump straight into a conversation.
              </p>

              <div className="services-scope-chips">
                {studioServicesCatalog.map((s) => {
                  const active = scopeItems.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={`services-scope-chip${active ? " is-active" : ""}`}
                      onClick={() => toggleScopeItem(s.id)}
                      aria-pressed={active}
                    >
                      <span>{active ? "✓" : "+"}</span>
                      {s.title}
                    </button>
                  );
                })}
              </div>

              <div className="services-timeline-picker">
                <span className="services-picker-label">PREFERRED TIMELINE</span>
                <div className="services-timeline-row">
                  {TIMELINES.map((tl) => (
                    <button
                      key={tl}
                      type="button"
                      className={selectedTimeline === tl ? "is-active" : undefined}
                      onClick={() => setSelectedTimeline(tl)}
                    >
                      {tl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="services-scope-summary">
              <div className="preview-top">
                <span>YOUR CUSTOM STUDIO BRIEF</span>
                <span>{String(scopeItems.length).padStart(2, "0")} SELECTED</span>
              </div>

              <div className="services-scope-selected-list">
                {scopeItems.map((id) => {
                  const item = studioServicesCatalog.find((s) => s.id === id);
                  if (!item) return null;
                  return (
                    <div className="services-scope-line" key={id}>
                      <span>{item.number}</span>
                      <div>
                        <strong>{item.title}</strong>
                        <small>{item.tagline}</small>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="services-scope-foot">
                <div>
                  <small>TARGET PACE</small>
                  <strong>{selectedTimeline}</strong>
                </div>
                <Link className="button button-accent" href="/contact">
                  Start this project <Arrow diagonal />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 4-Step Process */}
        <section className="process section-wrap" id="studio-process">
          <div className="process-heading">
            <Reveal>
              <p className="eyebrow section-label">05 / HOW WE DELIVER</p>
            </Reveal>
            <Reveal>
              <h2>
                From idea
                <br />
                to <span>launch.</span>
              </h2>
            </Reveal>
            <Reveal>
              <p>
                Fast weekly demos, zero agency bloat, and clean handoff with full ownership.
              </p>
            </Reveal>
          </div>
          <div className="process-steps">
            {steps.map(([number, name, detail]) => (
              <Reveal className="process-step" key={number}>
                <span className="step-number">{number}</span>
                <span className="step-rule" />
                <h3>
                  {name}
                  <Arrow diagonal />
                </h3>
                <p>{detail}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6.5 AEO Quick Answers (FAQ) */}
        <section className="aeo-faq-section section-wrap" id="faq">
          <div className="aeo-faq-grid">
            <div className="aeo-faq-head">
              <p className="eyebrow section-label">06 / QUICK ANSWERS</p>
              <h2>
                Common questions
                <br />
                <span>answered clearly.</span>
              </h2>
            </div>

            <div className="aeo-faq-list">
              {aeoFaqs.map((faq, idx) => (
                <details className="aeo-faq-item" key={faq.question} open={idx === 0}>
                  <summary>
                    <span>0{idx + 1}</span>
                    <strong>{faq.question}</strong>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Big Dark CTA */}
        <section className="big-cta">
          <div className="cta-ghost" aria-hidden="true">
            BUILD · AUTOMATE · LAUNCH ·
          </div>
          <div className="big-cta-inner section-wrap">
            <Reveal>
              <p className="eyebrow">
                <span className="status-dot" /> 3D STUDIO · WEB · INSTA · WHATSAPP
              </p>
            </Reveal>
            <Reveal>
              <h2>
                Ready to build
                <br />
                something <span>extraordinary?</span>
              </h2>
            </Reveal>
            <div className="cta-bottom">
              <Reveal>
                <p>
                  Tell us what you want to launch or automate.
                  <br />
                  We&apos;ll map out the fastest path to production.
                </p>
              </Reveal>
              <Reveal>
                <Link className="button button-accent" href="/contact">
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

      <Footer currentPage="services" />
      <ParticleDisintegration />
      <LiquidCursor />
      <SoundEngine />
    </>
  );
}

function Reveal({ children, className = "" }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
