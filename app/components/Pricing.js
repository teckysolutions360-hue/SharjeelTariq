const plans = [
  {
<<<<<<< HEAD
    name: "Landing Page",
    price: "Under PKR 10,000",
    suffix: "/ Project",
    features: [
      "Single-page website",
      "Responsive design",
      "Clear call-to-action",
      "Project scope agreed before work begins",
    ],
  },
  {
    name: "Custom Website",
    price: "PKR 15,000–20,000",
=======
    name: "Custom Website",
    price: "$100",
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
    suffix: "/ Project",
    features: [
      "Custom Web Design",
      "Responsive Layout",
      "Basic SEO Setup",
      "Frontend Development",
      "1 Revision Round",
      "Contact Form Integration",
      "5 Pages Included",
      "Delivery in 7 Days",
    ],
  },
  {
    name: "SaaS Development",
<<<<<<< HEAD
    price: "PKR 25,000",
=======
    price: "$1000",
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
    suffix: "/ Project",
    featured: true,
    features: [
      "Full-Stack SaaS Build",
      "Subscription Billing (Stripe)",
      "User Auth & Dashboard",
      "REST / GraphQL API",
      "Admin Panel",
      "Advanced SEO",
      "3 Revision Rounds",
      "Priority Support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    suffix: " Prices",
    features: [
      "Full Enterprise Architecture",
      "AI Agents & Automation",
      "Blockchain / Web3",
      "Multi-Cloud Hosting",
      "Dedicated Project Manager",
      "Unlimited Revisions",
      "24/7 Priority Support",
      "Proactive Maintenance",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="wrap">
        <div className="pricing-heading-row">
          <div className="section-head pricing-head">
            <span className="eyebrow">Pricing Table</span>
            <h2>My <span className="accent pricing-script">Pricing Model</span></h2>
          </div>
          <a className="pricing-start" href="https://wa.me/923259579107" target="_blank" rel="noreferrer">
            Get Started <span aria-hidden="true">-&gt;</span>
          </a>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className={`pricing-card ${plan.featured ? "pricing-card-featured" : ""}`} key={plan.name}>
              <div className="pricing-card-top">
                <div className="pricing-card-title">
                  <strong>{plan.name}</strong>
                  <span aria-hidden="true">-&gt;</span>
                </div>
                <div className="pricing-amount">
                  <b>{plan.price}</b> <span>{plan.suffix}</span>
                </div>
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className="pricing-cta" href="https://wa.me/923259579107" target="_blank" rel="noreferrer">
                <span aria-hidden="true">◉</span> Get This
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
