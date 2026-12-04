"use client";

import Image from "next/image";
import { useIsMobile } from "@/lib/useIsMobile";
import { useContent, t } from "@/lib/api";
import { LoadingSection, Skeleton, SkeletonLines } from "./Loading";

// glowing arrow between the two scenes (Figma 29:1977 desktop, 29:3705 mobile).
// Drawn pointing right; the stacked layout turns it to point down.
function Arrow({ length, className }: any) {
  return (
    <svg
      width={length + 4}
      height="32"
      viewBox={"0 0 " + (length + 4) + " 32"}
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={
        "overflow-visible text-ink-muted [filter:drop-shadow(0_0_5px_var(--color-primary))_drop-shadow(0_0_15px_var(--color-primary))] " +
        className
      }
    >
      <path d={"M2 16H" + (length + 2) + "M" + (length - 12) + " 2L" + (length + 2) + " 16L" + (length - 12) + " 30"} />
    </svg>
  );
}

// one scene: photo in a 4px tinted frame, a label in the top corner, and
// light streaks along the frame (Figma lines 115/122/123/126)
function Scene({ image, imageWidth, imageHeight, label, labelClassName, frame, streak, streaks, className }: any) {
  return (
    <figure className={"relative m-0 aspect-[660/445] w-full max-w-[660px] min-w-0 " + className}>
      <div className={"absolute inset-0 box-border overflow-hidden rounded-card border-4 " + frame}>
        <Image
          alt=""
          src={image}
          width={imageWidth}
          height={imageHeight}
          sizes="(min-width: 768px) 660px, 100vw"
          className="block size-full object-cover object-center"
        />
      </div>

      {/* streaks: end, start, top, bottom */}
      <div className={"absolute end-0 h-[66%] w-1 bg-linear-to-b from-transparent opacity-60 " + streak + " " + streaks.end} />
      <div className={"absolute start-0 h-[66%] w-1 bg-linear-to-b from-transparent to-transparent opacity-60 " + streak + " " + streaks.start} />
      <div className={"absolute top-0 h-1 bg-linear-to-r from-transparent to-transparent opacity-60 " + streak + " " + streaks.top} />
      <div className={"absolute bottom-0 h-1 bg-linear-to-r from-transparent to-transparent opacity-60 " + streak + " " + streaks.bottom} />

      <figcaption
        className={
          "type-h5 absolute start-[3.5%] top-[4%] rounded-sm px-4 py-0.5 text-[20px] leading-6 text-white md:start-[3.5%] md:top-[18px] md:rounded-md md:leading-[1.2] " +
          labelClassName
        }
      >
        {label}
      </figcaption>
    </figure>
  );
}

export default function Paperwork({ locale }: any) {
  const isMobile = useIsMobile();
  const content = useContent(locale);

  // while the texts load: title, subtitle and the two scenes as placeholders of the same size
  if (!content) {
    return (
      <LoadingSection locale={locale} className="paperwork section relative isolate" id="lifecycle">
        <div className="container-page">
          <SkeletonLines lines={2} className="type-title items-center" width="w-[min(100%,560px)]" last="w-[min(80%,480px)]" />
          <SkeletonLines lines={2} md={1} className="type-lead mx-auto mt-5 max-w-[360px] items-center md:mt-12 md:max-w-none" last="w-1/2" />
          <div className="mt-8 flex flex-col items-center justify-center gap-6 md:mt-12 md:flex-row">
            <Skeleton className="aspect-[660/445] w-full max-w-[660px] min-w-0 rounded-card md:flex-1" />
            <div className="h-[29px] shrink-0 md:h-auto md:w-11" />
            <Skeleton className="aspect-[660/445] w-full max-w-[660px] min-w-0 rounded-card md:flex-1" />
          </div>
        </div>
      </LoadingSection>
    );
  }

  return (
    <section className="paperwork section relative isolate" id="lifecycle">
      {/* dark room scene behind the section (Figma 29:1955; desktop/tablet only).
          Full screen width at its own proportions, top edge 92px above the title.
          The image fades into the page at its top and bottom (Figma gradient), and the
          section's own bottom fades to the page colour, so nothing ends in a hard edge
          where the section clips the image. */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden md:block">
        <div className="absolute inset-x-0 top-[calc(var(--section-space)-92px)]">
          <Image alt="" src="/images/figma/paperwork-bg.jpg" width={1672} height={941} sizes="100vw" className="block h-auto w-full" />
          <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/20 via-49% to-canvas" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-canvas/0 to-canvas" />
      </div>

      <div className="container-page">
        <h2 className="type-title text-center md:italic" id="paperwork-title">
          {t(content, "paperwork.title1")} <span className="orange block">{t(content, "paperwork.title2")}</span>
        </h2>
        <p className="type-lead mx-auto mt-5 max-w-[360px] text-center md:mt-12 md:max-w-none">
          {t(content, "paperwork.subtitle")}
        </p>

        <div
          className={
            "mt-8 flex items-center justify-center gap-6 md:mt-12 " + (isMobile ? "flex-col" : "flex-row")
          }
        >
          <Scene
            image="/images/figma/without-prowem.png"
            imageWidth={1448}
            imageHeight={1086}
            label={t(content, "paperwork.without")}
            labelClassName="border border-ink bg-surface-overlay backdrop-blur-[5px] md:px-[35px] md:py-2 md:text-[clamp(1.5rem,0.9rem+1.2vw,2.125rem)]"
            className={isMobile ? "" : "flex-1"}
            frame="border-white/20"
            streak="via-white"
            streaks={{
              end: "top-[12.1%] to-white",
              start: "top-[12.1%]",
              top: "start-[12.8%] w-[70%]",
              bottom: "start-[3.6%] w-[88.4%]",
            }}
          />

          <div className={"flex shrink-0 items-center justify-center " + (isMobile ? "h-[29px]" : "w-11")}>
            <Arrow length={isMobile ? 29 : 44} className={isMobile ? "rotate-90" : "rtl-flip"} />
          </div>

          <Scene
            image="/images/figma/with-prowem.jpg"
            imageWidth={1536}
            imageHeight={1024}
            label={t(content, "paperwork.with")}
            labelClassName="bg-primary backdrop-blur-[5px] md:start-[7.3%] md:px-[22px] md:py-1 md:text-[clamp(1.375rem,0.85rem+1vw,1.875rem)]"
            className={isMobile ? "" : "flex-1"}
            frame="border-primary/20"
            streak="via-primary"
            streaks={{
              end: "top-[12.1%] to-transparent",
              start: "top-[17.1%]",
              top: "start-[15.8%] w-[64.4%]",
              bottom: "start-[7.3%] w-[81.3%]",
            }}
          />
        </div>
      </div>
    </section>
  );
}
