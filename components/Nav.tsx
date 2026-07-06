"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "./Wordmark";
import { useCart } from "@/lib/cart";

const LINKS = [
  { href: "/shop", label: "SHOP" },
  { href: "/build", label: "BUILD" },
  { href: "/lookbook", label: "LOOKBOOK" },
  { href: "/about", label: "TRANSMISSION" },
];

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
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-mono text-[11px] tracking-widest transition-colors ${
                pathname.startsWith(link.href)
                  ? "text-ultra"
                  : "text-fog hover:text-bone"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => setOpen(true)}
            className="font-mono text-[11px] tracking-widest text-bone transition-colors hover:text-ultra"
          >
            CART [{count}]
          </button>
        </div>

        {/* mobile */}
        <div className="flex items-center gap-5 md:hidden">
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

      {/* mobile drawer */}
      {menu && (
        <div className="border-t border-smoke/40 bg-void/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col px-5 py-4">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-smoke/20 py-3 font-mono text-xs tracking-widest text-fog"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
