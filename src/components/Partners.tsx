"use client";

import { useEffect, useRef, useState } from "react";
import { useContent, t } from "@/lib/api";
import { WinterCupLogo, SoccaAustriaLogo, FootbaoLogo, SummerCupLogo } from "./PartnerLogos";
import { LoadingSection, SkeletonLines } from "./Loading";

// partner logos from Figma (29:443); sizes are the desktop sizes, mobile uses ~58%
const partners = [
  { name: "WINTER CUP", Logo: WinterCupLogo, mobile: "h-[49px]" },
  { name: "SOCCA AUSTRIA", Logo: SoccaAustriaLogo, mobile: "h-[60px]" },
  { name: "FOOTBAO", Logo: FootbaoLogo, mobile: "h-[32px]" },
  { name: "SUMMER CUP", Logo: SummerCupLogo, mobile: "h-[49px]" },
];

export default function Partners({ locale }: any) {
  const content = useContent(locale);
  const rowRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, x: 0, scroll: 0 });
  const [overflowing, setOverflowing] = useState(false);

  // only offer the grab cursor when the logos are wider than the screen
  useEffect(() => {
    const check = () => {
      const row = rowRef.current;
      if (row) setOverflowing(row.scrollWidth > row.clientWidth + 1);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [content]);

  // while the title loads: a placeholder for it; the logos don't depend on the texts
  if (!content) {
    return (
      <LoadingSection locale={locale} className="relative pt-2 md:pt-0">
        <div className="container-page">
          <SkeletonLines className="type-eyebrow w-[min(100%,420px)] tracking-[-0.01em] md:leading-[46px]" />
        </div>
        <div className="mt-4 overflow-x-auto px-(--gutter) [scrollbar-width:none] md:mt-5 [&::-webkit-scrollbar]:hidden">
          <ul className="m-0 mx-auto flex w-max min-w-[min(100%,var(--container-page))] list-none items-end justify-between gap-5 p-0 opacity-70 md:gap-16">
            {partners.map((p) => (
              <li key={p.name} className="flex shrink-0">
                <p.Logo label={p.name} className={"block w-auto max-w-none shrink-0 text-white md:h-auto " + p.mobile} />
              </li>
            ))}
          </ul>
        </div>
      </LoadingSection>
    );
  }

  // mouse drag-to-scroll (touch and trackpads scroll natively)
  const onPointerDown = (e: any) => {
    const row = rowRef.current;
    if (!row || e.pointerType !== "mouse" || !overflowing) return;
    drag.current = { active: true, x: e.clientX, scroll: row.scrollLeft };
    row.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: any) => {
    const row = rowRef.current;
    if (!row || !drag.current.active) return;
    row.scrollLeft = drag.current.scroll - (e.clientX - drag.current.x);
  };

  const onPointerUp = () => {
    drag.current.active = false;
  };

  return (
    <section className="relative pt-2 md:pt-0">
      <div className="container-page">
        <h2 className="type-eyebrow tracking-[-0.01em] md:leading-[46px]">{t(content, "partners.title")}</h2>
      </div>

      <div
        ref={rowRef}
        className={
          "mt-4 overflow-x-auto overscroll-x-contain px-(--gutter) select-none [scrollbar-width:none] md:mt-5 [&::-webkit-scrollbar]:hidden " +
          (overflowing ? "cursor-grab active:cursor-grabbing" : "")
        }
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <ul className="m-0 mx-auto flex w-max min-w-[min(100%,var(--container-page))] list-none items-end justify-between gap-5 p-0 opacity-70 md:gap-16">
          {partners.map((p) => (
            <li key={Math.random()} className="flex shrink-0">
              <p.Logo label={p.name} className={"block w-auto max-w-none shrink-0 text-white md:h-auto " + p.mobile} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
