import Link from "next/link";

/**
 * The VYNMXVYPR wordmark + sigil. Rendered as inline SVG so it stays crisp,
 * themeable, and needs no image asset. The sigil is an eerie "lost-signal"
 * glyph: an open eye crossed by a broken transmission line.
 */
export function Sigil({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* outer ring */}
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      {/* eye almond */}
      <path
        d="M8 24C8 24 15 15 24 15C33 15 40 24 40 24C40 24 33 33 24 33C15 33 8 24 8 24Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* pupil */}
      <circle cx="24" cy="24" r="4.5" fill="currentColor" />
      <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      {/* broken transmission line through the eye */}
      <path
        d="M2 24H14L18 18L24 30L30 20L34 24H46"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function Wordmark({
  className = "",
  withSigil = true,
}: {
  className?: string;
  withSigil?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label="SIGNAL-LOST — home"
    >
      {withSigil && (
        <Sigil className="h-6 w-6 text-bone transition-colors duration-300 group-hover:text-accent" />
      )}
      <span className="font-mono text-sm font-semibold tracking-brand text-bone transition-all duration-300 group-hover:chroma">
        SIGNAL-LOST
      </span>
    </Link>
  );
}
