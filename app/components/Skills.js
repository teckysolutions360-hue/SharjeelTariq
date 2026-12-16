const groups = [
  {
    tag: "<frontend/>",
    title: "Full Stack Development",
    pills: ["Next.js", "React", "Node.js", "REST & GraphQL APIs", "SQL & NoSQL Databases", "Tailwind CSS"],
  },
  {
    tag: "<agents/>",
    title: "AI & Agent Development",
    pills: ["LangChain", "LangGraph", "LangSmith", "LLM Integration", "Custom AI Chatbots", "Workflow Automation"],
  },
  {
    tag: "<growth/>",
    title: "SEO, Shopify & Marketing",
    pills: ["Technical SEO", "On-Page SEO", "Shopify Development", "Digital Marketing", "Conversion Optimization"],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Tools that power my work</span>
          <h2>The stack behind every project.</h2>
          <p>
            A focused toolkit for building reliable products, intelligent
            automation, and measurable organic growth.
          </p>
        </div>
        <div className="skill-groups">
          {groups.map((g, i) => (
            <div className="skill-card" key={g.title}>
              <div className="skill-card-topline">
                <span className="node-tag">{g.tag}</span>
                <span className="skill-index">0{i + 1}</span>
              </div>
              <h3>{g.title}</h3>
              <div className="pill-row">
                {g.pills.map((p) => (
                  <span className="pill" key={p}>
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
