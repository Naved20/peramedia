"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = [
  "a",
  "button",
  "summary",
  ".service-row",
  ".project-visual",
  ".about-mark",
  ".about-hero-art-frame",
  ".about-timeline-row",
  ".about-cap-card",
  ".about-connect-card",
  ".about-stack-chip",
  ".problem-row",
  ".services-stage-card",
  ".services-catalog-card",
  ".services-flow-node",
  ".services-scope-chip",
  ".process-kinetic-step",
  ".process-chapter",
  ".process-cadence-day",
  ".process-gate-item",
  ".contact-wa-card",
  ".contact-channel-card",
  ".problem-toggle-btn",
  ".home-section-dock button",
].join(", ");

export default function SoundEngine() {
  const [muted, setMuted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const mutedRef = useRef(false);
  const ctxRef = useRef(null);
  const noiseBufferRef = useRef(null);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const getCtx = () => {
      if (mutedRef.current) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      if (ctxRef.current.state === "suspended") {
        ctxRef.current.resume().catch(() => {});
      }
      if (ctxRef.current.state === "running") {
        setUnlocked(true);
      }
      return ctxRef.current;
    };

    const getNoiseBuffer = (ctx) => {
      if (noiseBufferRef.current && noiseBufferRef.current.sampleRate === ctx.sampleRate) {
        return noiseBufferRef.current;
      }
      const length = Math.floor(ctx.sampleRate * 0.6);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      noiseBufferRef.current = buffer;
      return buffer;
    };

    const vibrate = (pattern) => {
      if (mutedRef.current) return;
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        try {
          navigator.vibrate(pattern);
        } catch {
          // Ignore browsers that disallow vibrate outside direct gestures
        }
      }
    };

    // 1. Soft tactile click + haptic tap
    const playClick = (strong = false) => {
      vibrate(strong ? 15 : 8);
      const ctx = getCtx();
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(strong ? 230 : 190, now);
      osc.frequency.exponentialRampToValueAtTime(strong ? 68 : 82, now + 0.055);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(strong ? 0.11 : 0.075, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);

      // Crisp upper transient
      const ping = ctx.createOscillator();
      const pingGain = ctx.createGain();
      ping.type = "sine";
      ping.frequency.setValueAtTime(strong ? 1320 : 1080, now);
      ping.frequency.exponentialRampToValueAtTime(640, now + 0.025);
      pingGain.gain.setValueAtTime(0.0001, now);
      pingGain.gain.linearRampToValueAtTime(strong ? 0.035 : 0.022, now + 0.003);
      pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
      ping.connect(pingGain);
      pingGain.connect(ctx.destination);
      ping.start(now);
      ping.stop(now + 0.035);
    };

    // 2. Micro glassy hover tick + subtle haptic pulse
    const playHoverTick = () => {
      vibrate(4);
      const ctx = getCtx();
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(760, now);
      osc.frequency.exponentialRampToValueAtTime(1140, now + 0.024);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.024, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.034);
    };

    // 3. Liquid cursor velocity shimmer
    const playCursorGlide = (speed) => {
      const ctx = getCtx();
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;

      const norm = Math.min(1, speed / 70);
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      const baseFreq = 260 + norm * 240;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.18, now + 0.07);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(520 + norm * 420, now);
      filter.Q.setValueAtTime(2.5, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.009 + norm * 0.012, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    };

    // 4. Scroll / 3D fly-through & genie air whoosh + gentle haptic tick
    const playScrollWhoosh = (velocity) => {
      vibrate(5);
      const ctx = getCtx();
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;
      const intensity = Math.min(1, Math.abs(velocity) / 110);

      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(160 + intensity * 260, now);
      filter.frequency.exponentialRampToValueAtTime(95, now + 0.14);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.012 + intensity * 0.022, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.16);
    };

    // 5. Granular particle disintegration shimmer + ripple haptic pattern
    const playDisintegrate = () => {
      vibrate([12, 24, 18, 26, 10]);
      const ctx = getCtx();
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;

      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.setValueAtTime(1.8, now);
      filter.frequency.setValueAtTime(2200, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.34);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.38);

      // Subtle crystalline dust partials
      const notes = [880, 1174, 1480];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const t = now + idx * 0.042;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.88, t + 0.12);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.015, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.14);
      });
    };

    let lastCursorSound = 0;
    let lastHoverSound = 0;
    let lastScrollSound = 0;
    let lastScrollY = window.scrollY;
    let prevX = null;
    let prevY = null;
    let lastHoveredEl = null;

    const unlock = () => {
      const ctx = getCtx();
      if (ctx && ctx.state === "running") {
        setUnlocked(true);
      }
    };

    const onPointerDown = (e) => {
      unlock();
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest(".sound-toggle")) return;

      const isWave = Boolean(
        target?.closest(".project-visual, .about-mark, .about-hero-art-frame")
      );
      if (isWave) {
        playDisintegrate();
        return;
      }
      const isStrong = Boolean(
        target?.closest(".button, .nav-cta, .about-filter-pill, .about-art-switcher button")
      );
      playClick(isStrong);
    };

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const now = performance.now();

      if (prevX !== null && prevY !== null) {
        const speed = Math.hypot(e.clientX - prevX, e.clientY - prevY);
        if (speed > 20 && now - lastCursorSound > 105) {
          lastCursorSound = now;
          playCursorGlide(speed);
        }
      }
      prevX = e.clientX;
      prevY = e.clientY;

      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null;
      if (target && target !== lastHoveredEl && now - lastHoverSound > 70) {
        lastHoveredEl = target;
        lastHoverSound = now;
        playHoverTick();
      } else if (!target) {
        lastHoveredEl = null;
      }
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const velocity = currentY - lastScrollY;
      lastScrollY = currentY;

      const now = performance.now();
      if (Math.abs(velocity) > 22 && now - lastScrollSound > 150) {
        lastScrollSound = now;
        playScrollWhoosh(velocity);
      }
    };

    const onDisintegrate = () => {
      playDisintegrate();
    };

    const onToggle = () => {
      playClick(false);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    window.addEventListener("peramedia:disintegrate", onDisintegrate);
    document.addEventListener("toggle", onToggle, true);

    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("peramedia:disintegrate", onDisintegrate);
      document.removeEventListener("toggle", onToggle, true);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const handleToggle = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    mutedRef.current = nextMuted;

    if (!nextMuted) {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        try {
          navigator.vibrate([10, 20, 14]);
        } catch {
          // Ignore
        }
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        if (!ctxRef.current) ctxRef.current = new AudioCtx();
        ctxRef.current.resume().then(() => {
          setUnlocked(true);
          const ctx = ctxRef.current;
          if (!ctx) return;
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.05, now + 0.01);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.11);
        }).catch(() => {});
      }
    }
  };

  return (
    <button
      type="button"
      className={`sound-toggle${muted ? " is-muted" : ""}${unlocked ? " is-live" : ""}`}
      onClick={handleToggle}
      aria-pressed={!muted}
      aria-label={muted ? "Enable website audio and haptic feedback" : "Mute website audio and haptic feedback"}
      title={muted ? "Turn sound & haptics on" : "Turn sound & haptics off"}
    >
      <span className="sound-bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{muted ? "FX OFF" : "SOUND + HAPTIC"}</span>
    </button>
  );
}
