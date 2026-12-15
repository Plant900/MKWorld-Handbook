import { useEffect } from "react";

const SITE_NAME = "MKWorld Handbook";

/**
 * Sets the browser tab title, e.g. "Desert Hills · MKWorld Handbook".
 * Pass nothing for just the site name. The title shows in tabs, history and
 * bookmarks, so each page should have its own.
 */
export function useTitle(pageTitle?: string): void {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} · ${SITE_NAME}` : SITE_NAME;
  }, [pageTitle]);
}
