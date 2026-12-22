import { useEffect, useState, type FormEvent } from "react";
import Trace from "../Trace";
import { API_URL } from "../config";
import { usePageTitle } from "../router";
import { PLANNED_STEPS } from "../traceSteps";
import type { RagDoc, RagDocsResponse } from "../types";

// Uploads are switched off until the backend has size, type and rate limits.
const UPLOADS_ENABLED = false;

function loadTransparency(): boolean {
  try {
    return localStorage.getItem("transparency") === "on";
  } catch {
    return false; // storage can be blocked; the default is fine
  }
}

function saveTransparency(on: boolean) {
  try {
    localStorage.setItem("transparency", on ? "on" : "off");
  } catch {
    /* ignore */
  }
}

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
  autoFocus?: boolean;
};

function SearchBar({ value, onChange, onSubmit, autoFocus }: SearchBarProps) {
  return (
    <form className="searchbar" role="search" onSubmit={onSubmit}>
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <label htmlFor="q" className="sr-only">
        Ask a question about the documents
      </label>
      <input
        id="q"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={500}
        placeholder="Ask a question about the documents"
        autoComplete="off"
        autoFocus={autoFocus}
      />
      <button type="submit" aria-label="Ask" disabled={!value.trim()}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </form>
  );
}

type SwitchProps = { on: boolean; onToggle: () => void };

function TransparencySwitch({ on, onToggle }: SwitchProps) {
  return (
    <button type="button" role="switch" aria-checked={on} className="switch" onClick={onToggle}>
      <span className="track" aria-hidden="true">
        <span className="thumb" />
      </span>
      Transparency mode
    </button>
  );
}

type DocsState = { status: "idle" | "loading" | "ready" | "error"; docs: RagDoc[] };

// Asks the backend which documents it ships with (GET /rag/docs).
function useBuiltInDocs(connected: boolean): DocsState {
  const [state, setState] = useState<DocsState>({ status: "idle", docs: [] });

  useEffect(() => {
    if (!connected || !API_URL) return;
    let cancelled = false;
    setState({ status: "loading", docs: [] });
    fetch(`${API_URL}/rag/docs`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("bad status"))))
      .then((body: RagDocsResponse) => {
        if (!cancelled) setState({ status: "ready", docs: Array.isArray(body.docs) ? body.docs : [] });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error", docs: [] });
      });
    return () => {
      cancelled = true;
    };
  }, [connected]);

  return state;
}

function DocumentsPanel({ connected }: { connected: boolean }) {
  const { status, docs } = useBuiltInDocs(connected);

  let builtIn;
  if (!connected) builtIn = <p className="muted">The list appears when the backend is connected.</p>;
  else if (status === "loading" || status === "idle") builtIn = <p className="muted">Loading&hellip;</p>;
  else if (status === "error") builtIn = <p className="muted">Couldn&rsquo;t load the document list.</p>;
  else if (docs.length === 0) builtIn = <p className="muted">No documents yet.</p>;
  else
    builtIn = (
      <ul className="doc-list">
        {docs.map((doc) => (
          <li key={doc.name}>
            <strong>{doc.title}</strong> <span className="muted">{doc.name}</span>
          </li>
        ))}
      </ul>
    );

  return (
    <section className="docs-panel" aria-label="Documents">
      <div className="docs-col">
        <h2>Built-in documents</h2>
        <p className="muted small">Questions are answered from these by default.</p>
        {builtIn}
      </div>
      <div className="docs-col">
        <h2>Your documents</h2>
        <p className="muted small">Upload a file to ask questions about it.</p>
        <label className={`upload-button${UPLOADS_ENABLED ? "" : " disabled"}`}>
          <input type="file" accept=".txt,.md" disabled={!UPLOADS_ENABLED} className="sr-only" />
          Upload a file
        </label>
        {!UPLOADS_ENABLED && <p className="muted small">Uploads are turned off for now, for security.</p>}
      </div>
    </section>
  );
}

export default function RagPage({ connected }: { connected: boolean }) {
  usePageTitle("RAG \u00b7 Sahil Soni");
  const [draft, setDraft] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [transparency, setTransparency] = useState(loadTransparency);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const question = draft.trim();
    if (!question) return;
    // Next step: when connected, POST the question to /rag/ask here.
    setSubmitted(question);
  }

  function toggleTransparency() {
    setTransparency((current) => {
      saveTransparency(!current);
      return !current;
    });
  }

  return (
    <main className="rag">
      <h1 className="wordmark small-title">RAG</h1>
      <p className="muted tagline">Ask a question. The answer comes from the documents below, with its sources.</p>

      <SearchBar value={draft} onChange={setDraft} onSubmit={onSubmit} autoFocus />
      <div className="controls">
        <TransparencySwitch on={transparency} onToggle={toggleTransparency} />
      </div>

      {submitted !== null && (
        <div className="results-area" aria-live="polite">
          <p className="query-line">
            Results for <strong>&ldquo;{submitted}&rdquo;</strong>
          </p>
          <div className="notice-card">
            <h2>{connected ? "Asking isn\u2019t wired up yet" : "The backend isn\u2019t running yet"}</h2>
            <p>
              {connected
                ? "The backend is connected, but this page doesn\u2019t send questions to it yet. No question was sent."
                : "There is nothing to answer this question with right now. No request was sent."}
            </p>
          </div>
        </div>
      )}

      {transparency && <Trace steps={PLANNED_STEPS} live={false} />}

      <DocumentsPanel connected={connected} />
    </main>
  );
}
