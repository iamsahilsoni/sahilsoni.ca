import type { StepStatus, TraceStep } from "./types";

export const STATUS_LABEL: Record<StepStatus, string> = {
  waiting: "Not started",
  running: "Running",
  done: "Done",
  error: "Failed",
  skipped: "Skipped",
};

// The steps I plan the backend to take. Nothing has run: every step is "waiting".
// Once the API streams real events, these are replaced by the live ones.
export const PLANNED_STEPS: TraceStep[] = [
  { id: "receive", title: "Receive question", description: "The API accepts your question and checks it is valid.", status: "waiting" },
  { id: "search", title: "Search documents", description: "Finds passages in my resume and project notes that match.", status: "waiting" },
  { id: "rank", title: "Rank evidence", description: "Keeps the best passages and drops weak matches.", status: "waiting" },
  { id: "check", title: "Check the evidence", description: "Decides whether there is enough evidence to answer at all.", status: "waiting" },
  { id: "write", title: "Write the answer", description: "Composes an answer using only the kept passages.", status: "waiting" },
  { id: "cite", title: "Attach sources", description: "Links the answer to the passages it came from.", status: "waiting" },
];
