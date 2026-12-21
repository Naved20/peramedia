"use client";

import { useEffect } from "react";

const GENIE_SELECTORS = [
  ".intro-grid",
  ".services-layout",
  ".project-card",
  ".problem-list",
  ".process-steps",
  ".why-list",
  ".about",
  ".big-cta-inner",
  ".contact-heading",
  ".form-wrap",
  ".about-story-grid",
  ".about-timeline",
  ".about-work-card",
  ".about-cap-grid",
  ".about-principles-layout",
  ".about-connect-grid",
  ".services-catalog-layout",
  ".services-flow-stage",
  ".services-scope-grid",
  ".process-contrast-table",
  ".process-cadence-grid",
  ".process-readiness-box",
  ".contact-page-grid",
].join(", ");

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function easeInCubic(t) {
  return t * t * t;
}

export default function GenieScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const elements = Array.from(document.querySelectorAll(GENIE_SELECTORS));
    if (!elements.length) return;

    // Store per-element smoothed state so genie bends fluidly with inertia
    const states = elements.map((el, index) => {
      el.classList.add("genie-target");
      return {
        el,
        index,
        top: 0,
        height: 300,
        left: 0,
        width: 300,
        currentT: 0,
        currentDir: 0,
        wasRest: true,
      };
    });

    let vh = window.innerHeight;
    let vw = window.innerWidth;
    let lastScrollY = window.scrollY;
    let smoothVelocity = 0;
    let rafId = null;
    let needsMeasure = true;

    const measure = () => {
      vh = window.innerHeight;
      vw = window.innerWidth;
      const scrollY = window.scrollY;
      for (let i = 0; i < states.length; i++) {
        const s = states[i];
        // Temporarily clear transform so layout measurement is exact
        const prevTransform = s.el.style.transform;
        const prevClip = s.el.style.clipPath;
        s.el.style.transform = "";
        s.el.style.clipPath = "";
        const rect = s.el.getBoundingClientRect();
        s.top = rect.top + scrollY;
        s.height = Math.max(120, rect.height);
        s.left = rect.left;
        s.width = Math.max(120, rect.width);
        s.el.style.transform = prevTransform;
        s.el.style.clipPath = prevClip;
      }
      needsMeasure = false;
    };

    const markMeasure = () => {
      needsMeasure = true;
    };

    // Re-measure when details accordions expand/collapse or images load
    const onResize = () => markMeasure();
    const onToggle = () => {
      window.setTimeout(markMeasure, 40);
    };

    // Gentle genie highlight when clicking nav anchor links
    const onAnchorClick = (e) => {
      const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      target.classList.remove("genie-dock-pulse");
      void target.offsetWidth;
      target.classList.add("genie-dock-pulse");
      window.setTimeout(() => target.classList.remove("genie-dock-pulse"), 900);
    };

    const update = () => {
      if (needsMeasure) measure();

      const scrollY = window.scrollY;
      const velocity = scrollY - lastScrollY;
      lastScrollY = scrollY;
      smoothVelocity += (velocity - smoothVelocity) * 0.14;
      const velBoost = Math.min(0.28, Math.abs(smoothVelocity) * 0.0045);

      const vpCenter = scrollY + vh * 0.5;
      const isMobile = vw < 760;

      for (let i = 0; i < states.length; i++) {
        const s = states[i];
        const elCenter = s.top + s.height * 0.5;
        const normDist = (elCenter - vpCenter) / (vh * 0.58 + s.height * 0.34);

        // Generous crisp reading zone in center of viewport
        const deadZone = isMobile ? 0.36 : 0.42;
        const absD = Math.abs(normDist);
        let targetT = 0;
        if (absD > deadZone) {
          targetT = clamp((absD - deadZone) / (1.05 - deadZone), 0, 1);
        }

        const dir = normDist >= 0 ? 1 : -1;
        s.currentT += (targetT - s.currentT) * 0.14;
        s.currentDir += (dir - s.currentDir) * 0.18;

        const t = s.currentT;
        if (t < 0.008) {
          if (!s.wasRest) {
            s.el.style.transform = "";
            s.el.style.clipPath = "";
            s.el.style.opacity = "";
            s.el.style.transformOrigin = "";
            s.wasRest = true;
          }
          continue;
        }

        s.wasRest = false;
        const e = easeInCubic(t);
        const eff = clamp(e + velBoost * t, 0, 1);

        // Horizontal pull toward viewport center dock point
        const elCenterX = s.left + s.width * 0.5;
        const pullToCenterX = (vw * 0.5 - elCenterX) * eff * (isMobile ? 0.12 : 0.24);

        // Genie funnel pinch: far edge narrows sharply like being sucked into a lamp
        const pinchPct = eff * (isMobile ? 16 : 26);
        const pinchEdge = Math.max(0, pinchPct * 0.42);
        const exitingTop = s.currentDir < 0;

        // Top vs bottom trapezoid polygon creates the authentic macOS genie funnel
        const clipPath = exitingTop
          ? `polygon(${pinchPct.toFixed(2)}% 0%, ${(100 - pinchPct).toFixed(2)}% 0%, ${(100 - pinchEdge).toFixed(2)}% 100%, ${pinchEdge.toFixed(2)}% 100%)`
          : `polygon(${pinchEdge.toFixed(2)}% 0%, ${(100 - pinchEdge).toFixed(2)}% 0%, ${(100 - pinchPct).toFixed(2)}% 100%, ${pinchPct.toFixed(2)}% 100%)`;

        const scaleX = 1 - eff * (isMobile ? 0.11 : 0.18);
        const scaleY = 1 + eff * (isMobile ? 0.06 : 0.11);
        const translateY = exitingTop ? -eff * 28 : eff * 34;
        const rotX = exitingTop ? eff * 16 : -eff * 16;
        const skewSign = elCenterX < vw * 0.5 ? 1 : -1;
        const skewX = skewSign * (exitingTop ? 1 : -1) * eff * (isMobile ? 2.2 : 4.2);
        const opacity = 1 - eff * 0.28;

        s.el.style.transformOrigin = exitingTop ? "50% 0%" : "50% 100%";
        s.el.style.clipPath = clipPath;
        s.el.style.transform = `perspective(1150px) translate3d(${pullToCenterX.toFixed(1)}px, ${translateY.toFixed(1)}px, ${(-eff * 80).toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) skewX(${skewX.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
        s.el.style.opacity = opacity.toFixed(3);
      }

      rafId = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(() => markMeasure());
    ro.observe(document.body);

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("load", markMeasure);
    document.addEventListener("toggle", onToggle, true);
    document.addEventListener("click", onAnchorClick);
    rafId = requestAnimationFrame(update);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", markMeasure);
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("click", onAnchorClick);
      if (rafId) cancelAnimationFrame(rafId);
      for (let i = 0; i < states.length; i++) {
        const el = states[i].el;
        el.classList.remove("genie-target", "genie-dock-pulse");
        el.style.transform = "";
        el.style.clipPath = "";
        el.style.opacity = "";
        el.style.transformOrigin = "";
      }
    };
  }, []);

  return null;
}
