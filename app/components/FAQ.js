const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "Full stack web apps, SaaS platforms, AI chatbots and agents, Shopify stores, and SEO engagements — either standalone or combined into one build.",
  },
  {
    q: "Do you build AI agents, or just chatbots?",
    a: "Both. I design multi-step agents with LangGraph for real workflows, not just single-turn chatbots, and monitor them in production with LangSmith.",
  },
  {
    q: "Can you help with SEO after the site is built?",
    a: "Yes — I handle technical SEO, on-page optimization, and can support ongoing digital marketing once the product is live.",
  },
  {
    q: "How do we get started?",
    a: "Reach out with a short description of what you need. We'll set up a call to scope the project and timeline.",
  },
];

export default function FAQ() {
  return (
    <section className="section" id="faq">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Questions</span>
          <h2>Frequently asked.</h2>
        </div>
        <div>
          {faqs.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
