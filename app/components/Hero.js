import Image from "next/image";
import heroImage from "../public/hero.webp";

export default function Hero() {
  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Hello, I&apos;m Sharjeel</span>
          <h1>
            I Build <span className="accent hero-script">Digital</span>
            <br />
            Experiences
          </h1>
          <p className="hero-sub">
<<<<<<< HEAD
            I design and build thoughtful websites, SaaS products, and
            AI-powered tools that help businesses move forward.
=======
            Full-Stack Web Developer, AI Expert, SEO Specialist, and Vibe
            Coder. I create pixel-perfect, premium websites that convert.
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary hero-talk">
              Let&apos;s Talk <span aria-hidden="true">-&gt;</span>
            </a>
            <a href="#work" className="btn-ghost">
              View Work
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <b>273+</b>
              <span>Projects Completed</span>
            </div>
            <div className="hero-stat">
              <b>25+</b>
<<<<<<< HEAD
              <span>Industries Served</span>
=======
              <span>Industry Covered</span>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
            </div>
            <div className="hero-stat">
              <b>3+</b>
              <span>Years of Experience</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <span className="hero-sign hero-sign-plus" aria-hidden="true">+</span>
          <span className="hero-sign hero-sign-dollar" aria-hidden="true">$</span>
          <span className="hero-sign hero-sign-dot" aria-hidden="true">+</span>
          <div className="hero-badge hero-project-badge">
            <span className="badge-icon">+</span>
            <span>
<<<<<<< HEAD
              <small>Selected work</small>
              <strong>273+ Projects</strong>
=======
              <small>Total Projects</small>
              <strong>300+ Completed</strong>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
            </span>
          </div>
          <div className="hero-orb" aria-hidden="true" />
          <Image
            className="hero-image"
            src={heroImage}
            alt="Sharjeel Tariq, full-stack developer"
            priority
            sizes="(max-width: 900px) 90vw, 520px"
          />
          <div className="hero-image-actions" aria-label="Hero image actions">
            <a href="#work">Portfolio <span aria-hidden="true">-&gt;</span></a>
            <a href="#contact">Hire Me</a>
          </div>
          <div className="hero-badge hero-ai-badge">
            <span className="badge-icon badge-dark">*</span>
            <span>
<<<<<<< HEAD
              <small>Speciality</small>
              <strong>AI &amp; Automation</strong>
=======
              <small>Certified</small>
              <strong>AI Developer</strong>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
