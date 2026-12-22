import type { ReactNode } from "react";
import type { Health } from "./health";
import { Link } from "./router";

const STATUS_TEXT: Record<Health, string> = {
  checking: "Checking backend\u2026",
  connected: "Backend connected",
  down: "Backend not reachable",
  "not-configured": "Backend not connected",
};

export function BackendStatus({ health }: { health: Health }) {
  return (
    <span className="status" data-health={health} title={STATUS_TEXT[health]}>
      <span className="dot" aria-hidden="true" />
      <span className="status-text">{STATUS_TEXT[health]}</span>
    </span>
  );
}

const NAV = [
  { to: "/", label: "Home" },
  { to: "/ai", label: "AI" },
  { to: "/ai/rag", label: "RAG" },
];

type LayoutProps = { path: string; health: Health; children: ReactNode };

// Every page: navigation on the left, the backend status dot on the right.
export default function Layout({ path, health, children }: LayoutProps) {
  return (
    <div className="page">
      <div className="topbar">
        <nav className="nav" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className={path === item.to ? "active" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <BackendStatus health={health} />
      </div>
      {children}
      <footer>
        <a href="https://github.com/iamsahilsoni/sahilsoni.ca">Source on GitHub</a>
      </footer>
    </div>
  );
}
