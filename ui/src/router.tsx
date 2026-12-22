import { useEffect, useState, type MouseEvent, type ReactNode } from "react";

// A tiny router: the address bar path decides which page to show.
// No library is needed for three pages.

export function normalize(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

export function usePath(): string {
  const [path, setPath] = useState(() => normalize(window.location.pathname));
  useEffect(() => {
    const onChange = () => setPath(normalize(window.location.pathname));
    window.addEventListener("popstate", onChange); // back / forward buttons
    return () => window.removeEventListener("popstate", onChange);
  }, []);
  return path;
}

export function navigate(to: string) {
  window.history.pushState(null, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo(0, 0);
}

type LinkProps = { to: string; children: ReactNode; className?: string };

export function Link({ to, children, className }: LinkProps) {
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    // Let the browser handle ctrl/cmd-click, middle-click and new-tab clicks.
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(to);
  }
  return (
    <a href={to} onClick={onClick} className={className}>
      {children}
    </a>
  );
}

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
