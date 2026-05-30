import { useMemo } from "react";

type Particle = {
  left: number;
  top: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  blur: number;
};

const COLORS = [
  "rgba(120,152,208,0.85)", // blue
  "rgba(168,136,200,0.85)", // purple
  "rgba(176,152,192,0.8)",  // mauve
  "rgba(125,211,252,0.8)",  // sky
  "rgba(244,182,182,0.7)",  // soft coral
  "rgba(192,200,216,0.75)", // pale steel
];

// deterministic pseudo-random so SSR & client match
function seeded(i: number, salt = 1) {
  const x = Math.sin(i * 9301.13 + salt * 49297.7) * 233280.0;
  return x - Math.floor(x);
}

export function FloatingBackdrop({
  count = 28,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: count }, (_, i) => {
      const r = seeded(i + 1, 1);
      const r2 = seeded(i + 1, 2);
      const r3 = seeded(i + 1, 3);
      const r4 = seeded(i + 1, 4);

      // bias toward edges: pick an edge band
      const edge = Math.floor(r * 4);
      let left = r2 * 100;
      let top = r3 * 100;
      const band = 14 + r4 * 12; // 14-26% from edge
      if (edge === 0) left = r2 * band;                 // left edge
      else if (edge === 1) left = 100 - r2 * band;      // right edge
      else if (edge === 2) top = r3 * band;             // top edge
      else top = 100 - r3 * band;                       // bottom edge

      return {
        left,
        top,
        size: 3 + seeded(i + 1, 5) * 7, // 3-10px
        color: COLORS[i % COLORS.length],
        delay: seeded(i + 1, 6) * 8,
        duration: 9 + seeded(i + 1, 7) * 10,
        blur: seeded(i + 1, 8) > 0.6 ? 1.2 : 0,
      };
    });
  }, [count]);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Floating blobs */}
      <div className="absolute -top-24 -left-24 size-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(120,152,208,0.35),transparent_70%)] blur-3xl animate-blob" />
      <div
        className="absolute top-1/3 -right-32 size-[480px] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,136,200,0.32),transparent_70%)] blur-3xl animate-blob"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-0 left-1/4 size-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(125,211,252,0.25),transparent_70%)] blur-3xl animate-blob"
        style={{ animationDelay: "-12s" }}
      />
      <div
        className="absolute top-2/3 right-1/3 size-[300px] rounded-full bg-[radial-gradient(circle_at_center,rgba(244,182,182,0.22),transparent_70%)] blur-3xl animate-blob"
        style={{ animationDelay: "-3s" }}
      />

      {/* Particles (edge-biased) */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-float-slow"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 2.5}px ${p.size * 0.4}px ${p.color}`,
            filter: p.blur ? `blur(${p.blur}px)` : undefined,
            animationDelay: `-${p.delay}s`,
            animationDuration: `${p.duration}s`,
            opacity: 0.85,
          }}
        />
      ))}
    </div>
  );
}
