import { useEffect, useState } from "react";
import { API_URL } from "./config";

// checking       -> we asked GET /health and are waiting
// connected      -> /health answered 200 with {"status": "ok"}
// down           -> no answer, a bad answer, or it took too long
// not-configured -> there is no backend address for this site yet (no request sent)
export type Health = "checking" | "connected" | "down" | "not-configured";

const TIMEOUT_MS = 4000;

export function useBackendHealth(): Health {
  const [health, setHealth] = useState<Health>(API_URL ? "checking" : "not-configured");

  useEffect(() => {
    if (!API_URL) return;
    let cancelled = false; // set when the page is left, so a late answer is ignored
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

    fetch(`${API_URL}/health`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("bad status"))))
      .then((body: { status?: string }) => {
        if (!cancelled) setHealth(body.status === "ok" ? "connected" : "down");
      })
      .catch(() => {
        if (!cancelled) setHealth("down");
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return health;
}
