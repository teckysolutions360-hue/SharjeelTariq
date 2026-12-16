import Image from "next/image";
import logoImage from "../public/logo.webp";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a className="footer-logo" href="#top" aria-label="Sharjeel Tariq home">
            <Image src={logoImage} alt="Sharjeel Tariq" width={180} height={58} />
            <span className="brand-name" aria-hidden="true">
              Sharjeel <em>Tariq</em>
            </span>
          </a>
          <p>Building premium digital experiences with thoughtful design, reliable engineering, and practical AI.</p>
          <a className="footer-email" href="mailto:teckysolutions360@gmail.com">teckysolutions360@gmail.com</a>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#services">Services</a>
<<<<<<< HEAD
          <a href="#ai-lab">AI Lab</a>
=======
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
          <a href="#work">Projects</a>
        </div>

        <div className="footer-column">
          <h3>Services</h3>
          <a href="#services">Web Development</a>
          <a href="#services">AI Agents</a>
          <a href="#services">SEO Optimization</a>
          <a href="#pricing">Pricing</a>
        </div>

        <div className="footer-column footer-contact-column">
          <h3>Let&apos;s connect</h3>
          <a href="https://wa.me/923259579107" target="_blank" rel="noreferrer">+92 325 9579107</a>
          <a href="#contact">Start a project</a>
          <div className="footer-socials">
<<<<<<< HEAD
            <a href="https://github.com/csharjeel360-eng" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
=======
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
            <a href="https://www.linkedin.com/in/sharjeel-tariq-423327242/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
            <a href="https://www.threads.com/@sharjeelt360" target="_blank" rel="noreferrer" aria-label="Threads">@</a>
            <a href="https://wa.me/923259579107" target="_blank" rel="noreferrer" aria-label="WhatsApp">W</a>
          </div>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {year} Sharjeel Tariq. All rights reserved.</span>
        <span>Designed &amp; built with care.</span>
      </div>
    </footer>
  );
}
