"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PhoneInput } from "react-international-phone";
import FlyThrough3D from "@/components/FlyThrough3D";
import GenieScroll from "@/components/GenieScroll";
import LiquidCursor from "@/components/LiquidCursor";
import ParticleDisintegration from "@/components/ParticleDisintegration";
import { Arrow, Footer, Navbar } from "@/components/SiteChrome";
import SoundEngine from "@/components/SoundEngine";
import { studioInfo } from "@/lib/studioData";

function buildWhatsAppHref(text) {
  const digits = (studioInfo.phone || "").replace(/\D/g, "");
  const encoded = encodeURIComponent(text);
  return digits
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://api.whatsapp.com/send?text=${encoded}`;
}

export default function ContactExperience() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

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

  const phoneDigits = phone.replace(/\D/g, "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setStatus("error");
      setErrorMsg("Please enter your name.");
      return;
    }
    if (phoneDigits.length < 7) {
      setStatus("error");
      setErrorMsg("Please enter a valid phone number with country code.");
      return;
    }
    if (!query.trim()) {
      setStatus("error");
      setErrorMsg("Please tell us briefly about your query.");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          message: query.trim(),
        }),
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Could not send inquiry. Please try again.");
      }
      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setQuery("");
      window.dispatchEvent(
        new CustomEvent("peramedia:disintegrate", {
          detail: { selector: ".contact-form-card" },
        })
      );
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Could not send inquiry. Please try again.");
    }
  };

  const whatsappPreviewText = query.trim()
    ? `Hi Peramedia!${name.trim() ? ` I'm ${name.trim()}.` : ""}${phone.trim() ? ` Phone: ${phone.trim()}` : ""}${email.trim() ? ` | Email: ${email.trim()}` : ""}\n\nQuery: ${query.trim()}`
    : "Hi Peramedia! I'd like to connect regarding a project (Web / 3D / Automation / AI).";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(studioInfo.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      <FlyThrough3D />
      <GenieScroll />
      <Navbar currentPage="contact" />

      <main className="contact-page" id="top">
        <section className="contact-page-hero section-wrap">
          <div className="hero-inner contact-hero-inner">
            <div className="contact-page-grid">
              {/* Left Column: Crystal-Clear Direct Ways to Reach Us */}
              <div className="contact-page-left">
                <p className="eyebrow">
                  <span className="status-dot" /> 01 / CONTACT PERAMEDIA <b>·</b> OPEN FOR 2021
                </p>
                <h1>
                  Let&apos;s build
                  <br />
                  something <span>together</span>
                  <span className="hero-period">.</span>
                </h1>
                <p className="contact-page-lead">
                  Have a website, 3D experience, WhatsApp bot, or AI system in mind? Fill out the
                  quick form or message us directly on WhatsApp — no pitch deck required.
                </p>

                {/* Primary WhatsApp Card */}
                <a
                  href={buildWhatsAppHref(whatsappPreviewText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-wa-card"
                >
                  <div className="contact-wa-top">
                    <span className="contact-wa-badge">FASTEST RESPONSE · WHATSAPP</span>
                    <Arrow diagonal />
                  </div>
                  <strong>Chat with us on WhatsApp</strong>
                  <p>
                    Instant direct conversation — share your idea, voice note, or reference links
                    in seconds.
                  </p>
                </a>

                {/* Other Direct Channels */}
                <div className="contact-channels-grid">
                  <div className="contact-channel-card">
                    <span className="contact-channel-label">EMAIL STUDIO</span>
                    <a href={`mailto:${studioInfo.email}`} className="contact-channel-val">
                      {studioInfo.email}
                    </a>
                    <div className="contact-channel-foot">
                      <span>Reply within 2 business days</span>
                      <button type="button" className="about-copy-btn" onClick={handleCopyEmail}>
                        {copiedEmail ? "Copied ✓" : "Copy"}
                      </button>
                    </div>
                  </div>

                  <div className="contact-channel-card">
                    <span className="contact-channel-label">PHONE &amp; CALLBACK</span>
                    {studioInfo.phone ? (
                      <a
                        href={`tel:${studioInfo.phone.replace(/\s+/g, "")}`}
                        className="contact-channel-val"
                      >
                        {studioInfo.phone}
                      </a>
                    ) : (
                      <span className="contact-channel-val">Request via form →</span>
                    )}
                    <div className="contact-channel-foot">
                      <span>{studioInfo.location}</span>
                      <span>MON – SAT</span>
                    </div>
                  </div>

                  <a
                    href={studioInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-channel-card contact-channel-link"
                  >
                    <span className="contact-channel-label">GITHUB</span>
                    <span className="contact-channel-val">
                      Explore codebases <Arrow diagonal />
                    </span>
                  </a>

                  <a
                    href={studioInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-channel-card contact-channel-link"
                  >
                    <span className="contact-channel-label">LINKEDIN</span>
                    <span className="contact-channel-val">
                      Connect with us <Arrow diagonal />
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Column: Clean, Basic Mandatory-Phone Form */}
              <div className="contact-form-card">
                <div className="preview-top">
                  <span>QUICK INQUIRY FORM</span>
                  <span>UNDER 60 SECONDS</span>
                </div>

                <form className="contact-page-form" onSubmit={handleSubmit} noValidate>
                  <label className="contact-field">
                    <span>
                      Your Name <b>*</b>
                    </span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      maxLength={100}
                      placeholder="e.g. Aarav Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </label>

                  <div className="contact-field">
                    <span>
                      Phone Number (with country code) <b>*</b>
                    </span>
                    <PhoneInput
                      defaultCountry="in"
                      value={phone}
                      onChange={(val) => setPhone(val)}
                      inputProps={{
                        name: "phone",
                        required: true,
                        autoComplete: "tel",
                        placeholder: "98765 43210",
                      }}
                      className="peramedia-phone-input"
                    />
                  </div>

                  <label className="contact-field">
                    <span>
                      Email ID <i>(Optional)</i>
                    </span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      maxLength={254}
                      placeholder="you@company.com (optional)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>

                  <label className="contact-field">
                    <span>
                      Your Query <b>*</b>
                    </span>
                    <textarea
                      name="message"
                      rows={4}
                      maxLength={5000}
                      placeholder="Tell us what you want to build or automate (website, 3D site, WhatsApp bot, Instagram funnel, AI tool)..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      required
                    />
                  </label>

                  {status !== "idle" && (
                    <p
                      className={`form-status form-status-${status}`}
                      role="status"
                      aria-live="polite"
                    >
                      {status === "success"
                        ? "Inquiry sent! We'll reach out on your phone or email shortly."
                        : status === "error"
                          ? errorMsg
                          : "Sending your inquiry..."}
                    </p>
                  )}

                  <div className="contact-form-actions">
                    <button
                      type="submit"
                      className="button button-dark"
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? "Sending..." : "Send inquiry"}{" "}
                      <Arrow diagonal />
                    </button>

                    <a
                      href={buildWhatsAppHref(whatsappPreviewText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button contact-wa-btn"
                    >
                      Send via WhatsApp <Arrow diagonal />
                    </a>
                  </div>
                </form>

                <div className="contact-form-foot">
                  <span>100% CONFIDENTIAL · ZERO SPAM</span>
                  <Link href="/services">Explore services →</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer currentPage="contact" />
      <ParticleDisintegration />
      <LiquidCursor />
      <SoundEngine />
    </>
  );
}
