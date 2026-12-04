"use client";

import { useContent, t } from "@/lib/api";
import StatCircles from "./StatCircles";
import { LoadingSection, SkeletonLines } from "./Loading";

// per-card id (matches the stats.<id>.* keys), accent (Figma 29:3294, 29:3315, 29:3337, 29:3359) and the mobile label setup
// (card 2's longer label is 20 px and full width in the mobile frame)
const cards = [
  { id: 1, accent: "[--stat-accent:var(--color-primary)]", label: "max-md:max-w-[120px]" },
  { id: 2, accent: "[--stat-accent:var(--color-accent-green)]", label: "max-md:text-[20px]" },
  { id: 3, accent: "[--stat-accent:var(--color-accent-purple)]", label: "max-md:max-w-[120px]" },
  { id: 4, accent: "[--stat-accent:var(--color-accent-blue)]", label: "max-md:max-w-[120px]" },
];

export default function Stats({ locale }: any) {
  const content = useContent(locale);

  // while the texts load: the four cards (same grid and size) with placeholders for value and label
  if (!content) {
    return (
      <LoadingSection locale={locale} className="stats section">
        <div className="container-page grid grid-cols-2 gap-x-[15px] gap-y-3 md:gap-5 xl:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.id}
              className="relative box-border flex aspect-square flex-col justify-center overflow-hidden rounded-card-lg border border-line bg-surface p-4 md:aspect-auto md:min-h-[335px] md:justify-start md:p-12"
            >
              <div className="flex flex-col pb-4">
                <SkeletonLines className="type-stat leading-[1.065] md:leading-[0.908]" width="w-1/2" />
                <SkeletonLines lines={2} className={"type-heading max-md:leading-[27px] md:mt-5 " + card.label} />
              </div>
            </div>
          ))}
        </div>
      </LoadingSection>
    );
  }

  return (
    <section className="stats section" aria-labelledby="stats-title">
      {/* section name for screen readers only (not in Figma). Hidden without sr-only's -1px margin,
          which pushes it 1px past the page edge in RTL and adds a sideways scroll */}
      <h2 className="absolute m-0 size-px overflow-hidden p-0 whitespace-nowrap [clip-path:inset(50%)]" id="stats-title">
        {t(content, "stats.title")}
      </h2>
      {/* Figma 29:3293 (desktop, 4 × 365×335, gap 20) / 29:3836 (mobile, 2 × 2 of 172, gaps 15 / 12) */}
      <ul className="container-page my-0 grid list-none grid-cols-2 gap-x-[15px] gap-y-3 md:gap-5 xl:grid-cols-4">
        {cards.map((card) => {
          const n = card.id;
          return (
            <li
              key={card.id}
              className={
                "@container relative box-border flex aspect-square flex-col justify-center overflow-hidden rounded-card-lg p-4 md:aspect-auto md:min-h-[335px] md:justify-start md:p-12 " +
                card.accent
              }
            >
              {/* coloured light: blurred by the glass layer above them */}
              <div className="absolute start-[-12px] top-[4px] h-[82px] w-[165px] rounded-full bg-(--stat-accent) opacity-60 md:start-[37px] md:top-[43.2px] md:h-[100px] md:w-[192px]" />
              <div className="absolute start-[5px] bottom-[-4px] h-[38px] w-[100px] rounded-full bg-[#ddd] opacity-60 md:start-[47px] md:bottom-[-28px] md:h-[77px] md:w-[192px]" />
              <div className="absolute end-[-21px] top-[86px] h-[44px] w-[57px] rounded-full bg-(--stat-accent) opacity-56 md:end-[40px] md:top-auto md:bottom-[-6.2px] md:h-[54px] md:w-[70px]" />

              {/* glass */}
              <div className="absolute inset-0 rounded-[inherit] border border-line bg-surface backdrop-blur-card" />

              {/* rings + dot: one group at the Figma place and size (phones: scales with the card) */}
              <StatCircles variant="mobile" className="md:hidden" />
              <StatCircles variant="desktop" className="max-md:hidden" />

              {/* edge highlights */}
              <div className="absolute top-0 start-[25px] end-[31px] h-px bg-linear-to-r from-transparent via-(--stat-accent) to-transparent opacity-36 md:top-[1.5px] md:start-[34.5px] md:end-[66.5px]" />
              <div className="absolute start-0 top-[32px] h-[75px] w-0.5 bg-linear-to-b from-transparent via-(--stat-accent) to-transparent opacity-60 md:start-px md:h-[140px]" />
              <div className="absolute bottom-0 start-[31px] h-px w-[100px] bg-linear-to-r from-transparent via-white to-transparent opacity-30 md:start-[7px] md:w-[289px]" />
              <div className="absolute end-px top-[81px] hidden h-[151px] w-px bg-linear-to-b from-transparent via-white to-transparent opacity-36 md:block" />

              <div className="relative flex flex-col pb-4">
                <span className="type-stat leading-[1.065] whitespace-nowrap text-(--stat-accent) md:leading-[0.908]">
                  {t(content, "stats." + n + ".value")}
                </span>
                <span className={"type-heading max-md:leading-[27px] md:mt-5 " + card.label}>{t(content, "stats." + n + ".label")}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
