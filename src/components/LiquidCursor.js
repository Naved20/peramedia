"use client";

import { useEffect, useRef } from "react";

const TRAIL_COUNT = 7;

export default function LiquidCursor() {
  const containerRef = useRef(null);
  const blobRefs = useRef([]);
  const coreRef = useRef(null);
  const ringRef = useRef(null);
  const dropRefs = useRef([]);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const root = document.documentElement;
    root.classList.add("has-liquid-cursor");

    const mouse = { x: -200, y: -200, active: false };
    const prevMouse = { x: -200, y: -200 };
    const nodes = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
    }));
    const drops = Array.from({ length: 6 }, () => ({
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
      size: 10,
    }));

    let hoverScale = 1;
    let targetHoverScale = 1;
    let isDark = false;
    let isInteractive = false;
    let isHidden = false;
    let pressAmount = 0;
    let rafId = null;

    const updateSurfaceState = (x, y) => {
      const el = document.elementFromPoint(x, y);
      if (!el) return;
      isDark = Boolean(
        el.closest(
          ".marquee, .big-cta, .footer, .button-dark, .about-metrics-band, .about-connect, .about-year-card, .about-filter-pill.is-active, .services-stage-card, .services-scope-summary, .process-terminal, .process-contrast, .process-cadence-day.is-active, .home-section-dock, .sound-toggle:not(.is-muted), .nav-cta:hover"
        )
      );
      isInteractive = Boolean(
        el.closest(
          "a, button, summary, input, select, textarea, .service-row, .project-visual, .about-mark, .problem-row, .about-timeline-row, .about-cap-card, .about-connect-card, .about-hero-art-frame, .services-stage-card, .services-catalog-card, .services-flow-node, .process-kinetic-step, .process-chapter, .process-cadence-day, .process-gate-item, .contact-wa-card, .contact-channel-card"
        )
      );
      isHidden = Boolean(el.closest("input, textarea, select"));
      targetHoverScale = isInteractive ? 1.55 : 1;

      if (containerRef.current) {
        containerRef.current.dataset.tone = isDark ? "dark" : "light";
        containerRef.current.dataset.interactive = isInteractive
          ? "true"
          : "false";
        containerRef.current.dataset.active =
          mouse.active && !isHidden ? "true" : "false";
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.active) {
        mouse.active = true;
        prevMouse.x = e.clientX;
        prevMouse.y = e.clientY;
        nodes.forEach((n) => {
          n.x = e.clientX;
          n.y = e.clientY;
        });
      }
      updateSurfaceState(e.clientX, e.clientY);
    };

    const onPointerDown = (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      pressAmount = 1;
      for (let i = 0; i < drops.length; i++) {
        const angle = (Math.PI * 2 * i) / drops.length + Math.random() * 0.6;
        const speed = 2.6 + Math.random() * 3.4;
        drops[i].x = e.clientX;
        drops[i].y = e.clientY;
        drops[i].vx = Math.cos(angle) * speed;
        drops[i].vy = Math.sin(angle) * speed;
        drops[i].life = 1;
        drops[i].maxLife = 0.45 + Math.random() * 0.25;
        drops[i].size = 7 + Math.random() * 7;
      }
    };

    const onPointerLeave = () => {
      mouse.active = false;
      if (containerRef.current) {
        containerRef.current.dataset.active = "false";
      }
    };

    const onScroll = () => {
      if (mouse.active) {
        updateSurfaceState(mouse.x, mouse.y);
      }
    };

    const animate = () => {
      const dx = mouse.x - prevMouse.x;
      const dy = mouse.y - prevMouse.y;
      const speed = Math.min(Math.hypot(dx, dy), 48);
      const angle = Math.atan2(dy, dx);
      prevMouse.x = mouse.x;
      prevMouse.y = mouse.y;

      hoverScale += (targetHoverScale - hoverScale) * 0.14;
      pressAmount *= 0.86;

      // Head blob follows pointer tightly; tail blobs chain with elastic lag
      nodes[0].x += (mouse.x - nodes[0].x) * 0.34;
      nodes[0].y += (mouse.y - nodes[0].y) * 0.34;

      for (let i = 1; i < TRAIL_COUNT; i++) {
        const prev = nodes[i - 1];
        const curr = nodes[i];
        const ease = 0.32 - i * 0.022;
        curr.x += (prev.x - curr.x) * ease;
        curr.y += (prev.y - curr.y) * ease;
      }

      const stretch = 1 + speed * 0.022;
      const squash = Math.max(0.62, 1 / Math.sqrt(stretch));

      for (let i = 0; i < TRAIL_COUNT; i++) {
        const el = blobRefs.current[i];
        if (!el) continue;
        const n = nodes[i];
        const falloff = 1 - i / (TRAIL_COUNT + 1.4);
        const pressBoost = i === 0 ? 1 + pressAmount * 0.32 : 1;
        const baseSize = (30 * falloff + 4) * hoverScale * pressBoost;
        const sx = i === 0 ? stretch : 1 + (speed * 0.012 * falloff);
        const sy = i === 0 ? squash : Math.max(0.7, 1 - speed * 0.006 * falloff);
        el.style.width = `${baseSize}px`;
        el.style.height = `${baseSize}px`;
        el.style.transform = `translate3d(${n.x}px, ${n.y}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${sx}, ${sy})`;
      }

      // Click splash droplets inside the same gooey SVG filter
      for (let i = 0; i < drops.length; i++) {
        const el = dropRefs.current[i];
        const d = drops[i];
        if (!el) continue;
        if (d.life > 0.01) {
          d.x += d.vx;
          d.y += d.vy;
          d.vx *= 0.91;
          d.vy *= 0.91;
          d.life -= 0.016 / d.maxLife;
          const r = Math.max(0, d.size * d.life);
          el.style.opacity = `${Math.min(1, d.life * 1.4)}`;
          el.style.width = `${r * 2}px`;
          el.style.height = `${r * 2}px`;
          el.style.transform = `translate3d(${d.x}px, ${d.y}px, 0) translate(-50%, -50%)`;
        } else {
          el.style.opacity = "0";
        }
      }

      // Crisp inner precision dot (outside blur filter)
      if (coreRef.current) {
        const dotScale = isInteractive ? 1.4 : 1 - pressAmount * 0.25;
        coreRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      // Crisp outer halo ring that trails slightly
      if (ringRef.current) {
        const ringNode = nodes[1];
        const ringSize = (isInteractive ? 54 : 38) + pressAmount * 14;
        ringRef.current.style.width = `${ringSize}px`;
        ringRef.current.style.height = `${ringSize}px`;
        ringRef.current.style.transform = `translate3d(${ringNode.x}px, ${ringNode.y}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${1 + speed * 0.008}, ${Math.max(0.84, 1 - speed * 0.004)})`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      root.classList.remove("has-liquid-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="liquid-cursor"
      data-tone="light"
      data-interactive="false"
      data-active="false"
      aria-hidden="true"
    >
      <svg className="liquid-cursor-defs" width="0" height="0">
        <defs>
          <filter id="peramedia-liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div className="liquid-cursor-goo">
        {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
          <span
            key={i}
            className="liquid-blob"
            ref={(el) => {
              blobRefs.current[i] = el;
            }}
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <span
            key={`drop-${i}`}
            className="liquid-drop"
            ref={(el) => {
              dropRefs.current[i] = el;
            }}
          />
        ))}
      </div>

      <span ref={ringRef} className="liquid-cursor-ring" />
      <span ref={coreRef} className="liquid-cursor-core" />
    </div>
  );
}
