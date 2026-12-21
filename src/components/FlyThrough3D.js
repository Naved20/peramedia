"use client";

import { useEffect, useRef } from "react";

const STAR_COUNT = 78;
const FRAME_COUNT = 6;
const MAX_Z = 1600;
const FOV = 460;

export default function FlyThrough3D() {
  const canvasRef = useRef(null);
  const progressRef = useRef(null);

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

    // 3D depth particles (dots + subtle hairline crosshairs) strictly in theme palette
    const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
      x: (Math.random() - 0.5) * 1850,
      y: (Math.random() - 0.5) * 1250,
      z: (i / STAR_COUNT) * MAX_Z + Math.random() * 40,
      size: 1.2 + Math.random() * 2.1,
      accent: Math.random() < 0.34,
      cross: Math.random() < 0.14,
      rot: Math.random() * Math.PI,
    }));

    // Architectural wireframe portal frames flying past camera along Z
    const frames = Array.from({ length: FRAME_COUNT }, (_, i) => ({
      z: (i / FRAME_COUNT) * MAX_Z + 120,
      w: 620 + (i % 2) * 180,
      h: 410 + (i % 3) * 90,
      twist: (i % 2 === 0 ? 1 : -1) * 0.045,
      circle: i % 3 === 1,
    }));

    let lastScrollY = window.scrollY;
    let smoothVelocity = 0;
    let smoothScrollY = window.scrollY;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let rafId = null;

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      pointerX = (e.clientX / width - 0.5) * 2;
      pointerY = (e.clientY / height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    // Interactive 3D tilt cards for previews & brand mark
    const tiltTargets = Array.from(
      document.querySelectorAll(
        ".project-visual, .service-preview, .about-mark, .about-stack-panel, .about-hero-art-frame, .services-stage-card, .services-blueprint-panel, .services-scope-summary, .process-terminal, .contact-form-card"
      )
    );
    const tiltCleanups = tiltTargets.map((el) => {
      const onMove = (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const isArt =
          el.classList.contains("about-hero-art-frame") ||
          el.classList.contains("services-stage-card");
        const multX = isArt ? 16 : 10;
        const multY = isArt ? 18 : 12;
        el.style.setProperty("--tilt-rx", `${(-py * multX).toFixed(2)}deg`);
        el.style.setProperty("--tilt-ry", `${(px * multY).toFixed(2)}deg`);
        el.style.setProperty("--tilt-px", `${(px * (isArt ? 20 : 16)).toFixed(1)}px`);
        el.style.setProperty("--tilt-py", `${(py * (isArt ? 16 : 12)).toFixed(1)}px`);
        el.classList.add("is-tilting");
      };
      const onLeave = () => {
        el.style.setProperty("--tilt-rx", "0deg");
        el.style.setProperty("--tilt-ry", "0deg");
        el.style.setProperty("--tilt-px", "0px");
        el.style.setProperty("--tilt-py", "0px");
        el.classList.remove("is-tilting");
      };
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    });

    const hero = document.querySelector(".hero, .about-page-hero, .services-hero, .process-hero, .contact-page-hero");
    const heroInner = document.querySelector(".hero-inner");
    const heroArt = document.querySelector(".hero-backdrop-art");
    const ctaOrbit = document.querySelector(".cta-orbit");

    let t = 0;
    const startTime = performance.now();

    const render = () => {
      t += 0.014;
      const elapsed = (performance.now() - startTime) / 1000;
      // Smooth 3D hyper-entry burst on page load that settles into a gentle continuous 3D glide
      const entryBoost = elapsed < 2.4 ? Math.pow(1 - elapsed / 2.4, 2.2) * 14 : 0;
      const ambientX = Math.sin(t * 0.52) * 0.16;
      const ambientY = Math.cos(t * 0.41) * 0.12;

      const scrollY = window.scrollY;
      const deltaY = scrollY - lastScrollY;
      lastScrollY = scrollY;

      smoothScrollY += (scrollY - smoothScrollY) * 0.14;
      smoothVelocity += (deltaY - smoothVelocity) * 0.16;
      smoothPX += (pointerX - smoothPX) * 0.08;
      smoothPY += (pointerY - smoothPY) * 0.08;

      const camX = smoothPX + ambientX;
      const camY = smoothPY + ambientY;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - height
      );
      const scrollProgress = Math.min(1, Math.max(0, smoothScrollY / maxScroll));

      // Top hairline depth progress bar
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${scrollProgress})`;
      }

      // 3D hero fly-through as user dives into the page + subtle live 3D float on load
      if (hero && heroInner) {
        const heroHeight = hero.offsetHeight || 820;
        const p = Math.min(1, Math.max(0, smoothScrollY / (heroHeight * 0.92)));
        const z = p * 220 + Math.sin(t * 0.65) * 10;
        const rx = p * 9 + camY * -2.6;
        const ry = camX * 3.0;
        const scale = 1 + p * 0.09;
        const opacity = Math.max(0.2, 1 - p * 0.85);
        heroInner.style.transform = `perspective(1200px) translate3d(${(-camX * 12).toFixed(1)}px, ${(p * -34 - camY * 7).toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        heroInner.style.opacity = opacity.toFixed(3);
      }

      if (heroArt) {
        const p = Math.min(1, Math.max(0, smoothScrollY / 900));
        const floatZ = Math.cos(t * 0.6) * 16;
        heroArt.style.transform = `perspective(1300px) translate3d(${(-camX * 26).toFixed(1)}px, ${(p * 95 - camY * 18).toFixed(1)}px, ${(p * 140 + floatZ).toFixed(1)}px) rotateX(${(-camY * 2.4).toFixed(2)}deg) rotateY(${(camX * 4.2).toFixed(2)}deg) scale(${(1.03 + p * 0.14).toFixed(3)})`;
      }

      if (ctaOrbit) {
        ctaOrbit.style.transform = `perspective(900px) rotateX(${(camY * 16).toFixed(1)}deg) rotateY(${(camX * 22).toFixed(1)}deg) rotateZ(${(t * 8 + scrollProgress * 120).toFixed(1)}deg)`;
      }

      // Clear & draw 3D fly-through tunnel
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5 - camX * 85;
      const cy = height * 0.5 - camY * 55;
      const speedZ = smoothVelocity * 2.4 + 2.2 + entryBoost;

      // Subtle architectural depth frames
      for (let i = 0; i < frames.length; i++) {
        const f = frames[i];
        f.z -= speedZ * 0.72;
        if (f.z < 40) f.z += MAX_Z;
        if (f.z > MAX_Z) f.z -= MAX_Z;

        const scale = FOV / (FOV + f.z);
        const alpha =
          Math.sin((1 - f.z / MAX_Z) * Math.PI) *
          (0.085 + Math.min(0.08, Math.abs(smoothVelocity) * 0.002));
        if (alpha <= 0.004) continue;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(f.twist + smoothPX * 0.025 + Math.sin(t + i) * 0.006);
        ctx.scale(scale, scale);
        ctx.lineWidth = Math.max(0.8, 1.15 / Math.max(scale, 0.25));

        if (f.circle) {
          ctx.strokeStyle = `rgba(121, 159, 48, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(0, 0, f.h * 0.78, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.strokeStyle = `rgba(32, 37, 31, ${(alpha * 0.75).toFixed(3)})`;
          const hw = f.w;
          const hh = f.h;
          const tick = 34;
          // Minimal corner brackets (architectural drafting feel)
          ctx.beginPath();
          ctx.moveTo(-hw, -hh + tick);
          ctx.lineTo(-hw, -hh);
          ctx.lineTo(-hw + tick, -hh);

          ctx.moveTo(hw - tick, -hh);
          ctx.lineTo(hw, -hh);
          ctx.lineTo(hw, -hh + tick);

          ctx.moveTo(hw, hh - tick);
          ctx.lineTo(hw, hh);
          ctx.lineTo(hw - tick, hh);

          ctx.moveTo(-hw + tick, hh);
          ctx.lineTo(-hw, hh);
          ctx.lineTo(-hw, hh - tick);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3D nodes & velocity warp streaks
      const streak = Math.min(115, Math.abs(smoothVelocity) * 2.1 + entryBoost * 4.5);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.z -= speedZ;
        if (s.z < 18) {
          s.z += MAX_Z;
          s.x = (Math.random() - 0.5) * 1850;
          s.y = (Math.random() - 0.5) * 1250;
        } else if (s.z > MAX_Z) {
          s.z -= MAX_Z;
        }

        const scale = FOV / (FOV + s.z);
        const sx = cx + s.x * scale;
        const sy = cy + s.y * scale;
        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) {
          continue;
        }

        const depthFade = 1 - s.z / MAX_Z;
        const alpha = depthFade * (s.accent ? 0.34 : 0.16);
        const radius = Math.max(0.6, s.size * scale * 2.2);

        if (streak > 4) {
          const prevZ = Math.min(MAX_Z, s.z + streak * 1.45);
          const prevScale = FOV / (FOV + prevZ);
          const px = cx + s.x * prevScale;
          const py = cy + s.y * prevScale;
          ctx.strokeStyle = s.accent
            ? `rgba(135, 169, 55, ${(alpha * 0.95).toFixed(3)})`
            : `rgba(32, 37, 31, ${(alpha * 0.72).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, radius * 0.7);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }

        if (s.cross) {
          const arm = radius * 2.3;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(s.rot + t * 0.4);
          ctx.strokeStyle = s.accent
            ? `rgba(121, 159, 48, ${(alpha * 1.1).toFixed(3)})`
            : `rgba(32, 37, 31, ${(alpha * 0.85).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(-arm, 0);
          ctx.lineTo(arm, 0);
          ctx.moveTo(0, -arm);
          ctx.lineTo(0, arm);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.fillStyle = s.accent
            ? `rgba(135, 169, 55, ${alpha.toFixed(3)})`
            : `rgba(32, 37, 31, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      tiltCleanups.forEach((fn) => fn());
      if (rafId) cancelAnimationFrame(rafId);
      if (heroInner) {
        heroInner.style.transform = "";
        heroInner.style.opacity = "";
      }
      if (heroArt) heroArt.style.transform = "";
      if (ctaOrbit) ctaOrbit.style.transform = "";
    };
  }, []);

  return (
    <>
      <div className="depth-progress-track" aria-hidden="true">
        <span ref={progressRef} className="depth-progress-bar" />
      </div>
      <canvas ref={canvasRef} className="flythrough-canvas" aria-hidden="true" />
    </>
  );
}
