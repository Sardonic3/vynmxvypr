export function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const row = [...items, ...items];
  return (
    <div
      className={`relative flex overflow-hidden border-y border-smoke/40 bg-pitch py-3 ${className}`}
    >
      <div className="flex animate-marquee whitespace-nowrap will-change-transform">
        {row.map((item, i) => (
          <span
            key={i}
            className="mx-6 font-mono text-[11px] tracking-brand text-fog"
          >
            {item}
            <span className="ml-12 text-accent">✕</span>
          </span>
        ))}
      </div>
    </div>
  );
}
