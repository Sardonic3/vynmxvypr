"use client";

import type { HTMLAttributes, Ref } from "react";
import { getGarment } from "@/lib/garments";
import { GarmentSilhouette } from "./GarmentSilhouette";
import { ArtGraphic } from "./ArtGraphic";

/**
 * Renders a custom build — a garment with a preset art piece placed inside its
 * print zone. Shared by the `/build` studio (interactive) and the cart
 * (static thumbnail), so the placement math lives in exactly one place.
 *
 * Positioning: the print zone is laid out as a fraction of the garment box;
 * inside it the art is centered on (`x`,`y`) fractions and sized as a fraction
 * (`scale`) of the zone width, then rotated. When `zoneProps` is supplied a
 * transparent drag surface fills the zone so the parent can move the art.
 */
export function BuildPreview({
  garmentId,
  colorway,
  artId,
  artColor,
  x,
  y,
  scale,
  rotation,
  className = "",
  showZoneOutline = false,
  showCenterGuide = false,
  zoneRef,
  zoneProps,
}: {
  garmentId: string;
  colorway: string;
  artId: string | null;
  artColor: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  className?: string;
  showZoneOutline?: boolean;
  /** faint crosshair at the print-zone center — shown while dragging so snap is visible */
  showCenterGuide?: boolean;
  zoneRef?: Ref<HTMLDivElement>;
  zoneProps?: HTMLAttributes<HTMLDivElement>;
}) {
  const garment = getGarment(garmentId);
  if (!garment) return null;
  const z = garment.printZone;

  return (
    <div className={`relative ${className}`} style={{ aspectRatio: "400 / 480" }}>
      <GarmentSilhouette shape={garment.shape} color={colorway} className="absolute inset-0" />

      <div
        className="absolute"
        style={{
          left: `${z.x * 100}%`,
          top: `${z.y * 100}%`,
          width: `${z.w * 100}%`,
          height: `${z.h * 100}%`,
          border: showZoneOutline ? "1px dashed rgb(var(--accent) / 0.5)" : undefined,
        }}
      >
        {showCenterGuide && (
          <>
            <div
              className="pointer-events-none absolute inset-y-0 left-1/2 w-px"
              style={{ background: "rgb(var(--accent) / 0.55)" }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px"
              style={{ background: "rgb(var(--accent) / 0.55)" }}
            />
          </>
        )}

        {artId && (
          <div
            className="pointer-events-none absolute"
            style={{
              left: `${x * 100}%`,
              top: `${y * 100}%`,
              width: `${scale * 100}%`,
              aspectRatio: "1",
              transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
            }}
          >
            <ArtGraphic artId={artId} color={artColor} />
          </div>
        )}

        {zoneProps && (
          <div
            ref={zoneRef}
            className="absolute inset-0"
            style={{ touchAction: "none", cursor: "grab" }}
            {...zoneProps}
          />
        )}
      </div>
    </div>
  );
}
