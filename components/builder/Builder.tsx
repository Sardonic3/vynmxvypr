"use client";

import { useEffect, useRef, useState } from "react";
import { useCart, type CustomBuild } from "@/lib/cart";
import {
  useCurrency,
  garmentBaseMinor,
  printSurchargeMinor,
} from "@/lib/currency";
import {
  GARMENTS,
  getGarment,
  CUSTOM_PRINT_SURCHARGE,
} from "@/lib/garments";
import { ART_PRESETS, ART_COLORS, getArtPreset } from "@/lib/artPresets";
import { GarmentSilhouette } from "../GarmentSilhouette";
import { ArtGraphic } from "../ArtGraphic";
import { BuildPreview } from "../BuildPreview";

const STORAGE_KEY = "vynmxvypr.build.v1";

interface DesignState {
  garmentId: string;
  colorway: string;
  size: string | null;
  artId: string | null;
  artColor: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

const DEFAULT: DesignState = {
  garmentId: GARMENTS[0].id,
  colorway: GARMENTS[0].colorways[0],
  size: null,
  artId: null,
  artColor: "#a855f7",
  x: 0.5,
  y: 0.5,
  scale: 0.7,
  rotation: 0,
};

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

/** Snap a fraction to dead-center when close enough (feels magnetic while dragging). */
const SNAP = 0.045;
const snapCenter = (n: number) => (Math.abs(n - 0.5) < SNAP ? 0.5 : n);

/** One tap of the nudge pad moves the art by this fraction of the print zone. */
const NUDGE = 0.025;

export function Builder() {
  const { addCustom } = useCart();
  const { currency, format } = useCurrency();
  const [d, setD] = useState<DesignState>(DEFAULT);
  const [pulse, setPulse] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const zoneRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const garment = getGarment(d.garmentId)!;

  // Restore an in-progress design (once, on mount).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as DesignState;
        if (saved && getGarment(saved.garmentId)) setD({ ...DEFAULT, ...saved });
      }
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist the design as it changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
    } catch {
      /* ignore */
    }
  }, [d]);

  // Default the size for the current garment (single-size garments auto-select).
  useEffect(() => {
    setD((prev) => {
      const g = getGarment(prev.garmentId)!;
      const colorway = g.colorways.includes(prev.colorway) ? prev.colorway : g.colorways[0];
      let size = prev.size;
      if (g.sizes.length === 1) size = g.sizes[0];
      else if (size && !g.sizes.includes(size)) size = null;
      return { ...prev, colorway, size };
    });
  }, [d.garmentId]);

  // Display pricing follows the visitor's currency; the stored build keeps
  // USD as the canonical fallback (see CustomBuild.price).
  const baseDisplay = garmentBaseMinor(garment, currency);
  const surchargeDisplay = printSurchargeMinor(currency);
  const unitDisplay = baseDisplay + (d.artId ? surchargeDisplay : 0);
  const unitPriceUSD = garment.basePrice + (d.artId ? CUSTOM_PRINT_SURCHARGE : 0);

  function place(clientX: number, clientY: number) {
    const el = zoneRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setD((prev) => ({
      ...prev,
      x: snapCenter(clamp((clientX - r.left) / r.width)),
      y: snapCenter(clamp((clientY - r.top) / r.height)),
    }));
  }

  function nudge(dx: number, dy: number) {
    setD((prev) => ({
      ...prev,
      x: clamp(prev.x + dx),
      y: clamp(prev.y + dy),
    }));
  }

  const zoneProps = d.artId
    ? {
        onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
          dragging.current = true;
          setDragActive(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          place(e.clientX, e.clientY);
        },
        onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
          if (dragging.current) place(e.clientX, e.clientY);
        },
        onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => {
          dragging.current = false;
          setDragActive(false);
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            /* ignore */
          }
        },
      }
    : undefined;

  function handleAdd() {
    if (!d.size) return;
    const art = d.artId ? getArtPreset(d.artId) : null;
    const build: CustomBuild = {
      garmentId: garment.id,
      garmentName: garment.name,
      shape: garment.shape,
      colorway: d.colorway,
      artId: d.artId,
      artName: art ? art.name : null,
      artColor: d.artColor,
      x: d.x,
      y: d.y,
      scale: d.scale,
      rotation: d.rotation,
      price: unitPriceUSD,
    };
    addCustom(build, d.size, 1);
    setPulse(true);
    setTimeout(() => setPulse(false), 700);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
      {/* Preview */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative overflow-hidden border border-smoke/40 bg-gradient-to-b from-ash/60 to-pitch p-6">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 4px)",
            }}
          />
          <BuildPreview
            garmentId={d.garmentId}
            colorway={d.colorway}
            artId={d.artId}
            artColor={d.artColor}
            x={d.x}
            y={d.y}
            scale={d.scale}
            rotation={d.rotation}
            showZoneOutline={!!d.artId}
            showCenterGuide={dragActive}
            zoneRef={zoneRef}
            zoneProps={zoneProps}
            className="mx-auto max-w-[280px] sm:max-w-[360px]"
          />
          <div className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] tracking-widest text-bone/50">
            {garment.name}
            {d.size ? ` · ${d.size}` : ""}
          </div>
          <p className="mt-3 text-center font-mono text-[10px] tracking-widest text-fog/60">
            {d.artId ? "DRAG ART TO REPOSITION" : "PICK ART BELOW TO BEGIN"}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-8">
        {/* Garment */}
        <Section label="GARMENT" hint={garment.tagline}>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
            {GARMENTS.map((g) => {
              const active = g.id === d.garmentId;
              return (
                <button
                  key={g.id}
                  onClick={() => setD((prev) => ({ ...prev, garmentId: g.id }))}
                  className={`flex flex-col items-center border p-2 transition-colors ${
                    active
                      ? "border-accent bg-accent/10"
                      : "border-smoke/40 hover:border-bone/60"
                  }`}
                  aria-pressed={active}
                >
                  <div className="h-16 w-16">
                    <GarmentSilhouette shape={g.shape} color="#1a1a1d" />
                  </div>
                  <span className="mt-1 font-mono text-[9px] tracking-widest text-fog">
                    {g.name.replace("BLANK ", "")}
                  </span>
                </button>
              );
            })}
          </div>
        </Section>

        {/* Body color */}
        <Section label="BODY COLOR">
          <div className="flex flex-wrap gap-2">
            {garment.colorways.map((c) => (
              <Swatch
                key={c}
                color={c}
                active={c === d.colorway}
                onClick={() => setD((prev) => ({ ...prev, colorway: c }))}
              />
            ))}
          </div>
        </Section>

        {/* Size */}
        <Section label="SIZE" hint={garment.sizes.length === 1 ? "ONE SIZE" : undefined}>
          <div className="flex flex-wrap gap-2">
            {garment.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setD((prev) => ({ ...prev, size: s }))}
                className={`min-w-[3rem] border px-3 py-2 font-mono text-[11px] tracking-widest transition-colors ${
                  d.size === s
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-smoke/50 text-bone hover:border-bone"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </Section>

        {/* Art */}
        <Section label="ART" hint="Curated presets — no uploads.">
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={() => setD((prev) => ({ ...prev, artId: null }))}
              className={`flex aspect-square items-center justify-center border font-mono text-[9px] tracking-widest transition-colors ${
                d.artId === null
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-smoke/40 text-fog hover:border-bone/60"
              }`}
            >
              NONE
            </button>
            {ART_PRESETS.map((a) => {
              const active = a.id === d.artId;
              return (
                <button
                  key={a.id}
                  onClick={() => setD((prev) => ({ ...prev, artId: a.id }))}
                  title={a.name}
                  className={`flex aspect-square items-center justify-center border p-2 transition-colors ${
                    active ? "border-accent bg-accent/10" : "border-smoke/40 hover:border-bone/60"
                  }`}
                  aria-pressed={active}
                >
                  <ArtGraphic artId={a.id} color="#e8e8e6" className="h-full w-full" />
                </button>
              );
            })}
          </div>
        </Section>

        {/* Art color + placement (only when art chosen) */}
        {d.artId && (
          <>
            <Section label="ART COLOR">
              <div className="flex flex-wrap gap-2">
                {ART_COLORS.map((c) => (
                  <Swatch
                    key={c}
                    color={c}
                    active={c === d.artColor}
                    onClick={() => setD((prev) => ({ ...prev, artColor: c }))}
                  />
                ))}
              </div>
            </Section>

            <Section label="PLACEMENT" hint="Drag on the preview to move.">
              <div className="space-y-4">
                <SliderRow
                  label="SIZE"
                  value={d.scale}
                  min={0.25}
                  max={1}
                  step={0.01}
                  display={`${Math.round(d.scale * 100)}%`}
                  onChange={(v) => setD((prev) => ({ ...prev, scale: v }))}
                />
                <SliderRow
                  label="ROTATE"
                  value={d.rotation}
                  min={-180}
                  max={180}
                  step={1}
                  display={`${Math.round(d.rotation)}°`}
                  onChange={(v) => setD((prev) => ({ ...prev, rotation: v }))}
                />

                {/* nudge pad + center */}
                <div className="flex items-center gap-6">
                  <div className="grid grid-cols-3 gap-1">
                    <span />
                    <NudgeBtn label="▲" onClick={() => nudge(0, -NUDGE)} />
                    <span />
                    <NudgeBtn label="◀" onClick={() => nudge(-NUDGE, 0)} />
                    <NudgeBtn label="●" onClick={() => setD((p) => ({ ...p, x: 0.5, y: 0.5 }))} title="Center" />
                    <NudgeBtn label="▶" onClick={() => nudge(NUDGE, 0)} />
                    <span />
                    <NudgeBtn label="▼" onClick={() => nudge(0, NUDGE)} />
                    <span />
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => setD((p) => ({ ...p, x: 0.5, y: 0.5 }))}
                      className="border border-smoke/50 px-3 py-2 font-mono text-[10px] tracking-widest text-bone transition-colors hover:border-accent hover:text-accent"
                    >
                      CENTER ⊕
                    </button>
                    <button
                      onClick={() =>
                        setD((prev) => ({ ...prev, x: 0.5, y: 0.5, scale: 0.7, rotation: 0 }))
                      }
                      className="font-mono text-[10px] tracking-widest text-fog transition-colors hover:text-accent"
                    >
                      RESET ↺
                    </button>
                  </div>
                </div>
              </div>
            </Section>
          </>
        )}

        {/* Price + add */}
        <div className="border-t border-smoke/40 pt-6">
          <dl className="mb-4 space-y-2 font-mono text-[11px] tracking-widest">
            <div className="flex justify-between">
              <dt className="text-fog">{garment.name}</dt>
              <dd className="text-bone">{format(baseDisplay)}</dd>
            </div>
            {d.artId && (
              <div className="flex justify-between">
                <dt className="text-fog">CUSTOM PRINT</dt>
                <dd className="text-bone">+{format(surchargeDisplay)}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-smoke/30 pt-2 text-sm">
              <dt className="text-bone">UNIT</dt>
              <dd className="text-accent">{format(unitDisplay)}</dd>
            </div>
          </dl>

          <button
            onClick={handleAdd}
            disabled={!d.size}
            className={`w-full px-6 py-4 font-mono text-xs font-semibold tracking-widest transition-all ${
              !d.size
                ? "cursor-not-allowed border border-smoke/50 text-fog/40"
                : pulse
                  ? "bg-acid text-pitch"
                  : "bg-bone text-pitch hover:bg-accent"
            }`}
          >
            {!d.size ? "SELECT A SIZE" : pulse ? "ADDED ✓" : "ADD BUILD TO CART ▸"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <span className="font-mono text-[11px] tracking-widest text-fog">{label}</span>
        {hint && (
          <span className="font-mono text-[9px] tracking-widest text-fog/50">{hint}</span>
        )}
      </div>
      {children}
    </div>
  );
}

function Swatch({
  color,
  active,
  onClick,
}: {
  color: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`h-9 w-9 border transition-transform ${
        active ? "border-accent ring-1 ring-accent" : "border-smoke/50 hover:scale-110"
      }`}
      style={{ backgroundColor: color }}
      title={color}
    />
  );
}

function NudgeBtn({
  label,
  onClick,
  title,
}: {
  label: string;
  onClick: () => void;
  title?: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="flex h-9 w-9 items-center justify-center border border-smoke/50 font-mono text-[10px] text-bone transition-colors hover:border-accent hover:text-accent"
    >
      {label}
    </button>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-1 flex justify-between font-mono text-[10px] tracking-widest text-fog">
        <span>{label}</span>
        <span className="text-bone">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full"
        style={{ accentColor: "rgb(var(--accent))" }}
      />
    </div>
  );
}
