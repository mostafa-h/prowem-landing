"use client";

import { useContent, t } from "@/lib/api";
import { useIsMobile } from "@/lib/useIsMobile";
import { renderHeadline } from "@/lib/headline";
import { preload } from "react-dom";
import { getImageProps } from "next/image";
import { LoadingStatus, Skeleton, SkeletonLines } from "./Loading";

const features = [
  { icon: "/images/figma/icon-cup.svg", key: "hero.feature.1" },
  { icon: "/images/figma/icon-video.svg", key: "hero.feature.2" },
  { icon: "/images/figma/icon-mobile.svg", key: "hero.feature.3" },
  { icon: "/images/figma/icon-club.svg", key: "hero.feature.4" },
];

const SECTION = "relative isolate min-h-[calc(102px+min(167vw,56rem))] overflow-hidden md:aspect-[1916/1001] md:min-h-[44rem]";

// the hero photo: the largest picture above the fold, also shown while the texts load.
// Both are served by the next/image optimizer (resized for the screen width, modern format).
// Only the photo for the screen size is downloaded: it is preloaded from the <head> of the
// server HTML with high priority (media query = the md breakpoint), and both <img alt="">s are lazy,
// so the one hidden with display: none is never fetched.
function HeroBackground() {
  const mobile = getImageProps({ alt: "", src: "/images/figma/hero-mobile.jpg", width: 941, height: 1671, sizes: "100vw" }).props;
  const desktop = getImageProps({ alt: "", src: "/images/figma/hero-desktop.jpg", width: 1672, height: 941, sizes: "100vw" }).props;
  preload(mobile.src, { as: "image", imageSrcSet: mobile.srcSet, imageSizes: mobile.sizes, media: "(max-width: 47.99rem)", fetchPriority: "high" });
  preload(desktop.src, { as: "image", imageSrcSet: desktop.srcSet, imageSizes: desktop.sizes, media: "(min-width: 48rem)", fetchPriority: "high" });

  return (
    <>
      {/* background: mobile portrait scene (Figma 29:3525) */}
      <div className="bg-fade-both absolute inset-x-0 top-[102px] -z-10 h-[min(167vw,56rem)] md:hidden">
        <img {...mobile} alt="" loading="lazy" className="block size-full object-cover object-top" />
      </div>

      {/* background: desktop scene with the service cards (Figma 29:380) */}
      <div className="absolute inset-0 -z-10 hidden md:block">
        <img {...desktop} alt="" loading="lazy" className="block size-full object-cover object-[70%_0%] xl:object-top" />
        {/* bottom fade (Figma 29:410): transparent -> page colour at 77%, solid to the edge */}
        <div className="absolute inset-x-0 -bottom-px h-[max(6rem,10.1vw)] bg-linear-to-b from-canvas/0 to-canvas to-77%" />
      </div>
    </>
  );
}

export default function Hero({ locale }: any) {
  const content = useContent(locale);
  const isMobile = useIsMobile();

  // while the texts load: the same section with its photo, and placeholders for the texts.
  // The section and the photo come first in both states, so React keeps the same <img alt="">s
  // when the texts arrive (no second load or flash of the photo).
  if (!content) {
    return (
      <section className={SECTION} aria-busy="true">
        <HeroBackground />
        <LoadingStatus locale={locale} />
        <div className="container-page relative pt-[calc(var(--header-height)+clamp(2rem,1.3421rem+2.6316vw,4.5rem))]">
          <div className="flex flex-col items-center gap-8 md:w-[min(543px,46%)] md:items-start md:gap-[clamp(3rem,0.5rem+5vw,6.25rem)] rtl:md:ms-auto">
            <div className="flex w-full flex-col items-center gap-8 md:items-start md:gap-[clamp(2.5rem,1.5rem+2vw,4.25rem)]">
              <div className="flex w-full flex-col items-center gap-8 md:items-start">
                <SkeletonLines lines={3} className="type-display w-full items-center md:items-start" width="w-[90%]" last="w-1/2" />
                <SkeletonLines lines={2} className="type-lead w-full max-w-[360px] items-center md:max-w-none md:items-start" />
              </div>
              <Skeleton className="hidden h-[51px] w-full md:block" />
            </div>
            <Skeleton className="h-12 w-full rounded-pill md:w-[220px]" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={SECTION}>
      <HeroBackground />

      <div className="container-page relative pt-[calc(var(--header-height)+clamp(2rem,1.3421rem+2.6316vw,4.5rem))]">
        <div className="flex flex-col items-center gap-8 text-center md:w-[min(543px,46%)] md:items-start md:gap-[clamp(3rem,0.5rem+5vw,6.25rem)] md:text-start rtl:md:ms-auto">
          <div className="flex flex-col items-center gap-8 md:items-start md:gap-[clamp(2.5rem,1.5rem+2vw,4.25rem)]">
            <div className="relative flex flex-col items-center gap-8 md:items-start">
              {/* dark glow behind the text (Figma 29:414) */}
              <img alt=""
                src="/images/figma/hero-glow.svg"
                width={777.6}
                height={752.6}
                className="pointer-events-none absolute start-[calc(50%-338.8px)] top-[calc(50%-212.8px)] -z-10 hidden max-w-none md:block"
              />
              <h1 className="type-display" id="hero-title">
                {renderHeadline(t(content, "hero.title"))}
              </h1>
              <p className="type-lead max-w-[360px] md:max-w-none">
                {isMobile ? t(content, "hero.tagline") : t(content, "hero.subtitle")}
              </p>
            </div>

            <div className="hidden flex-wrap items-center gap-x-2 gap-y-4 md:flex xl:flex-nowrap">
              {features.map((feature, i) => (
                <div className="contents" key={feature.key}>
                  {i > 0 && (
                    <div className="flex h-[51px] w-0 items-center justify-center">
                      <img alt="" src="/images/figma/divider-line.svg" width={51} height={1} className="max-w-none rotate-90" />
                    </div>
                  )}
                  <div className="type-meta">
                    <img alt="" src={feature.icon} width={44} height={44} className="shrink-0" />
                    <span className="w-min">{t(content, feature.key)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <a href="#events" className="btn btn-primary w-full md:w-auto">
            {t(content, "hero.cta_primary")}
            <img src="/images/figma/icon-arrow-right.svg" width={24} height={24} alt="" className="rtl-flip" />
          </a>
        </div>
      </div>
    </section>
  );
}
