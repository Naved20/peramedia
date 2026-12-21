"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import FlyThrough3D from "@/components/FlyThrough3D";
import GenieScroll from "@/components/GenieScroll";
import LiquidCursor from "@/components/LiquidCursor";
import ParticleDisintegration from "@/components/ParticleDisintegration";
import SoundEngine from "@/components/SoundEngine";
import { Arrow, Footer, Navbar } from "@/components/SiteChrome";
import {
  allUniqueTechCount,
  principles,
  projects,
  services,
  studioInfo,
  studioTimeline,
  techCategories,
} from "@/lib/studioData";

const FILTERS = ["All", "AI & Vision", "Enterprise SaaS", "Web Apps", "Social Impact"];

const STUDIO_ARTWORKS = [
  {
    id: "pixel-cat",
    code: "1",
    label: "BLAST CAT",
    title: "Cool Under Pressure",
    src: "/studio-pixel-cat.png",
    width: 736,
    height: 736,
    aspectRatio: "736 / 736",

   
  },
  {
    id: "cityscape",
    code: "02",
    label: "CITYSCAPE",
    title: "Built for Scale",
    src: "/studio-cityscape.jpg",
    width: 575,
    height: 1024,
    aspectRatio: "575 / 1024",
  },
  {
    id: "alley",
    code: "03",
    label: "NIGHT ALLEY",
    title: "Warmth in Craft",
    src: "/studio-alley-art.jpg",
    width: 576,
    height: 1024,
    aspectRatio: "576 / 1024",
  },
  {
    id: "cassettes",
    code: "04",
    label: "CASSETTES",
    title: "Analog Soul, Digital Edge",
    src: "/studio-cassettes-art.jpg",
    width: 576,
    height: 1024,
    aspectRatio: "576 / 1024",
  },
  {
    id: "90s",
    code: "05",
    label: "90's",
    title: "old money aesthetic",
    src: "/image.png",
    width: 576,
    height: 576,
    aspectRatio: "576 / 576",
  },
  {
    id: "rewind",
    code: "06",
    label: "BE KIND",
    title: "Remember to Rewind",
    src: "/studio-rewind.jpg",
    width: 819,
    height: 1024,
    aspectRatio: "819 / 1024",
  },
  {
    id: "nokia-tune",
    code: "07",
    label: "NOKIA TUNE",
    title: "Arabian Tune 10:34",
    src: "/studio-nokia-tune.png",
    width: 1024,
    height: 992,
    aspectRatio: "1024 / 992",
  },
  {
    id: "camera-hand",
    code: "08",
    label: "SNAPSHOT",
    title: "Frame the Moment",
    src: "/studio-camera-hand.png",
    width: 491,
    height: 508,
    aspectRatio: "491 / 508",
  },
  {
    id: "headphones",
    code: "09",
    label: "HEADPHONES",
    title: "Halftone Sound",
    src: "/studio-headphones.png",
    width: 736,
    height: 736,
    aspectRatio: "736 / 736",
  },
  {
    id: "pixel-spotify",
    code: "10",
    label: "8-BIT AUDIO",
    title: "Pixel Frequency",
    src: "/studio-pixel-spotify.png",
    width: 736,
    height: 736,
    aspectRatio: "736 / 736",
  },
  {
    id: "pixel-spidey",
    code: "11",
    label: "PIXEL HERO",
    title: "Swing Into Action",
    src: "/studio-pixel-spidey.png",
    width: 736,
    height: 736,
    aspectRatio: "736 / 736",
  },
  {
    id: "pixel-exit",
    code: "12",
    label: "EXIT GRID",
    title: "Escape Velocity",
    src: "/studio-pixel-exit.png",
    width: 1024,
    height: 377,
    aspectRatio: "1024 / 377",
  },
  {
    id: "pixel-bat",
    code: "13",
    label: "NIGHT WING",
    title: "Grid Silhouette",
    src: "/studio-pixel-bat.png",
    width: 735,
    height: 397,
    aspectRatio: "735 / 397",
  },
  {
     id: "lighthouse",
    code: "01",
    label: "LIGHTHOUSE",
    title: "Signal in the Noise",
    src: "/studio-lighthouse.jpg",
    width: 512,
    height: 1024,
    aspectRatio: "512 / 1024",
  },
  {
    id: "spidey-music",
    code: "15",
    label: "LO-FI SPIDEY",
    title: "Tuned In",
    src: "/studio-spidey-music.png",
    width: 576,
    height: 1024,
    aspectRatio: "576 / 1024",
  },
];

