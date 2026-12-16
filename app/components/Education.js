const items = [
  {
    when: "2023",
    title: "FSc — Wings Model College, Rawalpindi",
    desc: "Completed intermediate studies, building the analytical foundation I later applied to programming and system design.",
  },
  {
    title: "Full Stack Web Development — WsCube Tech",
    desc: "Trained in end-to-end web development: frontend, backend, databases, and deployment using modern JavaScript frameworks.",
  },
  {
    title: "AI Engineering — Shearian AI School",
    desc: "Specialized in applied AI: LLM integration, agent design with LangChain and LangGraph, and evaluation/monitoring with LangSmith.",
  },
];

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Background</span>
          <h2>Education &amp; experience.</h2>
        </div>
        <div className="timeline">
          {items.map((item) => (
            <div className="timeline-item" key={item.title}>
              <span className="when">{item.when}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
