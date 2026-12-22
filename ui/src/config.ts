// The backend address is NOT written in this repo. It comes from outside at
// build time:
//   - On GitHub: the repository variable API_URL, passed in by the deploy
//     workflow as VITE_API_URL.
//   - On your machine (optional): a ui/.env.local file with VITE_API_URL=...
//     (git-ignored).
//
// Important: this keeps the address out of the source code, but it is not a
// secret. Any address the browser calls ends up in the built JavaScript and is
// visible in the browser's network tab. Protection for the backend lives on
// the backend (CORS, rate limits, upload limits), never here.
//
// If no address is supplied, the UI sends no requests and shows "not connected".
const supplied = (import.meta.env.VITE_API_URL ?? "").trim().replace(/\/+$/, "");

export const API_URL: string | null = supplied || null;
