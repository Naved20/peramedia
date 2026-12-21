"use client";

import { useEffect, useRef } from "react";

const LIGHT_PALETTE = [
  "#20251f",
  "#20251f",
  "#73796d",
  "#87a937",
  "#90b942",
  "#c8ed68",
  "#d7e4bc",
  "#e3e7d9",
];

const ACCENT_PALETTE = [
  "#c8ed68",
  "#c8ed68",
  "#90b942",
  "#799f30",
  "#20251f",
  "#ddf88b",
];

const DARK_PALETTE = [
  "#c8ed68",
  "#c8ed68",
  "#efefe7",
  "#87a937",
  "#73796d",
  "#ddf88b",
];

const MAX_PARTICLES = 1200;

function pickPalette(el) {
  if (!el) return LIGHT_PALETTE;
  if (el.classList.contains("about-mark")) return ACCENT_PALETTE;
  if (
    el.closest(
      ".marquee, .big-cta, .footer, .about-metrics-band, .about-connect, .services-stage-card, .services-scope-summary, .process-terminal, .process-contrast"
    ) ||
    el.classList.contains("button-dark")
  ) {
    return DARK_PALETTE;
  }
  return LIGHT_PALETTE;
}

export default function ParticleDisintegration() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = [];
    const activeDissolves = new WeakMap();
    let rafId = null;
    let lastScrollY = window.scrollY;
    let scrollShedCooldown = 0;

    const spawnParticles = (rect, count, palette, options = {}) => {
      const {
        dirX = 1,
        dirY = -0.6,
        spread = 2.6,
        sizeMin = 1.6,
        sizeMax = 4.6,
        lifeMin = 0.65,
        lifeMax = 1.45,
        wave = false,
        originX = null,
        originY = null,
      } = options;

      const available = MAX_PARTICLES - particles.length;
      const total = Math.min(count, Math.max(0, available));
      if (total <= 0) return;

      for (let i = 0; i < total; i++) {
        const u = Math.random();
        const v = Math.random();
        const px = originX !== null ? originX + (u - 0.5) * rect.width * 0.45 : rect.left + u * rect.width;
        const py = originY !== null ? originY + (v - 0.5) * rect.height * 0.45 : rect.top + v * rect.height;

        const delay = wave ? u * 0.42 + Math.random() * 0.14 : 0;
        const angle = Math.atan2(dirY, dirX) + (Math.random() - 0.5) * 1.45;
        const speed = (0.7 + Math.random() * 1.5) * spread;

        particles.push({
          x: px,
          y: py,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 1.1,
          vy: Math.sin(angle) * speed - Math.random() * 0.85,
          size: sizeMin + Math.random() * (sizeMax - sizeMin),
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 0.72 + Math.random() * 0.28,
          life: 0,
          delay,
          maxLife: lifeMin + Math.random() * (lifeMax - lifeMin),
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.16,
          seed: Math.random() * 6.283,
          square: Math.random() < 0.72,
        });
      }
    };

    // Dramatic non-destructive disintegration + reassembly wave on preview blocks
    const triggerWaveDisintegration = (el, paletteOverride) => {
      if (!el || activeDissolves.has(el)) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;

      const palette = paletteOverride || pickPalette(el);
      const count = rect.width > 300 ? 340 : 210;
      spawnParticles(rect, count, palette, {
        dirX: 1,
        dirY: -0.55,
        spread: 2.9,
        sizeMin: 1.8,
        sizeMax: 5.2,
        lifeMin: 0.85,
        lifeMax: 1.65,
        wave: true,
      });

      el.classList.remove("is-reassembling");
      // Force reflow so rapid triggers animate cleanly
      void el.offsetWidth;
      el.classList.add("is-disintegrating");

      const timer1 = window.setTimeout(() => {
        el.classList.remove("is-disintegrating");
        el.classList.add("is-reassembling");
      }, 620);

      const timer2 = window.setTimeout(() => {
        el.classList.remove("is-reassembling");
        activeDissolves.delete(el);
      }, 1320);

      activeDissolves.set(el, [timer1, timer2]);
    };

    // Click triggers
    const onClick = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      // Full Thanos-style disintegration wave on project visuals & brand mark
      const waveEl = target.closest(".project-visual, .about-mark, .about-hero-art-frame");
      if (waveEl) {
        triggerWaveDisintegration(waveEl);
        return;
      }

      // Crisp particle burst on interactive buttons / links / service rows
      const burstEl = target.closest(
        ".button, .nav-cta, .project-open, .service-row, .project-actions a, .about-filter-pill, .about-cap-card, .about-copy-btn, .services-catalog-card, .services-scope-chip, .process-kinetic-step, .process-gate-item, .process-cadence-day"
      );
      if (burstEl) {
        const rect = burstEl.getBoundingClientRect();
        spawnParticles(rect, 72, pickPalette(burstEl), {
          dirX: (Math.random() > 0.5 ? 1 : -1) * 0.65,
          dirY: -0.9,
          spread: 2.7,
          sizeMin: 1.5,
          sizeMax: 3.8,
          lifeMin: 0.45,
          lifeMax: 0.95,
          originX: e.clientX,
          originY: e.clientY,
        });
      }
    };

    // Custom event fired when user switches service preview item
    const onCustomDisintegrate = (e) => {
      const selector = e.detail?.selector;
      if (!selector) return;
      const el = document.querySelector(selector);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > height) return;
      const dirX = typeof e.detail?.dirX === "number" ? e.detail.dirX : 0.85;
      const dirY = typeof e.detail?.dirY === "number" ? e.detail.dirY : -0.6;
      spawnParticles(rect, 95, pickPalette(el), {
        dirX,
        dirY,
        spread: 2.2,
        sizeMin: 1.4,
        sizeMax: 3.8,
        lifeMin: 0.45,
        lifeMax: 0.95,
        wave: true,
      });
    };

    // Subtle organic scroll-exit dust shedding so scrolling also triggers disintegration
    const shedCandidates = Array.from(
      document.querySelectorAll(".project-visual, .about-mark, .big-cta, .marquee")
    );
    const onScroll = () => {
      const currentY = window.scrollY;
      const velocity = currentY - lastScrollY;
      lastScrollY = currentY;

      const absV = Math.abs(velocity);
      if (absV < 14 || scrollShedCooldown > 0) return;
      scrollShedCooldown = 4;

      const movingDown = velocity > 0;
      for (let i = 0; i < shedCandidates.length; i++) {
        const el = shedCandidates[i];
        const rect = el.getBoundingClientRect();
        const nearTopExit = rect.top < 110 && rect.bottom > 10 && movingDown;
        const nearBottomExit =
          rect.bottom > height - 110 && rect.top < height - 10 && !movingDown;

        if (nearTopExit || nearBottomExit) {
          const bandRect = {
            left: rect.left,
            width: rect.width,
            top: nearTopExit ? Math.max(8, rect.top) : Math.min(height - 32, rect.bottom - 26),
            height: 28,
          };
          spawnParticles(bandRect, Math.min(26, Math.ceil(absV * 0.45)), pickPalette(el), {
            dirX: (Math.random() - 0.5) * 1.4,
            dirY: movingDown ? -1.1 : 1.0,
            spread: 1.9 + Math.min(2.2, absV * 0.03),
            sizeMin: 1.3,
            sizeMax: 3.6,
            lifeMin: 0.55,
            lifeMax: 1.15,
          });
        }
      }
    };

    const tick = () => {
      if (scrollShedCooldown > 0) scrollShedCooldown--;

      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (p.delay > 0) {
          p.delay -= 0.016;
          // Draw faint dormant shimmer just before lifting off
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.24;
          ctx.fillRect(p.x, p.y, p.size, p.size);
          continue;
        }

        p.life += 0.016;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;
        // Curl-like wind turbulence
        p.vx += Math.sin(p.y * 0.018 + p.seed) * 0.055;
        p.vy += Math.cos(p.x * 0.014 + p.seed) * 0.038 - 0.025;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;

        const fade = Math.pow(1 - progress, 1.35);
        const s = p.size * (0.35 + 0.65 * (1 - progress * 0.5));

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha * fade;
        ctx.fillStyle = p.color;
        if (p.square) {
          ctx.fillRect(-s * 0.5, -s * 0.5, s, s);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, s * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    window.addEventListener("peramedia:disintegrate", onCustomDisintegrate);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      window.removeEventListener("peramedia:disintegrate", onCustomDisintegrate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      aria-hidden="true"
    />
  );
}
