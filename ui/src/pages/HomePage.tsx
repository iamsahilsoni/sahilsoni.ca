import { Link, usePageTitle } from "../router";

export default function HomePage() {
  usePageTitle("Sahil Soni");
  return (
    <main className="home-center">
      <h1 className="wordmark">Sahil Soni</h1>
      <div className="link-cards">
        <Link to="/ai" className="link-card">
          <strong>AI</strong>
          <span className="muted">My AI work and what I&rsquo;m building</span>
        </Link>
        <Link to="/ai/rag" className="link-card">
          <strong>RAG demo</strong>
          <span className="muted">Ask questions, get answers with sources</span>
        </Link>
      </div>
    </main>
  );
}