const ANIM_VARIANT_COUNT = 6;

function pickAlternatingArtIndex(currentIndex) {
  const current = STUDIO_ARTWORKS[currentIndex];
  const isCurrentWide = current.width / current.height >= 0.85;
  const oppositePool = STUDIO_ARTWORKS.map((art, idx) => ({ art, idx })).filter(
    ({ art, idx }) =>
      idx !== currentIndex && (isCurrentWide ? art.width / art.height < 0.85 : art.width / art.height >= 0.85)
  );
  const pool = oppositePool.length
    ? oppositePool
    : STUDIO_ARTWORKS.map((art, idx) => ({ art, idx })).filter(({ idx }) => idx !== currentIndex);
  return pool[Math.floor(Math.random() * pool.length)].idx;
}

function pickNextAnimVariant(prevVariant) {
  const candidates = [];
  for (let i = 0; i < ANIM_VARIANT_COUNT; i++) {
    if (i !== prevVariant) candidates.push(i);
  }
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function CountUp({ target, suffix = "", pad = 0 }) {
  const ref = useRef(null);
  const formattedTarget = pad ? String(target).padStart(pad, "0") : String(target);
  const [display, setDisplay] = useState(formattedTarget);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animated = false;
    let rafId = null;

    const run = () => {
      const start = performance.now();
      const duration = target > 100 ? 1150 : 850;
      const startVal = target > 100 ? Math.max(0, target - 46) : 0;

      const frame = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(startVal + (target - startVal) * eased);
        setDisplay(pad ? String(val).padStart(pad, "0") : String(val));
        if (progress < 1) {
          rafId = requestAnimationFrame(frame);
        }
      };
      rafId = requestAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            animated = true;
            run();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, pad]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className="about-copy-btn"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
    >
      {copied ? "Copied ✓" : "Copy"}
    </button>
  );
}

