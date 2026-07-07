import type { GarmentShape } from "@/lib/garments";

/**
 * Draws a blank garment as inline SVG in a 400×480 viewBox — no image assets,
 * matching the site's procedural aesthetic (see `ProductTile`). The body fills
 * with the chosen `color`; seams/details are drawn in a contrast tint so the
 * garment reads on both dark and light colorways.
 *
 * The print zone (from `Garment.printZone`) is overlaid by the builder in HTML,
 * not here — this component only renders the garment itself.
 */

export const GARMENT_VIEWBOX = { w: 400, h: 480 };

function isLight(hex: string): boolean {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  // perceptual luminance
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}

export function GarmentSilhouette({
  shape,
  color,
  className = "",
}: {
  shape: GarmentShape;
  color: string;
  className?: string;
}) {
  const seam = isLight(color) ? "rgba(0,0,0,0.28)" : "rgba(255,255,255,0.16)";
  const edge = isLight(color) ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.22)";

  return (
    <svg
      viewBox={`0 0 ${GARMENT_VIEWBOX.w} ${GARMENT_VIEWBOX.h}`}
      className={className}
      style={{ width: "100%", height: "100%", display: "block" }}
      aria-hidden="true"
    >
      <g fill={color} stroke={edge} strokeWidth="2" strokeLinejoin="round">
        {body(shape)}
      </g>
      <g fill="none" stroke={seam} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {seams(shape)}
      </g>
    </svg>
  );
}

function body(shape: GarmentShape) {
  switch (shape) {
    case "tee":
      return (
        <path d="M140 60 L100 82 L58 152 L96 178 L120 160 L120 420 L280 420 L280 160 L304 178 L342 152 L300 82 L260 60 C250 96 214 102 200 102 C186 102 150 96 140 60 Z" />
      );
    case "longsleeve":
      return (
        <path d="M140 60 L100 82 L38 300 L82 322 L120 202 L120 420 L280 420 L280 202 L318 322 L362 300 L300 82 L260 60 C250 96 214 102 200 102 C186 102 150 96 140 60 Z" />
      );
    case "hoodie":
      return (
        <>
          <path d="M138 96 L96 116 L54 186 L94 210 L120 190 L120 424 L280 424 L280 190 L306 210 L346 186 L304 116 L262 96 C250 132 214 140 200 140 C186 140 150 132 138 96 Z" />
          <path d="M138 96 C150 44 250 44 262 96 C214 128 186 128 138 96 Z" fillOpacity="0.85" />
        </>
      );
    case "shell":
      return (
        <>
          <path d="M132 80 L96 100 L60 176 L96 202 L120 182 L120 430 L280 430 L280 182 L304 202 L340 176 L304 100 L268 80 L210 96 L190 96 Z" />
          <path d="M190 96 L168 76 L200 72 L232 76 L210 96 Z" />
        </>
      );
    case "vest":
      return (
        <path d="M144 86 L118 112 L118 430 L282 430 L282 112 L256 86 L232 82 C224 108 208 112 200 112 C192 112 176 108 168 82 Z" />
      );
    case "cap":
      return (
        <>
          <path d="M90 236 Q90 122 200 122 Q310 122 310 236 Q200 224 90 236 Z" />
          <path d="M78 236 Q200 306 336 246 Q330 268 300 276 Q200 292 120 272 Q92 262 78 236 Z" />
        </>
      );
    case "beanie":
      return (
        <>
          <path d="M112 300 Q100 150 200 150 Q300 150 288 300 Z" />
          <rect x="104" y="298" width="192" height="34" rx="10" />
        </>
      );
    case "tank":
      return (
        <path d="M138 56 L128 130 L120 160 L120 420 L280 420 L280 160 L272 130 L262 56 L244 62 C240 110 224 140 200 140 C176 140 160 110 156 62 Z" />
      );
    case "bucket":
      return (
        <>
          <path d="M120 236 Q120 140 200 140 Q280 140 280 236 Z" />
          <path d="M78 236 L120 236 L280 236 L322 236 Q330 280 200 284 Q70 280 78 236 Z" />
        </>
      );
    case "tote":
      return (
        <>
          <path d="M148 120 Q148 70 200 70 Q252 70 252 120 L252 186 L232 186 L232 122 Q232 90 200 90 Q168 90 168 122 L168 186 L148 186 Z" />
          <path d="M116 180 L284 180 L296 430 L104 430 Z" />
        </>
      );
  }
}

function seams(shape: GarmentShape) {
  switch (shape) {
    case "tee":
    case "longsleeve":
      return <path d="M156 66 C170 92 200 98 200 98 C200 98 230 92 244 66" />;
    case "hoodie":
      return (
        <>
          <path d="M186 138 L186 210 M214 138 L214 210" />
          <rect x="150" y="330" width="100" height="60" rx="4" />
        </>
      );
    case "shell":
      return (
        <>
          <path d="M200 96 L200 430" />
          <path d="M150 340 H185 M215 340 H250" />
        </>
      );
    case "vest":
      return <path d="M200 112 L200 430 M168 82 C176 108 192 112 200 112 C208 112 224 108 232 82" />;
    case "cap":
      return <path d="M200 130 L200 224 M150 150 Q200 138 250 150" />;
    case "beanie":
      return (
        <>
          <path d="M150 156 Q200 300 150 300 M200 150 L200 300 M250 156 Q200 300 250 300" opacity="0.6" />
          <path d="M104 314 H296" />
        </>
      );
    case "tank":
      return <path d="M160 66 C168 116 184 134 200 134 C216 134 232 116 240 66" />;
    case "bucket":
      return (
        <>
          <path d="M120 236 L280 236" />
          <path d="M132 196 Q200 182 268 196" opacity="0.6" />
        </>
      );
    case "tote":
      return <path d="M128 196 L272 196" opacity="0.6" />;
  }
}
