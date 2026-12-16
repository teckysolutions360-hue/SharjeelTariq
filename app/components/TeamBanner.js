import Image from "next/image";
import teamImage from "../public/team.png";

export default function TeamBanner() {
  return (
    <section className="team-banner-section" id="team">
      <div className="wrap">
        <div className="team-banner">
          <div className="team-copy team-copy-left">
            <span className="team-kicker">Let&apos;s build together</span>
            <h2>Have a <strong>Project?</strong></h2>
            <p>Turn your idea into a premium, production-ready digital product. From concept to launch, I handle it all.</p>
            <a className="team-cta" href="https://wa.me/923259579107" target="_blank" rel="noreferrer">
              Yes, Let&apos;s Talk! <span aria-hidden="true">-&gt;</span>
            </a>
          </div>

          <div className="team-image-wrap">
            <Image
              className="team-image"
              src={teamImage}
              alt="Sharjeel Tariq and his development team"
              sizes="(max-width: 760px) 90vw, 520px"
            />
          </div>

          <div className="team-copy team-copy-right">
            <span className="team-kicker">A practical approach</span>
            <h2>Designed with care. <strong>Built to ship.</strong></h2>
            <p>A considered mix of product design, engineering, and AI automation—shaped around your business goals.</p>
            <ul>
              <li>Full-Stack Development</li>
              <li>AI &amp; Automation</li>
              <li>Premium UI/UX Design</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="team-marquee" aria-label="Team services">
        <div className="team-marquee-track">
          <span>Web Development</span><span>AI &amp; Automation</span><span>Premium UI/UX</span><span>SEO Strategy</span><span>Let&apos;s build something great</span>
          <span>Web Development</span><span>AI &amp; Automation</span><span>Premium UI/UX</span><span>SEO Strategy</span><span>Let&apos;s build something great</span>
        </div>
      </div>
    </section>
  );
}
