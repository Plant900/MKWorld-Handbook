import type { Guide } from "../../types";
import "./GuideView.css";
import { ShortcutCard } from "./ShortcutCard";

/** The part shared by course and route pages: shortcuts and tips. */
export function GuideView({ guide }: { guide: Guide }) {
  return (
    <>
      <section>
        <h2>Shortcuts</h2>
        {guide.shortcuts.length === 0 ? (
          <p>No shortcuts documented yet.</p>
        ) : (
          // Already sorted into race order by the data index.
          <ol>
            {guide.shortcuts.map((shortcut) => (
              <li key={shortcut.id}>
                <ShortcutCard shortcut={shortcut} minimap={guide.minimap} />
              </li>
            ))}
          </ol>
        )}
      </section>

      {guide.tips.length > 0 && (
        <section>
          <h2>Tips</h2>
          <ul>
            {guide.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
