"use client";

function openAssistant(prompt) {
  window.dispatchEvent(
    new CustomEvent("portfolio-assistant:open", { detail: { prompt } })
  );
}

export default function AILab() {
  return (
    <section className="section ai-lab-section" id="ai-lab">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">AI Lab</span>
          <h2>Useful tools, with the real capabilities clearly labeled.</h2>
          <p>
            Get practical help with website, software, and online-business
            problems, explore Sharjeel&apos;s work, or send an approved summary
            for follow-up. More tools are marked honestly as they are developed.
          </p>
        </div>

        <div className="ai-lab-grid">
          <article className="ai-lab-card ai-lab-card-live">
            <div className="ai-lab-card-top">
              <span className="ai-lab-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 3a8 8 0 0 0-4.8 14.4V21h9.6v-3.6A8 8 0 0 0 12 3Z" />
                  <path d="M9 21h6m-5-7 2-3-2-2m4 5-2-3 2-2" />
                </svg>
              </span>
              <span className="ai-lab-status">API-backed</span>
            </div>
            <h3>Web &amp; business assistant</h3>
            <p>
              Get practical troubleshooting steps, ask about verified work, or
              send Sharjeel a reviewed problem-and-solution summary.
            </p>
            <button type="button" onClick={() => openAssistant("")}>
              Open assistant <span aria-hidden="true">-&gt;</span>
            </button>
          </article>

          <article className="ai-lab-card ai-lab-card-live">
            <div className="ai-lab-card-top">
              <span className="ai-lab-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 9h18M8 9v11m8-11v11" />
                </svg>
              </span>
              <span className="ai-lab-status">API-backed</span>
            </div>
            <h3>Website inspiration</h3>
            <p>
              Search for reference websites by category or style. Results are
              clearly identified as external inspiration, not portfolio work.
            </p>
            <button
              type="button"
              onClick={() =>
                openAssistant("Find modern website inspiration for my project.")
              }
            >
              Explore inspiration <span aria-hidden="true">-&gt;</span>
            </button>
          </article>

          <article className="ai-lab-card ai-lab-card-live">
            <div className="ai-lab-card-top">
              <span className="ai-lab-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 5h16v14H4zM8 9h8M8 13h5m-5 3h7" />
                </svg>
              </span>
              <span className="ai-lab-status">API-backed</span>
            </div>
            <h3>Project planner</h3>
            <p>
              Answer a few questions to get a platform recommendation, project
              tools, a scope, and an indicative cost estimate.
            </p>
            <button
              type="button"
              onClick={() =>
                openAssistant(
                  "Help me plan a website or software project. Ask one question at a time, then recommend the platform, tools, project scope, and an indicative cost in PKR and approximate USD. Show recurring third-party costs separately."
                )
              }
            >
              Plan a project <span aria-hidden="true">-&gt;</span>
            </button>
          </article>

          <article className="ai-lab-card ai-lab-card-upcoming">
            <div className="ai-lab-card-top">
              <span className="ai-lab-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 7h6v6H4zM14 4h6v6h-6zM14 14h6v6h-6z" />
                  <path d="M10 10h2a2 2 0 0 0 2-2m-4 4v2a2 2 0 0 0 2 2h2" />
                </svg>
              </span>
              <span className="ai-lab-status">Coming soon</span>
            </div>
            <h3>Business automation demos</h3>
            <p>
              Interactive workflow automation demos are planned, but are not
              connected or available today.
            </p>
            <span className="ai-lab-disabled">Not available yet</span>
          </article>
        </div>
      </div>
    </section>
  );
}
