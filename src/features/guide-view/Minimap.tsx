import type { CSSProperties } from "react";
import type { MinimapImage, Point } from "../../types";

/**
 * A minimap with an optional marker on it.
 *
 * The map SVG is used as a CSS *mask*: the element is filled with a colour
 * from the stylesheet, and the SVG's shape decides where that colour shows.
 * That lets CSS pick the map's colour (e.g. differently in dark mode),
 * which an <img> can't do. https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image
 *
 * `aspect-ratio` reserves the map's exact space before the SVG loads, the
 * same job `width`/`height` do on an <img>.
 *
 * The marker is placed with percentages, which is why `Point` stores 0–1
 * fractions: 0.8 becomes `left: 80%`, the right spot at any size. An
 * absolutely positioned element is placed relative to its nearest
 * positioned ancestor, here `.minimap` (`position: relative` in CSS).
 * https://developer.mozilla.org/en-US/docs/Web/CSS/position
 */
export function Minimap({
  image,
  marker,
}: {
  image: MinimapImage;
  marker?: Point;
}) {
  // Files in public/ are served from the site's base folder.
  const url = import.meta.env.BASE_URL + image.src;
  const trackStyle: CSSProperties = { maskImage: `url("${url}")` };

  return (
    <div
      className="minimap"
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
    >
      <div
        className="minimap-track"
        role="img"
        aria-label="Minimap"
        style={trackStyle}
      />
      {marker && (
        <span
          className="minimap-marker"
          style={{ left: `${marker.x * 100}%`, top: `${marker.y * 100}%` }}
        />
      )}
    </div>
  );
}
