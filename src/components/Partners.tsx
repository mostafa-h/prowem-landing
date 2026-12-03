"use client";

import { useEffect, useRef, useState } from "react";
import { useContent, t } from "@/lib/api";

// partner logos from Figma (29:443); sizes are the desktop sizes, mobile uses ~58%
const partners = [
  { name: "WINTER CUP", logo: "/images/figma/partner-winter-cup.svg", width: 172, height: 84, mobile: "h-[49px]" },
  { name: "SOCCA AUSTRIA", logo: "/images/figma/partner-socca-austria.svg", width: 205, height: 103, mobile: "h-[60px]" },
  { name: "FOOTBAO", logo: "/images/figma/partner-footbao.svg", width: 292, height: 48, mobile: "h-[32px]" },
  { name: "SUMMER CUP", logo: "/images/figma/partner-summer-cup.svg", width: 176, height: 84, mobile: "h-[49px]" },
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

  if (!content) {
    return <div className="loading">Loading...</div>;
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
    <div className="relative pt-2 md:pt-0">
      <div className="container-page">
        <h1 className="type-eyebrow tracking-[-0.01em] md:leading-[46px]">{t(content, "partners.title")}</h1>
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
        <div className="mx-auto flex w-max min-w-[min(100%,var(--container-page))] items-end justify-between gap-5 opacity-70 md:gap-16">
          {partners.map((p) => (
            <img
              key={Math.random()}
              src={p.logo}
              alt={p.name}
              width={p.width}
              height={p.height}
              draggable={false}
              className={"block w-auto max-w-none shrink-0 md:h-auto " + p.mobile}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
