// Planned POST /ask response (not used until the backend is connected).
export type Citation = {
  source: string;
  passage: string;
};

export type Answer = {
  answer: string;
  citations: Citation[];
  mode: "stub" | "retrieval" | "model";
};

// One step of transparency mode. The backend will stream these as it works,
// updating a step's status and duration as it goes.
export type StepStatus = "waiting" | "running" | "done" | "error" | "skipped";

export type TraceStep = {
  id: string;
  title: string;
  description: string;
  status: StepStatus;
  durationMs?: number; // how long the step took (or has taken so far)
  detail?: string; // e.g. "kept 3 of 12 passages" or the error message
};
