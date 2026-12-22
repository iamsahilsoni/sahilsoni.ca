import { Link, usePageTitle } from "../router";

export default function NotFoundPage() {
  usePageTitle("Not found \u00b7 Sahil Soni");
  return (
    <main className="home-center">
      <h1 className="wordmark">Not found</h1>
      <p className="tagline">
        <Link to="/">Go to the home page</Link>
      </p>
    </main>
  );
}
