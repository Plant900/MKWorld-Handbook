import { useState } from "react";
import type { Media, Method, MinimapImage, Shortcut } from "../../types";
import { DIFFICULTY_NAMES, PRIORITY_NAMES } from "./labels";
import { MethodSwitcher } from "./MethodSwitcher";
import { Minimap } from "./Minimap";

/**
 * One shortcut: what it is, how to do it, and where it is on the map.
 *
 * The selected method lives here, not in MethodSwitcher, because two parts
 * need it: the switcher (to highlight a button) and MethodDetails (to show
 * that method). State goes in the closest common parent of everything that
 * uses it, and is passed down as props.
 * https://react.dev/learn/sharing-state-between-components
 */
export function ShortcutCard({
  shortcut,
  minimap,
}: {
  shortcut: Shortcut;
  minimap: MinimapImage | undefined;
}) {
  const [selected, setSelected] = useState(0);
  // With noUncheckedIndexedAccess this is `Method | undefined`.
  const method = shortcut.methods[selected];

  return (
    <article className="shortcut-card">
      <div className="shortcut-card-body">
        <p>
          {PRIORITY_NAMES[shortcut.priority]}
          {shortcut.timeSaved && ` · saves ${shortcut.timeSaved}`}
        </p>
        <h3>{shortcut.name}</h3>
        <p>{shortcut.description}</p>
        <MethodSwitcher
          methods={shortcut.methods}
          selected={selected}
          onSelect={setSelected}
        />
        {method && <MethodDetails method={method} />}
      </div>
      {minimap && <Minimap image={minimap} marker={shortcut.position} />}
    </article>
  );
}

function MethodDetails({ method }: { method: Method }) {
  return (
    <div>
      <p>{DIFFICULTY_NAMES[method.difficulty]}</p>
      {method.notes && <p>{method.notes}</p>}
      {method.media?.map((media, i) => (
        // A plain link for now: nothing loads until it's tapped.
        <a key={i} href={mediaUrl(media)} target="_blank" rel="noreferrer">
          Watch video{method.media && method.media.length > 1 && ` ${i + 1}`}
        </a>
      ))}
    </div>
  );
}

function mediaUrl(media: Media): string {
  return media.kind === "youtube"
    ? `https://www.youtube.com/watch?v=${media.videoId}&t=${media.start}s`
    : import.meta.env.BASE_URL + media.src;
}
