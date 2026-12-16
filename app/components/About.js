import Image from "next/image";
import aboutImage from "../public/about.webp";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="about-marquee about-marquee-top" aria-label="Tools and technologies">
        <div className="about-marquee-track">
          <span>Next.js</span><span>React</span><span>AI / ML</span><span>SEO</span><span>Python</span><span>GitHub</span><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>Tailwind CSS</span>
          <span>Next.js</span><span>React</span><span>AI / ML</span><span>SEO</span><span>Python</span><span>GitHub</span><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>Tailwind CSS</span>
        </div>
      </div>
      <div className="wrap about-layout">
        <div className="about-portrait-wrap">
          <Image
            className="about-portrait"
            src={aboutImage}
            alt="Sharjeel Tariq, full-stack developer"
            sizes="(max-width: 760px) 80vw, 420px"
          />
        </div>

        <div className="about-content">
          <span className="eyebrow">About Me</span>
          <h2>
            Who is <span className="accent about-script">Sharjeel?</span>
          </h2>
          <p>
<<<<<<< HEAD
            I&apos;m a full-stack developer and AI engineer focused on fast,
            accessible digital experiences—from websites and SaaS products to
            practical AI automation. I pair thoughtful design with reliable
            engineering and search-friendly foundations.
=======
            I am a passionate Full-Stack Web Developer, AI Expert, SEO
            Specialist, and self-proclaimed Vibe Coder. I build premium,
            lightning-fast digital experiences that are perfectly optimized
            for both users and search engines.
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
          </p>

          <div className="about-stats">
            <div>
              <strong>273+</strong>
<<<<<<< HEAD
              <span>Projects Completed</span>
            </div>
            <div>
              <strong>25+</strong>
              <span>Industries Served</span>
            </div>
            <div>
              <strong>3+</strong>
              <span>Years of Experience</span>
=======
              <span>Project Completed</span>
            </div>
            <div>
              <strong>25+</strong>
              <span>Industry Covered</span>
            </div>
            <div>
              <strong>3+</strong>
              <span>Years of Exp.</span>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
            </div>
          </div>

          <div className="about-contact-pills">
            <a href="https://wa.me/923259579107" target="_blank" rel="noreferrer">+92 325 9579107</a>
            <a href="mailto:teckysolutions360@gmail.com">teckysolutions360@gmail.com</a>
          </div>

          <div className="about-socials" aria-label="Social links">
            <a href="https://wa.me/923259579107" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.5 0 .1 5.4.1 12c0 2.1.6 4.1 1.6 5.8L0 24l6.4-1.7A12 12 0 0 0 12.1 24C18.7 24 24 18.6 24 12a11.8 11.8 0 0 0-3.5-8.5Zm-8.4 18.5c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4A9.9 9.9 0 1 1 12.1 22Zm5.4-7.4c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.7.9-.8 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.6.8.2 1.5.2 2 .1.6-.1 1.7-.7 1.9-1.3.2-.6.2-1.2.1-1.3-.1-.1-.3-.2-.6-.3Z" /></svg>
            </a>
<<<<<<< HEAD
            <a href="https://github.com/csharjeel360-eng" target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 8.36 22.91c.58.11.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.58-.3-5.3-1.29-5.3-5.75 0-1.27.45-2.3 1.2-3.11-.12-.29-.52-1.47.11-3.06 0 0 .98-.31 3.16 1.19a10.9 10.9 0 0 1 5.76 0c2.18-1.5 3.16-1.19 3.16-1.19.63 1.59.23 2.77.11 3.06.75.81 1.2 1.84 1.2 3.11 0 4.47-2.73 5.45-5.32 5.74.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>
            </a>
=======
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
            <a href="https://www.linkedin.com/in/sharjeel-tariq-423327242/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.7 3.4A2.2 2.2 0 1 1 .3 3.4a2.2 2.2 0 0 1 4.4 0ZM.6 7.4h4.1V20H.6V7.4Zm6.7 0h3.9v1.7h.1c.5-1 1.8-2.1 3.8-2.1 4.1 0 4.9 2.7 4.9 6.2V20h-4.1v-6.1c0-1.5 0-3.5-2.2-3.5s-2.5 1.7-2.5 3.4V20H7.3V7.4Z" /></svg>
            </a>
            <a href="https://www.threads.com/@sharjeelt360" target="_blank" rel="noreferrer" aria-label="Threads">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 23.5C6 23.5 2 19.6 2 13.1S6 2.5 12.5 2.5c5.4 0 8.6 2.8 9.3 7.1l-2.4.4c-.5-3.1-2.7-5.1-6.8-5.1-5 0-8.1 2.9-8.1 8.2s3.1 8.1 8 8.1c4.3 0 6.8-2.1 6.8-5.2 0-2.4-1.3-4-4-4.7-.2 3.1-1.5 4.8-3.8 4.8-2.1 0-3.4-1.2-3.4-3s1.5-3.1 4.1-3.1c1 0 1.9.1 2.7.3-.2-1.4-1.1-2.2-2.7-2.2-1.3 0-2.3.5-3 1.5L7.4 8.1c1.1-1.7 2.8-2.5 5-2.5 3.2 0 5.2 1.8 5.4 5.3 4.1 1 5.9 3.2 5.9 6.4 0 4.1-3.5 6.2-7.8 6.2h-3.4Zm.4-10.1c-1.3 0-2 .5-2 1.4 0 .6.5 1 1.2 1 1.1 0 1.7-.8 1.9-2.3-.4-.1-.8-.1-1.1-.1Z" /></svg>
            </a>
          </div>

          <a
            className="about-resume"
            href="/Sharjeel_Tariq_Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Open Resume <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </div>
      <div className="about-marquee about-marquee-bottom" aria-label="Services and contact information">
        <div className="about-marquee-track">
          <span>Web Development</span><span>AI Agents</span><span>Technical SEO</span><span>Shopify Stores</span><span>Let&apos;s Build Together</span><span>teckysolutions360@gmail.com</span>
          <span>Web Development</span><span>AI Agents</span><span>Technical SEO</span><span>Shopify Stores</span><span>Let&apos;s Build Together</span><span>teckysolutions360@gmail.com</span>
        </div>
      </div>
    </section>
  );
}
