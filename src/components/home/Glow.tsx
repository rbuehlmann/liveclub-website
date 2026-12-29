// Soft colour glow behind the hero, drawn as a gradient. A blur filter on an
// area this large showed hard seams in Safari.
export function Glow({ color, className }: { color: "red" | "emerald"; className: string }) {
  const tone = (percent: number) => `color-mix(in srgb, var(--brand-${color}) ${percent}%, transparent)`;

  return (
    <div
      className={`absolute ${className}`}
      style={{
        background: `radial-gradient(closest-side, ${tone(10)} 20%, ${tone(8)} 40%, ${tone(5)} 60%, ${tone(1.5)} 80%, transparent)`,
      }}
    />
  );
}
