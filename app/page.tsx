import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProductCard } from "@/components/ProductCard";
import { BuildPreview } from "@/components/BuildPreview";
import { CATEGORIES, featured } from "@/lib/products";

export default function HomePage() {
  const drops = featured(4);

  return (
    <>
      <Hero />

      <Marquee
        items={[
          "GHOST FREQUENCY",
          "NO CARRIER",
          "LIMITED BROADCAST",
          "HAND-SCREENED",
          "NO RESTOCK",
          "SIGNAL-LOST",
        ]}
      />

      {/* Featured drop */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-brand text-ultra">
              DROP 02 / QUIET SIGNALS
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-bone md:text-6xl">
              LATEST BROADCAST
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden font-mono text-[11px] tracking-widest text-fog transition-colors hover:text-ultra md:block"
          >
            ALL PRODUCTS ▸
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {drops.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <Link
          href="/shop"
          className="mt-8 block text-center font-mono text-[11px] tracking-widest text-fog md:hidden"
        >
          ALL PRODUCTS ▸
        </Link>
      </section>

      {/* Categories */}
      <section className="border-t border-smoke/40 bg-pitch">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-8">
          <h2 className="mb-10 font-display text-3xl font-bold text-bone md:text-5xl">
            THE FULL SPECTRUM
          </h2>
          <div className="grid gap-px overflow-hidden border border-smoke/40 bg-smoke/40 md:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?c=${cat.id}`}
                className="group relative flex min-h-[220px] flex-col justify-between bg-void p-6 transition-colors hover:bg-ash"
              >
                <span className="font-mono text-[10px] tracking-widest text-fog/50">
                  {cat.id.toUpperCase()}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-bone transition-colors group-hover:text-ultra">
                    {cat.label}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-fog">
                    {cat.blurb}
                  </p>
                  <span className="mt-4 inline-block font-mono text-[11px] tracking-widest text-fog opacity-0 transition-opacity group-hover:opacity-100">
                    ENTER ▸
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Build your own — the studio */}
      <section className="border-t border-smoke/40">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-24 md:grid-cols-2 md:px-8">
          <div className="order-2 md:order-1">
            <p className="font-mono text-[11px] tracking-brand text-acid">THE STUDIO</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-bone md:text-6xl">
              BUILD YOUR OWN
            </h2>
            <p className="mt-4 max-w-[46ch] font-mono text-xs leading-relaxed text-fog">
              Pick a garment. Drop a piece of curated art. Move it until it&rsquo;s
              yours. A one-off, assembled by you and screened by us — no two
              signals alike. No uploads, no noise; just the archive and your hand.
            </p>
            <Link
              href="/build"
              className="mt-8 inline-block bg-bone px-8 py-4 font-mono text-xs font-semibold tracking-widest text-pitch transition-colors hover:bg-ultra"
            >
              ENTER THE STUDIO ▸
            </Link>
          </div>
          <div className="order-1 mx-auto w-full max-w-[320px] border border-smoke/40 bg-gradient-to-b from-ash/60 to-pitch p-6 md:order-2">
            <BuildPreview
              garmentId="blank-tee"
              colorway="#0a0a0b"
              artId="sigil"
              artColor="#a855f7"
              x={0.5}
              y={0.45}
              scale={0.7}
              rotation={0}
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Manifesto teaser */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full opacity-20 blur-[120px]"
            style={{ background: "radial-gradient(circle, #a855f7 0%, transparent 70%)" }}
          />
        </div>
        <div className="relative mx-auto max-w-3xl px-5 py-32 text-center md:px-8">
          <p className="font-mono text-[11px] tracking-brand text-ultra">
            THE TRANSMISSION
          </p>
          <p className="mt-8 font-display text-2xl font-medium leading-snug text-bone md:text-4xl">
            &ldquo;We make clothing for the version of you that only exists
            after midnight — the one tuned to the channels everyone else stopped
            watching.&rdquo;
          </p>
          <Link
            href="/about"
            className="mt-10 inline-block border border-smoke px-8 py-4 font-mono text-xs tracking-widest text-bone transition-colors hover:border-ultra hover:text-ultra"
          >
            READ THE MANIFESTO ▸
          </Link>
        </div>
      </section>
    </>
  );
}
