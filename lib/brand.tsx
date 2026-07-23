"use client";

/**
 * SIGNAL-LOST brand family.
 *
 * SIGNAL-LOST is the house/site brand; VYPR and VYNM are the two apparel
 * labels under it (per the project handoff brief — this is locked):
 *   VYPR — menswear, "The Strike" — ultraviolet #a855f7 (the original
 *          SIGNAL-LOST purple; owner retired the earlier crimson)
 *   VYNM — womenswear, "The Lure" — acid #B6FF4D
 *
 * One unified shell with an in-site toggle: switching labels recolors the
 * whole site (via the `--accent` CSS variable / `data-brand` attribute set
 * here), swaps hero copy, and re-scopes the product set and trending rail.
 */

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type BrandId = "vypr" | "vynm";

export interface BrandConfig {
  id: BrandId;
  label: string;
  epithet: string;
  /** accent color as hex (for inline SVG/canvas uses) */
  accent: string;
  /** hero eyebrow + blurb */
  heroTag: string;
  blurb: string;
  /** product ids in the rotating trending rail (3 slots) */
  trending: string[];
}

export const BRANDS: Record<BrandId, BrandConfig> = {
  vypr: {
    id: "vypr",
    label: "VYPR",
    epithet: "THE STRIKE",
    accent: "#a855f7",
    heroTag: "VYPR / THE STRIKE — LIVE NOW",
    blurb:
      "Menswear from the SIGNAL-LOST family. Serpent-led ink, embroidery-first, cut for the strike. Real over flashy.",
    trending: ["vx-101", "vx-002", "vx-105"],
  },
  vynm: {
    id: "vynm",
    label: "VYNM",
    epithet: "THE LURE",
    accent: "#B6FF4D",
    heroTag: "VYNM / THE LURE — LIVE NOW",
    blurb:
      "Womenswear from the SIGNAL-LOST family. The same dark ink language, tuned to the lure. Classy over loud.",
    trending: ["vx-103", "vx-104", "vx-012"],
  },
};

const STORAGE_KEY = "signallost.brand";

interface BrandContextValue {
  brand: BrandId;
  config: BrandConfig;
  setBrand: (b: BrandId) => void;
  toggle: () => void;
}

const BrandContext = createContext<BrandContextValue | null>(null);

export function BrandProvider({ children }: { children: ReactNode }) {
  const [brand, setBrandState] = useState<BrandId>("vypr");

  // Restore last-viewed label; default is VYPR.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "vypr" || saved === "vynm") setBrandState(saved);
    } catch {
      /* ignore */
    }
  }, []);

  // Recolor the entire site: data-brand drives the --accent CSS variable.
  useEffect(() => {
    document.documentElement.setAttribute("data-brand", brand);
    try {
      localStorage.setItem(STORAGE_KEY, brand);
    } catch {
      /* ignore */
    }
  }, [brand]);

  const value = useMemo<BrandContextValue>(
    () => ({
      brand,
      config: BRANDS[brand],
      setBrand: setBrandState,
      toggle: () => setBrandState((b) => (b === "vypr" ? "vynm" : "vypr")),
    }),
    [brand]
  );

  return <BrandContext.Provider value={value}>{children}</BrandContext.Provider>;
}

export function useBrand(): BrandContextValue {
  const ctx = useContext(BrandContext);
  if (!ctx) throw new Error("useBrand must be used within BrandProvider");
  return ctx;
}
