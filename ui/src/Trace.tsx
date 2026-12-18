import { STATUS_LABEL } from "./traceSteps";
import type { TraceStep } from "./types";

type Props = {
  steps: TraceStep[];
  live: boolean; // false while no backend is connected
};

export default function Trace({ steps, live }: Props) {
  return (
    <section className="trace" aria-label="Transparency mode">
      <h2>How your question would be answered</h2>
      <p className="muted">
        {live
          ? "Each step updates as the backend works."
          : "These are the planned steps. Nothing has run, because no backend is connected yet. Once it is, each step lights up live with its time and result."}
      </p>
      <ol>
        {steps.map((step) => (
          <li key={step.id} data-status={step.status}>
            <span className="dot" aria-hidden="true" />
            <div className="step-body">
              <div className="step-head">
                <strong>{step.title}</strong>
                <span className="step-meta">
                  <span className="status-text">{STATUS_LABEL[step.status]}</span>
                  <span className="time">{step.durationMs === undefined ? "—" : `${step.durationMs} ms`}</span>
                </span>
              </div>
              <span className="muted">{step.description}</span>
              {step.detail && <span className="detail">{step.detail}</span>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