export default function AboutExperience() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeTechGroup, setActiveTechGroup] = useState("All");
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [activeArtwork, setActiveArtwork] = useState(() => {
    const firstWide = STUDIO_ARTWORKS.findIndex((art) => art.width / art.height >= 0.85);
    return firstWide >= 0 ? firstWide : 0;
  });
  const [artSwitching, setArtSwitching] = useState(false);
  const [artAnimVariant, setArtAnimVariant] = useState(0);
  const artPausedRef = useRef(false);
  const artTimerRef = useRef(null);
  const currentArt = STUDIO_ARTWORKS[activeArtwork];

  const triggerArtworkChange = (nextIndex, withParticles = true) => {
    setActiveArtwork(nextIndex);
    setArtAnimVariant((prev) => pickNextAnimVariant(prev));
    setArtSwitching(false);
    requestAnimationFrame(() => {
      setArtSwitching(true);
    });
    if (artTimerRef.current) window.clearTimeout(artTimerRef.current);
    artTimerRef.current = window.setTimeout(() => setArtSwitching(false), 620);

    if (withParticles) {
      const angle = Math.random() * Math.PI * 2;
      window.dispatchEvent(
        new CustomEvent("peramedia:disintegrate", {
          detail: {
            selector: ".about-hero-art-frame",
            dirX: Math.cos(angle) * 1.15,
            dirY: Math.sin(angle) * 1.15 - 0.35,
          },
        })
      );
    }
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      if (artPausedRef.current) return;
      setActiveArtwork((prev) => {
        const next = pickAlternatingArtIndex(prev);
        setArtAnimVariant((v) => pickNextAnimVariant(v));
        setArtSwitching(false);
        requestAnimationFrame(() => setArtSwitching(true));
        if (artTimerRef.current) window.clearTimeout(artTimerRef.current);
        artTimerRef.current = window.setTimeout(() => setArtSwitching(false), 620);
        return next;
      });
    }, 3800);

    return () => {
      window.clearInterval(interval);
      if (artTimerRef.current) window.clearTimeout(artTimerRef.current);
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.filterGroup?.includes(activeFilter));
  }, [activeFilter]);

  const displayedTech = useMemo(() => {
    if (activeTechGroup === "All") {
      return techCategories.flatMap((c) => c.items.map((item) => ({ item, group: c.label })));
    }
    const found = techCategories.find((c) => c.label === activeTechGroup);
    return found ? found.items.map((item) => ({ item, group: found.label })) : [];
  }, [activeTechGroup]);

  const handleFilterClick = (filter) => {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
    window.dispatchEvent(
      new CustomEvent("peramedia:disintegrate", {
        detail: { selector: ".about-work-explorer" },
      })
    );
  };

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

  const stats = [
    { value: 2021, suffix: "", pad: 0, label: "YEAR FOUNDED", note: "Started fresh in 2021" },
    { value: projects.length, suffix: "", pad: 2, label: "PRODUCTS SHIPPED", note: "HRMS, AI, RAG & Web Apps" },
    { value: services.length, suffix: "", pad: 2, label: "CORE SERVICES", note: "Strategy to production" },
    { value: allUniqueTechCount, suffix: "+", pad: 0, label: "TECHNOLOGIES USED", note: "Modern full-stack & AI" },
    { value: 4, suffix: "", pad: 2, label: "LANGUAGES + RTL", note: "EN · HI · UR · AR" },
  ];

  return (
    <>
      <FlyThrough3D />
      <GenieScroll />
      <Navbar currentPage="about" />

      <main className="about-page" id="top">
        {/* 1. About Hero */}
        <section className="about-page-hero section-wrap">
          <div className="hero-inner about-hero-inner">
            <div className="about-hero-layout">
              <div className="about-hero-left">
                <p className="eyebrow">
                  <span className="status-dot" /> 01 / ABOUT PERAMEDIA <b>·</b> EST. 2021
                </p>

                <div className="about-hero-stage">
                  <div className="about-hero-headline-row">
                    <h1 className="about-hero-started">Started in</h1>

                    <div
                      className="about-mark about-hero-mark about-year-card"
                      role="button"
                      tabIndex={0}
                      aria-label="2021 — Year Peramedia was founded (click for particle effect)"
                      title="Click to disintegrate"
                    >
                      <Image
                        src="/year-2021-card.png"
                        alt="2021"
                        width={630}
                        height={630}
                        priority
                        className="about-year-img about-year-img-dark"
                      />
                      <Image
                        src="/year-2021-lime.png"
                        alt=""
                        aria-hidden="true"
                        width={630}
                        height={630}
                        className="about-year-img about-year-img-lime"
                      />
                    </div>
                  </div>

                  <div className="about-hero-continuation">
                    <h2>
                      Built to make software
                      <br />
                      <span>feel effortless</span>
                      <span className="hero-period">.</span>
                    </h2>
                  </div>

                  <div className="about-hero-bottom">
                    <p className="about-hero-lead">
                      Peramedia is an independent digital product studio turning manual operations,
                      scattered spreadsheets, and ambitious ideas into fast, dependable web
                      platforms and AI-powered systems.
                    </p>
                    <div className="about-hero-actions">
                      <Link className="button button-dark" href="/#contact">
                        Start a project <Arrow diagonal />
                      </Link>
                      <a className="text-link" href="#connect">
                        Contact &amp; links <Arrow />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="about-hero-art-panel"
                onMouseEnter={() => {
                  artPausedRef.current = true;
                }}
                onMouseLeave={() => {
                  artPausedRef.current = false;
                }}
              >
                <div
                  className={`about-hero-art-frame${artSwitching ? " is-art-switching" : ""}`}
                  data-art-anim={artAnimVariant}
                  role="button"
                  tabIndex={0}
                  onClick={() => triggerArtworkChange(pickAlternatingArtIndex(activeArtwork), true)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      triggerArtworkChange(pickAlternatingArtIndex(activeArtwork), true);
                    }
                  }}
                  aria-label={`${currentArt.title} — click to switch to next artwork`}
                  title="Click to switch & dissolve"
                >
                  <div className="about-art-top">
                    <span>
                      <i className="status-dot" /> {currentArt.code} / {String(STUDIO_ARTWORKS.length).padStart(2, "0")}
                    </span>
                    <span>{currentArt.title.toUpperCase()}</span>
                  </div>
                  <div
                    className="about-art-media"
                    style={{
                      aspectRatio: currentArt.aspectRatio,
                      "--art-ratio": currentArt.width / currentArt.height,
                    }}
                  >
                    <Image
                      key={currentArt.id}
                      src={currentArt.src}
                      alt={currentArt.title}
                      width={currentArt.width}
                      height={currentArt.height}
                      priority
                      className="about-art-img"
                    />
                    <div className="about-art-tint" aria-hidden="true" />
                    <div className="about-art-glint" aria-hidden="true" />
                  </div>
                  <div className="about-art-foot">
                    <span>{currentArt.width}×{currentArt.height}</span>
                    <span>CLICK TO NEXT ✳</span>
                  </div>
                </div>

                <div className="about-art-switcher" role="tablist" aria-label="Studio artwork selector">
                  {STUDIO_ARTWORKS.map((art, index) => (
                    <button
                      key={art.id}
                      type="button"
                      role="tab"
                      aria-selected={activeArtwork === index}
                      className={activeArtwork === index ? "is-active" : undefined}
                      onClick={() => {
                        if (index === activeArtwork) {
                          triggerArtworkChange(pickAlternatingArtIndex(index), true);
                          return;
                        }
                        triggerArtworkChange(index, true);
                      }}
                    >
                      {art.code} {art.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="about-jump-strip">
              <a href="#story">01 STORY</a>
              <a href="#journey">02 2021 JOURNEY</a>
              <a href="#delivered">03 APPS DELIVERED</a>
              <a href="#capabilities">04 CAPABILITIES</a>
              <a href="#stack">05 TECH STACK</a>
              <a href="#connect">06 CONNECT</a>
            </div>
          </div>
        </section>

        {/* 2. Animated Dark Proof Strip */}
        <section className="about-metrics-band" aria-label="Peramedia studio metrics">
          <div className="section-wrap about-metrics-grid">
            {stats.map((stat) => (
              <div className="about-metric-cell" key={stat.label}>
                <span className="about-metric-label">{stat.label}</span>
                <strong className="about-metric-value">
                  <CountUp target={stat.value} suffix={stat.suffix} pad={stat.pad} />
                </strong>
                <span className="about-metric-note">{stat.note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Who We Are & How We Started */}
        <section className="about-story section-wrap" id="story">
          <div className="about-story-grid">
            <Reveal>
              <p className="eyebrow section-label">02 / WHO WE ARE</p>
              <h2>
                Practical by nature.
                <br />
                <span>Ambitious by design.</span>
              </h2>
            </Reveal>

            <Reveal className="about-story-body">
              <p>
                We launched <strong>Peramedia in 2021</strong> with a clear observation: growing
                businesses rarely need bloated enterprise software or another cookie-cutter
                template. They need sharp, custom systems shaped around how their teams actually
                work.
              </p>
              <p>
                In a short time, we have already delivered real-world products across{" "}
                <strong>
                  Enterprise HRMS, facial biometric attendance, Retrieval-Augmented Generation (RAG)
                  knowledge systems, AI-powered digital libraries, and privacy-first social impact
                  platforms
                </strong>
                .
              </p>
              <p>
                Strategy, design, full-stack engineering, automation, and applied AI live under one
                roof — so ideas move smoothly from whiteboard to production without friction.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 4. Interactive 2021 Journey Timeline */}
        <section className="about-journey section-wrap" id="journey">
          <div className="about-section-head">
            <Reveal>
              <p className="eyebrow section-label">03 / THE 2021 TIMELINE</p>
            </Reveal>
            <Reveal>
              <h2>
                Built fast.
                <br />
                <span>Built to last.</span>
              </h2>
            </Reveal>
            <Reveal>
              <p className="section-note">
                From day one in 2021 to five distinct production-grade platforms spanning AI, SaaS,
                and full-stack web engineering.
              </p>
            </Reveal>
          </div>

          <div className="about-timeline">
            {studioTimeline.map((item, idx) => (
              <div
                key={item.phase}
                className={`about-timeline-row${activeMilestone === idx ? " is-active" : ""}`}
                onMouseEnter={() => setActiveMilestone(idx)}
                onFocus={() => setActiveMilestone(idx)}
                tabIndex={0}
              >
                <span className="about-timeline-phase">{item.phase}</span>
                <div className="about-timeline-marker" aria-hidden="true">
                  <i />
                </div>
                <div className="about-timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <span className="about-timeline-index">0{idx + 1}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Delivered Apps & Services Explorer (real project data) */}
        <section className="about-delivered" id="delivered">
          <div className="section-wrap">
            <div className="about-section-head">
              <Reveal>
                <p className="eyebrow section-label">04 / WHAT WE&apos;VE SHIPPED</p>
              </Reveal>
              <Reveal>
                <h2>
                  Apps &amp; systems
                  <br />
                  <span>already delivered.</span>
                </h2>
              </Reveal>
              <Reveal>
                <p className="section-note">
                  Explore every platform we&apos;ve built — filter by domain, inspect live demos,
                  and dive into the codebases.
                </p>
              </Reveal>
            </div>

            <div className="about-filter-bar" role="tablist" aria-label="Filter delivered projects">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`about-filter-pill${activeFilter === filter ? " is-active" : ""}`}
                  onClick={() => handleFilterClick(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="about-work-explorer">
              {filteredProjects.map((project) => (
                <article className="about-work-card" key={project.name}>
                  <div className="about-work-card-top">
                    <span className="project-category">
                      {project.number} <i>·</i> {project.category}
                    </span>
                    {project.flagship && (
                      <span className="project-flagship-label">FLAGSHIP</span>
                    )}
                  </div>

                  <h3>{project.title || project.name}</h3>
                  <p className="about-work-impact">{project.impact}</p>
                  <p className="about-work-desc">{project.description}</p>

                  <div className="about-work-meta">
                    <span>{project.features.length} KEY FEATURES</span>
                    {project.technologies.length > 0 && (
                      <span>{project.technologies.length} TECHNOLOGIES</span>
                    )}
                  </div>

                  {project.technologies.length > 0 && (
                    <div className="project-tech-tags about-work-tags">
                      {project.technologies.slice(0, 6).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                      {project.technologies.length > 6 && (
                        <span className="about-more-pill">
                          +{project.technologies.length - 6} more
                        </span>
                      )}
                    </div>
                  )}

                  <details className="project-details about-work-details">
                    <summary>View highlights &amp; full details</summary>
                    <div className="project-details-content">
                      <ul>
                        {project.features.map((feat) => (
                          <li key={feat}>{feat}</li>
                        ))}
                      </ul>
                    </div>
                  </details>

                  <div className="project-actions about-work-actions">
                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                      Live demo <Arrow diagonal />
                    </a>
                    {project.source ? (
                      <a href={project.source} target="_blank" rel="noopener noreferrer">
                        GitHub <Arrow diagonal />
                      </a>
                    ) : (
                      <span className="project-source-unavailable">GitHub source unavailable</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. 7 Core Capabilities Grid */}
        <section className="about-capabilities section-wrap" id="capabilities">
          <div className="about-section-head">
            <Reveal>
              <p className="eyebrow section-label">05 / SERVICES WE PROVIDE</p>
            </Reveal>
            <Reveal>
              <h2>
                How we help
                <br />
                <span>businesses move.</span>
              </h2>
            </Reveal>
            <Reveal>
              <p className="section-note">
                Seven focused capabilities covering product engineering, automation, and applied AI.
              </p>
            </Reveal>
          </div>

          <div className="about-cap-grid">
            {services.map(([number, title, description]) => (
              <Link className="about-cap-card" href="/#contact" key={number}>
                <div className="about-cap-top">
                  <span className="service-number">{number}</span>
                  <Arrow diagonal />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 7. How We Think & Tech Stack Constellation */}
        <section className="about-principles-wrap section-wrap" id="stack">
          <div className="about-principles-layout">
            <div className="about-principles">
              <p className="eyebrow section-label">06 / HOW WE WORK</p>
              <h2>
                Small studio.
                <br />
                <span>Sharp principles.</span>
              </h2>
              <div className="about-principle-list">
                {principles.map((item) => (
                  <div className="about-principle-row" key={item.num}>
                    <span>{item.num}</span>
                    <div>
                      <strong>{item.lead}</strong>
                      <p>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-stack-panel">
              <div className="preview-top">
                <span>PRODUCTION TECH STACK</span>
                <span>{displayedTech.length} TOOLS</span>
              </div>
              <div className="about-stack-filters">
                <button
                  type="button"
                  className={activeTechGroup === "All" ? "is-active" : undefined}
                  onClick={() => setActiveTechGroup("All")}
                >
                  All
                </button>
                {techCategories.map((cat) => (
                  <button
                    key={cat.label}
                    type="button"
                    className={activeTechGroup === cat.label ? "is-active" : undefined}
                    onClick={() => setActiveTechGroup(cat.label)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="about-stack-cloud">
                {displayedTech.map(({ item, group }) => (
                  <span className="about-stack-chip" key={`${group}-${item}`} title={group}>
                    {item}
                  </span>
                ))}
              </div>
              <div className="preview-caption">
                <span>SOURCED DIRECTLY FROM SHIPPED APPS</span>
                <span>2021</span>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Contact, Phone, GitHub & LinkedIn Hub */}
        <section className="big-cta about-connect" id="connect">
          <div className="cta-ghost" aria-hidden="true">
            PERAMEDIA · EST. 2021 ·
          </div>
          <div className="big-cta-inner section-wrap">
            <div className="about-connect-head">
              <div>
                <p className="eyebrow">
                  <span className="status-dot" /> 07 / CONNECT WITH PERAMEDIA
                </p>
                <h2>
                  Ready to build
                  <br />
                  something <span>real?</span>
                </h2>
              </div>
              <p className="about-connect-sub">
                Reach out directly via email, phone, GitHub, or LinkedIn — or jump to our inquiry
                form and tell us what slows your business down.
              </p>
            </div>

            <div className="about-connect-grid">
              <div className="about-connect-card">
                <span className="about-connect-label">EMAIL</span>
                <a className="about-connect-value" href={`mailto:${studioInfo.email}`}>
                  {studioInfo.email}
                </a>
                <div className="about-connect-foot">
                  <span>Direct studio inbox</span>
                  <CopyButton value={studioInfo.email} label="email" />
                </div>
              </div>

              <div className="about-connect-card">
                <span className="about-connect-label">PHONE</span>
                {studioInfo.phone ? (
                  <>
                    <a
                      className="about-connect-value"
                      href={`tel:${studioInfo.phone.replace(/\s+/g, "")}`}
                    >
                      {studioInfo.phone}
                    </a>
                    <div className="about-connect-foot">
                      <span>Call or WhatsApp</span>
                      <CopyButton value={studioInfo.phone} label="phone number" />
                    </div>
                  </>
                ) : (
                  <>
                    <Link className="about-connect-value" href="/#contact">
                      Request a call <Arrow diagonal />
                    </Link>
                    <div className="about-connect-foot">
                      <span>Shared after inquiry</span>
                      <Link className="about-copy-btn" href="/#contact">
                        Inquire
                      </Link>
                    </div>
                  </>
                )}
              </div>

              <div className="about-connect-card">
                <span className="about-connect-label">GITHUB</span>
                <a
                  className="about-connect-value"
                  href={studioInfo.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <Arrow diagonal />
                </a>
                <div className="about-connect-repos">
                  {studioInfo.projectRepos.map((repo) => (
                    <a key={repo.url} href={repo.url} target="_blank" rel="noopener noreferrer">
                      {repo.label} ↗
                    </a>
                  ))}
                </div>
              </div>

              <div className="about-connect-card">
                <span className="about-connect-label">LINKEDIN</span>
                <a
                  className="about-connect-value"
                  href={studioInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn <Arrow diagonal />
                </a>
                <div className="about-connect-foot">
                  <span>{studioInfo.location}</span>
                  <span className="about-live-pill">EST. 2021</span>
                </div>
              </div>
            </div>

            <div className="about-connect-cta-row">
              <Link className="button button-accent" href="/#contact">
                Start a project <Arrow diagonal />
              </Link>
              <Link className="about-back-link" href="/">
                ← Back to home
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer currentPage="about" />
      <ParticleDisintegration />
      <LiquidCursor />
      <SoundEngine />
    </>
  );
}

function Reveal({ children, className = "" }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
