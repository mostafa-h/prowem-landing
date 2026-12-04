// Decorative circles of a stats card (Figma "Circles/Background", 29:3304 desktop / 29:3846 mobile):
// a thin solid ring, a dashed ring inside it, and a small dot in the card's accent colour that
// sits on the outer ring. The three are one group (the Figma frame), placed in the card as a
// whole at the Figma position and size; inside the group everything keeps its Figma place.
// The group is one square SVG (drawn in a 450 × 450 space, the desktop Figma size; the mobile
// frame has the same proportions), so it only scales; strokes and dashes keep their Figma widths
// at any scale (non-scaling-stroke). Part of the group lies outside the card, as in Figma, and is
// clipped by the card.
// Desktop / tablet (card 365 × 335 in Figma, fixed height): the group in Figma pixels, scaled
// down with the card when the card is narrower than in Figma (4 columns below ~1600px), so the
// dot stays on the card; never scaled up (the height is fixed). Needs @container on the card.
// Phones (card 172 × 172 in Figma, a square that grows with the screen): the group in % of the
// card, so it scales with the card.
// Positions use logical insets and the SVG is mirrored in RTL, so the layout mirrors.

const SIZE = 450;
const C = SIZE / 2;

const layouts: any = {
  // group 450 at (-93, -82.49) of the 365 × 335 card; dot 17.91 at end 66.2 / bottom 23.46
  desktop: {
    // card width = 100cqw (its content box) + 96px (md:p-12 on both sides)
    width: "min(450px, calc((100cqw + 96px) * 450 / 365))",
    start: "max(-93px, calc((100cqw + 96px) * -93 / 365))",
    top: "max(-82.49px, calc((100cqw + 96px) * -82.49 / 365))",
    dotX: 382.85,
    dotY: 385.08,
  },
  // group 197.81 at (-36, -14.81) of the 172 × 172 card; dot 7.87 at end 26 / bottom 30.6
  mobile: { width: "115.006%", start: "-20.93%", top: "-8.61%", dotX: 405.08, dotY: 346.41 },
};

export default function StatCircles({ variant, className }: any) {
  const l = layouts[variant];

  return (
    <div className={"pointer-events-none absolute inset-0 " + (className || "")}>
      <svg
        viewBox={"0 0 " + SIZE + " " + SIZE}
        fill="none"
        className="absolute aspect-square h-auto max-w-none overflow-visible rtl:-scale-x-100"
        style={{ width: l.width, insetInlineStart: l.start, top: l.top }}
      >
        {/* solid ring: white 20%, layer 60% */}
        <circle cx={C} cy={C} r={C - 0.75} stroke="white" strokeOpacity={0.2} strokeWidth={1.5} opacity={0.6} vectorEffect="non-scaling-stroke" />
        {/* dashed ring: 4 on / 4 off, white 15% */}
        <circle cx={C} cy={C} r={(373.88 / 450) * C - 0.5} stroke="white" strokeOpacity={0.15} strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
        {/* dot on the outer ring, accent colour 60% */}
        <circle cx={l.dotX} cy={l.dotY} r={17.91 / 2} fill="var(--stat-accent)" opacity={0.6} />
      </svg>
    </div>
  );
}
