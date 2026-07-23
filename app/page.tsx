import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { BuildPreview } from "@/components/BuildPreview";
import { ArtGraphic } from "@/components/ArtGraphic";
import { FeaturedRail, TrendingRail } from "@/components/BrandRails";
import { ArchiveRail } from "@/components/ArchiveRail";
import { Story } from "@/components/Story";
import { CATEGORIES } from "@/lib/products";

const COMING_SOON = [
  {
    id: "omen",
    name: "OMEN",
    blurb: "Raven. Bat. Kraken. Carriers of bad news, stitched heavy.",
    artId: "kraken",
  },
  {
    id: "hex",
    name: "HEX",
    blurb: "Serpent eye, spirals, skulls. The curse range.",
    artId: "serpent-dagger",
  },
  {
    id: "mirage",
    name: "MIRAGE",
    blurb: "Psychedelic. What you saw wasn't there.",
    artId: "static-burst",
  },
];

export default function HomePage() {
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

      {/* Featured drop — brand-scoped, follows the VYPR/VYNM toggle */}
      <FeaturedRail />

      {/* Trending — 3 rotating slots per label, infinite rail */}
      <TrendingRail />

      {/* Storytelling — scroll-driven chapters over a generated signal field */}
      <Story />

      {/* The full glyph archive — infinite counter-scrolling rail */}
      <ArchiveRail />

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
                  <h3 className="font-display text-2xl font-bold text-bone transition-colors group-hover:text-accent">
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
              className="mt-8 inline-block bg-bone px-8 py-4 font-mono text-xs font-semibold tracking-widest text-pitch transition-colors hover:bg-accent"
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

      {/* Coming soon — next frequencies */}
      <section className="border-t border-smoke/40">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-8">
          <p className="font-mono text-[11px] tracking-brand text-accent">
            NEXT FREQUENCIES
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold text-bone md:text-6xl">
            COMING SOON
          </h2>
          <div className="mt-10 grid gap-px overflow-hidden border border-smoke/40 bg-smoke/40 md:grid-cols-3">
            {COMING_SOON.map((range) => (
              <div
                key={range.id}
                className="group relative flex min-h-[260px] flex-col justify-between bg-void p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-fog/50">
                    SERIES {range.id.toUpperCase()}
                  </span>
                  <span className="border border-smoke/50 px-2 py-1 font-mono text-[9px] tracking-widest text-fog/60">
                    LOCKED
                  </span>
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15 transition-opacity duration-500 group-hover:opacity-40">
                  <div className="h-36 w-36">
                    <ArtGraphic artId={range.artId} color="#e8e8e6" />
                  </div>
                </div>
                <div className="relative">
                  <h3 className="font-display text-3xl font-bold text-bone transition-colors group-hover:text-accent">
                    {range.name}
                  </h3>
                  <p className="mt-2 max-w-[30ch] font-mono text-[11px] leading-relaxed text-fog">
                    {range.blurb}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto teaser */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full opacity-20 blur-[120px]"
            style={{ background: "radial-gradient(circle, rgb(var(--accent)) 0%, transparent 70%)" }}
          />
        </div>
        <div className="relative mx-auto max-w-3xl px-5 py-32 text-center md:px-8">
          <p className="font-mono text-[11px] tracking-brand text-accent">
            THE TRANSMISSION
          </p>
          <p className="mt-8 font-display text-2xl font-medium leading-snug text-bone md:text-4xl">
            &ldquo;We make clothing for the version of you that only exists
            after midnight — the one tuned to the channels everyone else stopped
            watching.&rdquo;
          </p>
          <Link
            href="/about"
            className="mt-10 inline-block border border-smoke px-8 py-4 font-mono text-xs tracking-widest text-bone transition-colors hover:border-accent hover:text-accent"
          >
            READ THE MANIFESTO ▸
          </Link>
        </div>
      </section>
    </>
  );
}
