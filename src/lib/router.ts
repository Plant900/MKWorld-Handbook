/**
 * A tiny client-side router, about 60 lines instead of a library.
 *
 * How client-side routing works:
 * 1. The browser's address bar is the source of truth for which page to show.
 * 2. Clicking a <Link> changes the URL with `history.pushState` (no page
 *    reload) and tells React about it.
 * 3. Back/forward buttons fire a `popstate` event, which we also listen to.
 * 4. React reads the current path and renders the matching page.
 *
 * Docs: https://developer.mozilla.org/en-US/docs/Web/API/History_API
 */
import { useSyncExternalStore } from "react";
import type { CourseId } from "../types";

// ---------------------------------------------------------------------------
// Pages and paths
// ---------------------------------------------------------------------------

/**
 * Every page the app can show, as a discriminated union (same idea as
 * `Media`). Params are plain strings because they come from the URL; the
 * page lookup decides whether they're real courses.
 */
export type Page =
  | { name: "home" }
  | { name: "course"; id: string }
  | { name: "route"; from: string; to: string }
  | { name: "not-found" };

/** URL builders. Always use these instead of writing paths by hand. */
export const paths = {
  home: () => "/",
  course: (id: CourseId) => `/course/${id}`,
  route: (from: CourseId, to: CourseId) => `/route/${from}/${to}`,
};

/**
 * The folder the site is served from, without a trailing slash: "" when the
 * site is at the domain root, or e.g. "/MKWorld-Handbook" on GitHub Pages.
 * Vite fills in `BASE_URL` from the `base` setting in vite.config.ts.
 * https://vite.dev/guide/build.html#public-base-path
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Turns an app path ("/course/x") into a real URL path, adding the base. */
export function toHref(path: string): string {
  return BASE + path;
}

/** Works out which page a URL path refers to. Pure, so it's easy to test. */
export function parsePath(pathname: string): Page {
  const path = pathname.startsWith(BASE)
    ? pathname.slice(BASE.length)
    : pathname;
  // "/route/a/b/" → ["route", "a", "b"]. filter(Boolean) drops the empty
  // strings from leading, trailing or doubled slashes.
  const parts = path.split("/").filter(Boolean);
  const [section, first, second] = parts;

  if (parts.length === 0) return { name: "home" };
  if (section === "course" && first && parts.length === 2) {
    return { name: "course", id: first };
  }
  if (section === "route" && first && second && parts.length === 3) {
    return { name: "route", from: first, to: second };
  }
  return { name: "not-found" };
}

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

/**
 * `pushState` changes the URL but, unlike back/forward, fires no event.
 * So we fire our own, and everything listening re-renders.
 */
const NAVIGATE_EVENT = "app:navigate";

/** Go to an app path without reloading the page. */
export function navigate(path: string): void {
  window.history.pushState(null, "", toHref(path));
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
  // A new page should start at the top. (On back/forward the browser
  // restores the old scroll position by itself.)
  window.scrollTo(0, 0);
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("popstate", onChange);
  window.addEventListener(NAVIGATE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(NAVIGATE_EVENT, onChange);
  };
}

function getPathname(): string {
  return window.location.pathname;
}

/**
 * The current page. Re-renders the calling component whenever the URL
 * changes.
 *
 * `useSyncExternalStore` is React's built-in way to read a value that lives
 * outside React (here: the browser's URL) and stay in sync with it.
 * https://react.dev/reference/react/useSyncExternalStore
 *
 * We subscribe to the pathname *string*, not a parsed `Page` object: the
 * snapshot must return the same value when nothing changed, and a string
 * compares equal to itself, while a new object every call would cause an
 * endless re-render loop.
 */
export function usePage(): Page {
  const pathname = useSyncExternalStore(subscribe, getPathname);
  return parsePath(pathname);
}
