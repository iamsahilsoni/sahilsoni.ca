import { Link, usePageTitle } from "../router";

// The "about me" text is a placeholder on purpose: Sahil will write it.
export default function AiPage() {
  usePageTitle("AI \u00b7 Sahil Soni");
  return (
    <main className="text-page">
      <h1>AI</h1>

      <section>
        <h2>About me</h2>
        <p className="muted">Coming soon.</p>
      </section>

      <section>
        <h2>What I&rsquo;m building</h2>
        <p>
          Working AI features, one page each. Every page lets you try the feature and see how a request moves through
          the backend, step by step.
        </p>
        <div className="link-cards">
          <Link to="/ai/rag" className="link-card">
            <strong>RAG</strong>
            <span className="muted">Answers from documents, with sources. In progress.</span>
          </Link>
          <div className="link-card disabled" aria-disabled="true">
            <strong>MCP</strong>
            <span className="muted">Planned.</span>
          </div>
          <div className="link-card disabled" aria-disabled="true">
            <strong>Multi-agent</strong>
            <span className="muted">Planned.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
