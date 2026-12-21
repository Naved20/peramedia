"use client";

import { useEffect, useState } from "react";

const DOCK_SECTIONS = [
  { id: "intro-section", num: "01", label: "INTRO" },
  { id: "services", num: "02", label: "SERVICES" },
  { id: "work", num: "03", label: "WORK" },
  { id: "process", num: "04", label: "PROCESS" },
  { id: "about", num: "05", label: "ABOUT" },
];

export default function HomeSectionDock() {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState("intro-section");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateActiveSection = () => {
      const y = window.scrollY;
      setVisible(y > 420);

      const probe = window.innerHeight * 0.36;
      let current = DOCK_SECTIONS[0].id;
      for (let i = 0; i < DOCK_SECTIONS.length; i++) {
        const el = document.getElementById(DOCK_SECTIONS[i].id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probe) {
          current = DOCK_SECTIONS[i].id;
        }
      }
      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    // Magnetic pull on primary buttons & .project-open arrows
    let cleanupMagnet = () => {};
    if (!reduced && window.matchMedia("(pointer: fine)").matches) {
      const targets = Array.from(
        document.querySelectorAll(".button, .nav-cta, .project-open")
      );
      const handlers = targets.map((el) => {
        const onMove = (e) => {
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width * 0.5)) * 0.26;
          const dy = (e.clientY - (rect.top + rect.height * 0.5)) * 0.26;
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
          el.classList.add("is-magnetic");
        };
        const onLeave = () => {
          el.style.transform = "";
          el.classList.remove("is-magnetic");
        };
        el.addEventListener("pointermove", onMove, { passive: true });
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
          el.style.transform = "";
        };
      });
      cleanupMagnet = () => handlers.forEach((fn) => fn());
    }

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      cleanupMagnet();
    };
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveId(id);
    const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 82);
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <nav
      className={`home-section-dock${visible ? " is-visible" : ""}`}
      aria-label="Page section progress"
    >
      {DOCK_SECTIONS.map((sec) => (
        <button
          key={sec.id}
          type="button"
          className={activeId === sec.id ? "is-active" : undefined}
          onClick={() => scrollTo(sec.id)}
        >
          <span>{sec.num}</span>
          <b>{sec.label}</b>
        </button>
      ))}
    </nav>
  );
}
