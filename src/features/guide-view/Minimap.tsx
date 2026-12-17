import type { MinimapImage, Point } from "../../types";

/**
 * A minimap with an optional marker on it.
 *
 * The marker is placed with percentages, which is why `Point` stores 0–1
 * fractions: 0.8 becomes `left: 80%`, the right spot at any image size. An
 * absolutely positioned element is placed relative to its nearest
 * positioned ancestor, here the wrapper `div` (`position: relative` in CSS).
 * https://developer.mozilla.org/en-US/docs/Web/CSS/position
 */
export function Minimap({
  image,
  marker,
}: {
  image: MinimapImage;
  marker?: Point;
}) {
  return (
    <div className="minimap">
      <img
        // Files in public/ are served from the site's base folder.
        src={import.meta.env.BASE_URL + image.src}
        width={image.width}
        height={image.height}
        alt="Minimap"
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
