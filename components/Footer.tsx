import Link from "next/link";
import { Sigil } from "./Wordmark";

export function Footer() {
  return (
    <footer className="relative border-t border-smoke/40 bg-pitch">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <Sigil className="h-8 w-8 text-accent" />
              <span className="font-mono text-sm tracking-brand text-bone">
                SIGNAL-LOST
              </span>
            </div>
            <p className="mt-4 max-w-[34ch] font-mono text-[11px] leading-relaxed text-fog">
              One house, two labels — VYPR (The Strike) and VYNM (The Lure).
              Dark ink, screened and stitched, broadcast in limited frequencies.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-widest text-fog/60">
              INDEX
            </h4>
            <ul className="mt-4 space-y-2">
              {[
                { href: "/shop", label: "SHOP" },
                { href: "/lookbook", label: "LOOKBOOK" },
                { href: "/about", label: "TRANSMISSION" },
                { href: "/cart", label: "CART" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-mono text-[11px] tracking-widest text-bone/70 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-widest text-fog/60">
              FREQUENCY
            </h4>
            <p className="mt-4 max-w-[24ch] font-mono text-[11px] leading-relaxed text-fog">
              Drops are announced once and never restocked. Tune in.
            </p>
            <form className="mt-4 flex border border-smoke/50">
              <input
                type="email"
                required
                placeholder="you@void"
                className="w-full bg-transparent px-3 py-2 font-mono text-[11px] text-bone placeholder:text-fog/40 focus:outline-none"
              />
              <button
                type="submit"
                className="border-l border-smoke/50 px-3 font-mono text-[11px] tracking-widest text-accent transition-colors hover:bg-accent hover:text-pitch"
              >
                ▸
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-smoke/30 pt-6 md:flex-row md:items-center">
          <span className="font-mono text-[10px] tracking-widest text-fog/50">
            © {new Date().getFullYear()} SIGNAL-LOST — ALL FREQUENCIES RESERVED
          </span>
          <span className="font-mono text-[10px] tracking-widest text-fog/50">
            NO CARRIER · NO RETURN
          </span>
        </div>
      </div>
    </footer>
  );
}
