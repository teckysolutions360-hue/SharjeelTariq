<<<<<<< HEAD
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import logoImage from "../public/logo.webp";

const THEME_STORAGE_KEY = "sharjeel-portfolio-theme";
const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "ai-lab", label: "AI Lab" },
  { id: "work", label: "Work" },
  { id: "faq", label: "FAQ" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [darkMode, setDarkMode] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const useDarkTheme = savedTheme === "dark";
    document.documentElement.dataset.theme = useDarkTheme ? "dark" : "light";
    setDarkMode(useDarkTheme);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS
      .map(({ id }) => document.getElementById(id))
      .concat(document.getElementById("contact"))
      .filter(Boolean);
    let frame = 0;

    function updateActiveSection() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
          setActiveSection("contact");
          return;
        }

        const marker = window.innerHeight * 0.32;
        const current = sections.find((section) => {
          const bounds = section.getBoundingClientRect();
          return bounds.top <= marker && bounds.bottom > marker;
        });

        if (current) {
          setActiveSection(current.id);
        } else if (window.scrollY < window.innerHeight * 0.4) {
          setActiveSection("about");
        }
      });
    }

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    updateActiveSection();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  function toggleTheme() {
    const nextTheme = darkMode ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    setDarkMode(nextTheme === "dark");
  }

  return (
    <nav className="nav" aria-label="Primary navigation">
      <div className="wrap nav-inner">
        <a className="logo" href="#top" aria-label="Sharjeel Tariq home" onClick={closeMenu}>
=======
import Image from "next/image";
import logoImage from "../public/logo.webp";

export default function Nav() {
  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <a className="logo" href="#top" aria-label="Sharjeel Tariq home">
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
          <Image src={logoImage} alt="Sharjeel Tariq" width={150} height={48} priority />
          <span className="brand-name" aria-hidden="true">
            Sharjeel <em>Tariq</em>
          </span>
        </a>
<<<<<<< HEAD
        <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`} id="primary-navigation">
          {NAV_LINKS.map(({ id, label }) => (
            <a
              href={`#${id}`}
              key={id}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
            aria-pressed={darkMode}
            title={`Switch to ${darkMode ? "light" : "dark"} theme`}
            onClick={toggleTheme}
          >
            {darkMode ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.2 15.4A8.4 8.4 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
              </svg>
            )}
          </button>
          <a
            href="#contact"
            className="nav-cta"
            aria-current={activeSection === "contact" ? "location" : undefined}
            onClick={closeMenu}
          >
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
          <button
            className="nav-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
=======
        <div className="nav-links nav-mobile-hide">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#faq">FAQ</a>
        </div>
        <a href="#contact" className="nav-cta">
          Let&apos;s talk →
        </a>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
      </div>
    </nav>
  );
}
