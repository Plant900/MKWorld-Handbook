import type { ComponentProps, MouseEvent } from "react";
import { navigate, toHref } from "./router";

/** All the normal <a> props, except `href` is replaced by an app path `to`. */
type LinkProps = Omit<ComponentProps<"a">, "href"> & { to: string };

/**
 * An in-app link. It renders a real <a href>, so it still works like a link:
 * right-click → copy link, middle-click or Ctrl+click for a new tab, and
 * screen readers announce it as a link. Only a plain left-click is
 * intercepted and handled without a page reload.
 */
export function Link({ to, onClick, ...rest }: LinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    const isPlainLeftClick =
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey;
    // Let the browser handle anything else (new tab, new window, download).
    if (event.defaultPrevented || !isPlainLeftClick || rest.target) return;
    event.preventDefault();
    navigate(to);
  }

  return <a href={toHref(to)} onClick={handleClick} {...rest} />;
}
