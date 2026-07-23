"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Wordmark } from "./Wordmark";
import { useCart } from "@/lib/cart";
import { useBrand, BRANDS, type BrandId } from "@/lib/brand";

const LINKS = [
  { href: "/shop", label: "SHOP" },
  { href: "/build", label: "BUILD" },
  { href: "/lookbook", label: "LOOKBOOK" },
  { href: "/about", label: "TRANSMISSION" },
];

function BrandToggle({ compact = false }: { compact?: boolean }) {
  const { brand, setBrand } = useBrand();
  return (
    <div
      className={`flex border border-smoke/50 ${compact ? "" : "mr-2"}`}
      role="group"
      aria-label="Switch label"
    >
      {(Object.keys(BRANDS) as BrandId[]).map((id) => (
        <button
          key={id}
          onClick={() => setBrand(id)}
          aria-pressed={brand === id}
          className={`px-3 py-1.5 font-mono text-[10px] tracking-widest transition-colors ${
            brand === id
              ? "bg-accent text-pitch"
              : "text-fog hover:text-bone"
          }`}
        >
          {BRANDS[id].label}
        </button>
      ))}
    </div>
  );
}

export function Nav() {
  const { count, setOpen } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[9990] transition-all duration-300 ${
        scrolled
          ? "border-b border-smoke/40 bg-void/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-8">
        <Wordmark />

        <div className="hidden items-center gap-8 md:flex">
          <BrandToggle />
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-mono text-[11px] tracking-widest transition-colors ${
                pathname.startsWith(link.href)
                  ? "text-accent"
                  : "text-fog hover:text-bone"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => setOpen(true)}
            className="font-mono text-[11px] tracking-widest text-bone transition-colors hover:text-accent"
          >
            CART [{count}]
          </button>
        </div>

        {/* mobile */}
        <div className="flex items-center gap-4 md:hidden">
          <BrandToggle compact />
          <button
            onClick={() => setOpen(true)}
            className="font-mono text-[11px] tracking-widest text-bone"
          >
            [{count}]
          </button>
          <button
            onClick={() => setMenu((m) => !m)}
            className="font-mono text-[11px] tracking-widest text-bone"
            aria-label="Toggle menu"
          >
            {menu ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* mobile drawer — smooth height/fade with staggered links */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-smoke/40 bg-void/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col px-5 py-4">
              {LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    className="block border-b border-smoke/20 py-3 font-mono text-xs tracking-widest text-fog transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
