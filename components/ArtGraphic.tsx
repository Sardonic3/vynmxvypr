import { getArtPreset } from "@/lib/artPresets";

/**
 * Renders a preset art piece by id, recolored to `color`. The preset nodes are
 * drawn with `currentColor` in a 100×100 viewBox, so setting `color` on the SVG
 * is all it takes to retint them. Used both in the studio preview and the cart.
 */
export function ArtGraphic({
  artId,
  color,
  className = "",
}: {
  artId: string;
  color: string;
  className?: string;
}) {
  const preset = getArtPreset(artId);
  if (!preset) return null;
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={{ color, width: "100%", height: "100%", overflow: "visible" }}
      aria-hidden="true"
    >
      {preset.node}
    </svg>
  );
}
