const services = [
  {
    title: "Full Stack Dev",
    desc: "End-to-end web applications from pixel-perfect frontends to scalable backends using Next.js, Node.js, and modern databases.",
  },
  {
    title: "SaaS Development",
    desc: "Build & launch powerful SaaS platforms with subscription billing, user dashboards, and seamless API integrations.",
  },
  {
    title: "AI Agents & Automation",
    desc: "Deploy smart AI agents, integrate LLMs, and automate repetitive business workflows to supercharge your productivity.",
  },
  {
    title: "SEO Optimization",
    desc: "Data-driven SEO strategies with technical audits, on-page content, and link-building to drive organic growth.",
  },
  {
    title: "Custom Development",
    desc: "Bespoke websites and tools crafted specifically for your unique business requirements — no templates, pure custom code.",
  },
  {
    title: "Shopify Development",
    desc: "Custom Shopify storefronts and theme builds designed to convert, with clean checkout flows and fast load times.",
  },
  {
    title: "Digital Marketing",
    desc: "Campaign strategy and execution across search and social to bring qualified traffic to the products I build.",
  },
  {
    title: "App Development",
    desc: "Cross-platform mobile and web app development optimized for performance, UX, and modern device standards.",
  },
];

const icons = ["</>", "o", "AI", "SEO", "*", "S", "M", "↗"];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section-head services-head">
          <span className="eyebrow">What I do</span>
          <h2>My <span className="accent services-script">Services</span></h2>
        </div>
        <div className="service-grid">
          {services.map((s, i) => (
            <div className="service-card" key={s.title}>
              <span className={`service-icon ${i % 2 ? "service-icon-dark" : ""}`}>{icons[i]}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a className="service-cta" href="https://wa.me/923259579107" target="_blank" rel="noreferrer">
                <span aria-hidden="true">◉</span> Interested?
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
