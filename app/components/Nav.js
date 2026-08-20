import Image from "next/image";
import logoImage from "../public/logo.webp";

export default function Nav() {
  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <a className="logo" href="#top" aria-label="Sharjeel Tariq home">
          <Image src={logoImage} alt="Sharjeel Tariq" width={150} height={48} priority />
          <span className="brand-name" aria-hidden="true">
            Sharjeel <em>Tariq</em>
          </span>
        </a>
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
      </div>
    </nav>
  );
}
