import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { navigate } from "../../lib/router";
import "./CommandPalette.css";
import { search } from "./search";

/** True when a key press is going into a text field, so it isn't ours. */
function isTypingInField(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

/**
 * Quick search: a Search button for the header, plus the palette it opens.
 *
 * Opens with the button, Ctrl+K (⌘K on Mac), "/", or by just starting to
 * type anywhere on the page. Arrow keys move through the results, Enter
 * goes to the highlighted one, Escape closes.
 *
 * Built on <dialog> with `showModal()`, which provides the hard parts:
 * it's drawn above everything, the page behind can't be clicked or
 * tabbed into, and Escape closes it.
 * https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
 *
 * For screen readers, the input and list follow the ARIA "combobox"
 * pattern: focus stays in the input, and `aria-activedescendant` says
 * which option is highlighted.
 * https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
 */
export function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  // `useId` makes IDs unique on the page, for the aria-* links below.
  const id = useId();
  const listId = `${id}-results`;
  const optionId = (index: number) => `${id}-option-${index}`;

  // Searching ~300 short names takes well under a millisecond, so this
  // simply runs on every render instead of being cached.
  const results = search(query);

  function open(initialQuery = "") {
    setQuery(initialQuery);
    setActive(0);
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  }

  function choose(index: number) {
    const result = results[index];
    if (!result) return;
    dialogRef.current?.close();
    navigate(result.to);
  }

  // Keyboard shortcuts for the whole page. Same subscribe-and-clean-up
  // pattern as any listener on `window`.
  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      const dialog = dialogRef.current;
      if (!dialog) return;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        // Stop the browser's own Ctrl+K (it focuses the address bar).
        event.preventDefault();
        if (dialog.open) inputRef.current?.focus();
        else open();
        return;
      }
      if (dialog.open || isTypingInField(event.target)) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === "/") {
        event.preventDefault();
        open();
      } else if (event.key.length === 1 && event.key !== " ") {
        // A printable character ("Enter", "Shift" etc. are longer):
        // open with it already typed.
        event.preventDefault();
        open(event.key);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const count = results.length;
    if (event.key === "ArrowDown" && count > 0) {
      event.preventDefault(); // don't move the text cursor
      setActive((i) => (i + 1) % count);
    } else if (event.key === "ArrowUp" && count > 0) {
      event.preventDefault();
      setActive((i) => (i - 1 + count) % count);
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(active);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => open()}
        aria-keyshortcuts="Control+K /"
      >
        Search
      </button>

      <dialog
        ref={dialogRef}
        className="palette"
        aria-label="Search courses and routes"
        onClose={() => setQuery("")}
        // A click on the dialog element itself (not its contents) is a
        // click on the dimmed area around it: close, like most modals.
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="palette-body">
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={
              results.length > 0 ? optionId(active) : undefined
            }
            placeholder="Course or route…"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0); // new results: highlight the best one
            }}
            onKeyDown={onInputKeyDown}
          />

          <ul id={listId} role="listbox" className="palette-results">
            {results.map((result, index) => (
              <li
                key={result.to}
                id={optionId(index)}
                role="option"
                aria-selected={index === active}
                onMouseMove={() => setActive(index)}
                onClick={() => choose(index)}
              >
                {result.label}
              </li>
            ))}
          </ul>

          {query.trim() !== "" && results.length === 0 && <p>No matches.</p>}
        </div>
      </dialog>
    </>
  );
}
