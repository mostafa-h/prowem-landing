// Shared loading UI: skeleton placeholders for sections whose content is still loading, and a
// small spinner for whole-page waits. No JavaScript of its own (usable from server and client
// components); the animation is Tailwind's animate-pulse / animate-spin, switched off for
// visitors who ask for reduced motion.

// what screen readers hear while something loads (the texts themselves come from the api, so
// they are not available yet)
const LABELS: any = {
  en: "Loading…",
  de: "Wird geladen…",
  ar: "جارٍ التحميل…",
};

export function loadingLabel(locale: string) {
  return LABELS[locale] || LABELS.en;
}

// hidden from the screen but read by screen readers (without sr-only's -1px margin, which
// pushes it past the page edge in RTL and adds a sideways scroll)
const HIDDEN = "absolute m-0 size-px overflow-hidden p-0 whitespace-nowrap [clip-path:inset(50%)]";

// faint pulsing block in the colour of the glass cards; size and shape it with className
// (small rounded corners unless className gives its own rounded-*)
export function Skeleton({ className }: any) {
  const cls = className || "";
  const corners = cls.indexOf("rounded") == -1 ? "rounded-sm " : "";
  return <span aria-hidden="true" className={"block animate-pulse bg-white/7 motion-reduce:animate-none " + corners + cls} />;
}

// placeholder for lines of text. Each line is one line box of the type style passed in
// className (e.g. "type-title"), so the placeholder is as tall as the text it stands for;
// the bar inside is about as tall as the letters. The last of several lines is shorter
// (last: its width and any other classes). Text that wraps to fewer lines on wider screens:
// md / xl are the line counts from those breakpoints (lines is the count on phones).
export function SkeletonLines({ lines = 1, md, xl, className, width, last }: any) {
  const rows = [];
  for (let i = 0; i < lines; i++) {
    let w = i == lines - 1 && lines > 1 ? last || "w-2/3" : width || "w-full";
    if (md != null && i >= md) w += " md:hidden";
    if (xl != null && i >= xl) w += " xl:hidden";
    rows.push(
      <span key={i} className={"flex h-[1lh] items-center " + w}>
        <span className="block h-[0.6em] w-full animate-pulse rounded-sm bg-white/7 motion-reduce:animate-none" />
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={"flex flex-col " + (className || "")}>
      {rows}
    </span>
  );
}

// tells screen readers that something is loading (not visible)
export function LoadingStatus({ locale }: any) {
  return (
    <span role="status" className={HIDDEN}>
      {loadingLabel(locale)}
    </span>
  );
}

// wraps a section's skeleton: keeps the section's own element and classes (so it takes the
// section's place and size), marks it busy and tells screen readers it is loading
export function LoadingSection({ as, locale, className, children, ...rest }: any) {
  const Tag = as || "section";
  return (
    <Tag className={className} aria-busy="true" {...rest}>
      <LoadingStatus locale={locale} />
      {children}
    </Tag>
  );
}

// small spinner (brand-coloured arc on a faint ring in the text colour, so it works on the dark
// site and the white dashboard) for a page-level wait; label is what screen readers hear and,
// with showLabel, what is shown under the spinner
export function Loader({ locale, label, showLabel, className }: any) {
  const text = label || loadingLabel(locale);
  return (
    <div role="status" className={"flex flex-col items-center justify-center gap-3 " + (className || "")}>
      <span
        aria-hidden="true"
        className="block size-8 animate-spin rounded-full border-3 border-current/15 border-t-primary motion-reduce:animate-none"
      />
      <span className={showLabel ? "text-sm" : HIDDEN}>{text}</span>
    </div>
  );
}
