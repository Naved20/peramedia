"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { studioInfo } from "@/lib/studioData";

export function Arrow({ diagonal = false }) {
  return (
    <span className={diagonal ? "arrow arrow-diagonal" : "arrow"} aria-hidden="true">
      {diagonal ? "↗" : "→"}
    </span>
  );
}

function scrollToTopInstant() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

export function Navbar({ currentPage = "home" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const homePrefix = currentPage === "home" ? "" : "/";

  const handleHomeClick = (e) => {
    closeMenu();
    if (currentPage === "home") {
      e.preventDefault();
      scrollToTopInstant();
    }
  };

  const handleAboutClick = (e) => {
    closeMenu();
    if (currentPage === "about") {
      e.preventDefault();
      scrollToTopInstant();
    }
  };

  const handleServicesClick = (e) => {
    closeMenu();
    if (currentPage === "services") {
      e.preventDefault();
      scrollToTopInstant();
    }
  };

  const handleProcessClick = (e) => {
    closeMenu();
    if (currentPage === "process") {
      e.preventDefault();
      scrollToTopInstant();
    }
  };

  const handleContactClick = (e) => {
    closeMenu();
    if (currentPage === "contact") {
      e.preventDefault();
      scrollToTopInstant();
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header${menuOpen ? " menu-open" : ""}${scrolled ? " is-scrolled" : ""}`}>
      <Link
        className="wordmark"
        href="/"
        onClick={handleHomeClick}
        aria-label="Peramedia home"
      >
        <Image src="/logo-mark.png" alt="" className="wordmark-logo" width={20} height={25} priority />
        <span>
          PERAMEDIA<span className="wordmark-dot">.</span>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link
          href="/"
          onClick={handleHomeClick}
          className={currentPage === "home" ? "is-nav-active" : undefined}
          aria-current={currentPage === "home" ? "page" : undefined}
        >
          Home
        </Link>
        <Link
          href="/services"
          onClick={handleServicesClick}
          className={currentPage === "services" ? "is-nav-active" : undefined}
          aria-current={currentPage === "services" ? "page" : undefined}
        >
          Services
        </Link>
        <Link
          href="/process"
          onClick={handleProcessClick}
          className={currentPage === "process" ? "is-nav-active" : undefined}
          aria-current={currentPage === "process" ? "page" : undefined}
        >
          Process
        </Link>
        <Link
          href="/about"
          onClick={handleAboutClick}
          className={currentPage === "about" ? "is-nav-active" : undefined}
          aria-current={currentPage === "about" ? "page" : undefined}
        >
          About
        </Link>
        <Link
          href="/contact"
          onClick={handleContactClick}
          className={currentPage === "contact" ? "is-nav-active" : undefined}
          aria-current={currentPage === "contact" ? "page" : undefined}
        >
          Contact
        </Link>
      </nav>
      <Link className="nav-cta" href="/contact" onClick={handleContactClick}>
        Start a project <Arrow diagonal />
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
      <nav className="mobile-nav" aria-label="Mobile navigation" inert={!menuOpen}>
        <Link
          href="/"
          onClick={handleHomeClick}
          aria-current={currentPage === "home" ? "page" : undefined}
        >
          Home <Arrow diagonal />
        </Link>
        <Link
          href="/services"
          onClick={handleServicesClick}
          aria-current={currentPage === "services" ? "page" : undefined}
        >
          Services <Arrow diagonal />
        </Link>
        <Link
          href="/process"
          onClick={handleProcessClick}
          aria-current={currentPage === "process" ? "page" : undefined}
        >
          Process <Arrow diagonal />
        </Link>
        <Link
          href="/about"
          onClick={handleAboutClick}
          aria-current={currentPage === "about" ? "page" : undefined}
        >
          About <Arrow diagonal />
        </Link>
        <Link
          href="/contact"
          onClick={handleContactClick}
          aria-current={currentPage === "contact" ? "page" : undefined}
        >
          Contact <Arrow diagonal />
        </Link>
        <p>SOFTWARE STUDIO, Bengaluru</p>
      </nav>
    </header>
  );
}

export function Footer({ currentPage = "home" }) {
  const homePrefix = currentPage === "home" ? "" : "/";

  return (
    <footer className="footer">
      <div className="footer-top section-wrap">
        <div className="footer-brand">
          <Link className="wordmark" href={currentPage === "home" ? "#top" : "/"}>
            <Image src="/logo-mark.png" alt="" className="wordmark-logo" width={20} height={25} />
            <span>
              PERAMEDIA<span className="wordmark-dot">.</span>
            </span>
          </Link>
          <p>
            Software for businesses
            <br />
            ready to move forward.
          </p>
          <span className="footer-location">
            <i className="status-dot" /> INDEPENDENT STUDIO · INDIA
          </span>
        </div>
        <div className="footer-links">
          <div>
            <span className="footer-label">EXPLORE</span>
            <Link href={`${homePrefix}#work`}>Work</Link>
            <Link href="/services" aria-current={currentPage === "services" ? "page" : undefined}>
              Services
            </Link>
            <Link href="/process" aria-current={currentPage === "process" ? "page" : undefined}>
              Process
            </Link>
            <Link href="/about" aria-current={currentPage === "about" ? "page" : undefined}>
              About
            </Link>
            <Link href="/contact" aria-current={currentPage === "contact" ? "page" : undefined}>
              Contact
            </Link>
          </div>
          <div>
            <span className="footer-label">ELSEWHERE</span>
            <a href={studioInfo.github} target="_blank" rel="noreferrer">
              GitHub <Arrow diagonal />
            </a>
            <a href={studioInfo.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom section-wrap">
        <span>© 2021 PERAMEDIA</span>
        <span>
          SOFTWARE THAT MOVES YOU FORWARD <b>↗</b>
        </span>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
