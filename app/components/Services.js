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

<<<<<<< HEAD
const iconPaths = [
  "M8 6 3 12l5 6M16 6l5 6-5 6",
  "M4 5h16v14H4zM4 10h16M9 10v9",
  "M12 3v3m0 12v3M3 12h3m12 0h3m-12-5 3 3-3 3m6-6-3 3 3 3",
  "M4 19V5m0 14h16m-12-4 4-4 3 2 4-6",
  "m12 3 2.2 5.2L20 10l-5.8 1.8L12 17l-2.2-5.2L4 10l5.8-1.8L12 3Z",
  "M6 8h12l1 12H5L6 8Zm3 0a3 3 0 0 1 6 0",
  "M4 18V9m5 9V5m5 13v-6m5 6V7",
  "M7 3h10v18H7zM10 6h4m-3 12h2",
];

function ServiceIcon({ path, index }) {
  return (
    <span className={`service-icon${index % 2 ? " service-icon-dark" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d={path} />
      </svg>
    </span>
  );
}
=======
const icons = ["</>", "o", "AI", "SEO", "*", "S", "M", "↗"];
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a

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
<<<<<<< HEAD
              <ServiceIcon path={iconPaths[i]} index={i} />
=======
              <span className={`service-icon ${i % 2 ? "service-icon-dark" : ""}`}>{icons[i]}</span>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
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
