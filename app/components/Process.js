const steps = [
  { tag: "<input/>", title: "Discovery call", desc: "We define the problem, scope, and what success looks like." },
  { tag: "<plan/>", title: "Proposal & timeline", desc: "You get a clear scope, milestones, and pricing before anything starts." },
  { tag: "<build/>", title: "Build in sprints", desc: "Regular check-ins as the product, agent, or store comes together." },
  { tag: "<deploy/>", title: "Ship & support", desc: "Launch, then ongoing support, monitoring, and iteration." },
];

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">How we&apos;d work together</span>
          <h2>A straightforward process.</h2>
        </div>
        <div className="process-grid">
          {steps.map((s) => (
            <div className="process-card" key={s.title}>
              <span className="node-tag">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
