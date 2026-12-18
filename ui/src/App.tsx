import { useState, type FormEvent } from "react";
import Trace from "./Trace";
import { BACKEND_CONNECTED } from "./config";
import { PLANNED_STEPS } from "./traceSteps";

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
        Ask about Sahil&rsquo;s work
      </label>
      <input
        id="q"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={500}
        placeholder="Ask anything about my work"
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

function BackendStatus() {
  return (
    <span className="status" data-ok={BACKEND_CONNECTED}>
      <span className="dot" aria-hidden="true" />
      {BACKEND_CONNECTED ? "Backend connected" : "Backend not connected"}
    </span>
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

export default function App() {
  const [draft, setDraft] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [transparency, setTransparency] = useState(loadTransparency);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const question = draft.trim();
    if (!question) return;
    // When the backend is connected (see config.ts), call it here.
    setSubmitted(question);
  }

  function toggleTransparency() {
    setTransparency((current) => {
      saveTransparency(!current);
      return !current;
    });
  }

  if (submitted === null) {
    return (
      <div className="page home">
        <div className="home-center">
          <h1 className="wordmark">Sahil Soni</h1>
          <SearchBar value={draft} onChange={setDraft} onSubmit={onSubmit} autoFocus />
          <div className="controls">
            <TransparencySwitch on={transparency} onToggle={toggleTransparency} />
            <BackendStatus />
          </div>
        </div>
        <footer>
          <a href="https://github.com/iamsahilsoni/sahilsoni.ca">Source on GitHub</a>
        </footer>
      </div>
    );
  }

  return (
    <div className="page results">
      <header>
        <button type="button" className="wordmark small" onClick={() => setSubmitted(null)}>
          Sahil Soni
        </button>
        <SearchBar value={draft} onChange={setDraft} onSubmit={onSubmit} />
      </header>

      <div className="controls bar">
        <TransparencySwitch on={transparency} onToggle={toggleTransparency} />
        <BackendStatus />
      </div>

      <main aria-live="polite">
        <p className="query-line">
          Results for <strong>&ldquo;{submitted}&rdquo;</strong>
        </p>

        {!BACKEND_CONNECTED && (
          <div className="notice-card">
            <h2>The backend isn&rsquo;t running yet</h2>
            <p>
              There is nothing to answer this question with right now. No request was sent. When the backend is
              connected, answers will appear here together with their sources.
            </p>
          </div>
        )}

        {transparency && <Trace steps={PLANNED_STEPS} live={BACKEND_CONNECTED} />}
      </main>

      <footer>
        <a href="https://github.com/iamsahilsoni/sahilsoni.ca">Source on GitHub</a>
      </footer>
    </div>
  );
}
