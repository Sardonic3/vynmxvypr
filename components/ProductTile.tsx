import { Sigil } from "./Wordmark";
import { GarmentSilhouette } from "./GarmentSilhouette";
import { ArtGraphic } from "./ArtGraphic";
import type { Product } from "@/lib/products";

/**
 * A generated placeholder "image" for a product. No external assets: a
 * two-stop gradient from the product's swatch, a noise veil, scanlines, and the
 * sigil watermark. Looks intentional rather than broken, and real photography
 * drops straight into this slot later.
 *
 * Products with `typeArt` (the QUIET SIGNALS minimal-type drop) render the
 * actual tee + typographic design from the art registry instead.
 */

// Chest print zone of the tee silhouette (fractions of the 400×480 garment box)
// — matches the blank-tee zone in lib/garments.ts.
const TEE_ZONE = { x: 0.32, y: 0.3, w: 0.36, h: 0.34 };

export function ProductTile({
  product,
  className = "",
  large = false,
}: {
  product: Product;
  className?: string;
  large?: boolean;
}) {
  const [a, b] = product.swatch;

  // Real photography wins over any generated placeholder: set `img` on the
  // product and it renders here automatically (see the handoff brief — all
  // placeholders ship as img: null and never go to a public launch).
  if (product.img) {
    return (
      <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.img}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute bottom-2 left-2 font-mono text-[10px] tracking-widest text-bone/40">
          {product.id.toUpperCase()}
        </div>
      </div>
    );
  }

  if (product.typeArt) {
    const { artId, artColor, bodyColor } = product.typeArt;
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-ash/50 to-pitch ${className}`}
        aria-hidden="true"
      >
        <div
          className="relative"
          style={{ aspectRatio: "400 / 480", height: "92%", maxWidth: "100%" }}
        >
          <GarmentSilhouette shape="tee" color={bodyColor} className="absolute inset-0" />
          <div
            className="absolute flex items-center justify-center"
            style={{
              left: `${TEE_ZONE.x * 100}%`,
              top: `${TEE_ZONE.y * 100}%`,
              width: `${TEE_ZONE.w * 100}%`,
              height: `${TEE_ZONE.h * 100}%`,
            }}
          >
            <div style={{ width: "88%", aspectRatio: "1" }}>
              <ArtGraphic artId={artId} color={artColor} />
            </div>
          </div>
        </div>
        {/* scanlines keep it in the site's language */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 4px)",
          }}
        />
        <div className="absolute bottom-2 left-2 font-mono text-[10px] tracking-widest text-bone/40">
          {product.id.toUpperCase()}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 120% at 30% 20%, ${a}33 0%, transparent 55%), linear-gradient(150deg, ${b} 0%, #050506 70%)`,
      }}
      aria-hidden="true"
    >
      {/* drifting glow blob */}
      <div
        className="absolute inset-0 animate-drift opacity-60 blur-2xl"
        style={{
          background: `radial-gradient(40% 40% at 50% 50%, ${a}55 0%, transparent 70%)`,
        }}
      />
      {/* scanlines */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 4px)",
        }}
      />
      {/* sigil watermark */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Sigil
          className={`text-bone/20 ${large ? "h-40 w-40" : "h-20 w-20"}`}
        />
      </div>
      {/* code label */}
      <div className="absolute bottom-2 left-2 font-mono text-[10px] tracking-widest text-bone/40">
        {product.id.toUpperCase()}
      </div>
    </div>
  );
}
