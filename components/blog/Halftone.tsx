/** Ilustración de semitono monocroma (puntos), estilo periódico. Determinista por semilla. */
export function Halftone({ seed = 1, size = 220, shape = "circle", label, alt }: { seed?: number; size?: number; shape?: "circle" | "square"; label?: string; alt?: string }) {
  const n = 22, cell = size / n, dots: React.ReactElement[] = [];
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = (x + .5) / n - .5, dy = (y + .5) / n - .5, d = Math.hypot(dx, dy);
    if (shape === "circle" && d > .5) continue;
    const light = shape === "circle" ? Math.max(0, .5 - Math.hypot(dx + .18, dy + .18)) * 1.6 : rnd() * .5;
    const r = cell * .48 * (1 - light) * (.55 + rnd() * .45);
    dots.push(<circle key={x + "-" + y} cx={(x + .5) * cell} cy={(y + .5) * cell} r={Math.max(.4, r)} />);
  }
  return (
    <figure className="np-fig" style={{ width: size, shapeOutside: shape === "circle" && !label ? "circle(50%)" : undefined }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} fill="var(--np-accent)" role={alt ? "img" : undefined} aria-label={alt} aria-hidden={alt ? undefined : true}>{dots}</svg>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}
