// Decorative circles of a stats card (Figma "Circles/Background", 29:3304 desktop / 29:3846 mobile):
// a thin solid ring, a dashed ring inside it, and a small dot in the card's accent colour.
// Drawn in pixels (no viewBox scaling) so the strokes and dashes keep the Figma widths at both sizes.
// Positions use logical insets, so the layout mirrors in RTL.

const layouts: any = {
  // card 365 × 335
  desktop: { start: -93, top: -82.49, outer: 450, inner: 373.88, dot: 17.91, dotEnd: 66.2, dotBottom: 23.46 },
  // card 172 × 172
  mobile: { start: -36, top: -14.81, outer: 197.81, inner: 164.35, dot: 7.873, dotEnd: 26, dotBottom: 30.6 },
};

export default function StatCircles({ variant, className }: any) {
  const l = layouts[variant];
  const c = l.outer / 2;

  return (
    <div className={"pointer-events-none absolute inset-0 " + (className || "")}>
      <svg
        width={l.outer}
        height={l.outer}
        viewBox={"0 0 " + l.outer + " " + l.outer}
        fill="none"
        className="absolute max-w-none"
        style={{ insetInlineStart: l.start, top: l.top }}
      >
        {/* solid ring: white 20%, layer 60% */}
        <circle cx={c} cy={c} r={c - 0.75} stroke="white" strokeOpacity={0.2} strokeWidth={1.5} opacity={0.6} />
        {/* dashed ring: 4 on / 4 off, white 15% */}
        <circle cx={c} cy={c} r={l.inner / 2 - 0.5} stroke="white" strokeOpacity={0.15} strokeDasharray="4 4" />
      </svg>
      <svg
        width={l.dot}
        height={l.dot}
        viewBox={"0 0 " + l.dot + " " + l.dot}
        className="absolute max-w-none text-(--stat-accent)"
        style={{ insetInlineEnd: l.dotEnd, bottom: l.dotBottom }}
      >
        <circle cx={l.dot / 2} cy={l.dot / 2} r={l.dot / 2} fill="currentColor" opacity={0.6} />
      </svg>
    </div>
  );
}
