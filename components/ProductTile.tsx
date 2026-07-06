import { Sigil } from "./Wordmark";
import type { Product } from "@/lib/products";

/**
 * A generated placeholder "image" for a product. No external assets: a
 * two-stop gradient from the product's swatch, a noise veil, scanlines, and the
 * sigil watermark. Looks intentional rather than broken, and real photography
 * drops straight into this slot later.
 */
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
