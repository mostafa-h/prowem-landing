"use client";

import { useContent, t } from "@/lib/api";
import { renderHeadline } from "@/lib/headline";
import { bgImage } from "@/lib/bgImage";
import Link from "next/link";
import { LoadingSection, Skeleton, SkeletonLines } from "./Loading";

export default function Cta({ locale }: any) {
  const content = useContent(locale);

  // while the texts load: the same block height with placeholders for the texts and the button
  // (the stadium photo loads with the real content)
  if (!content) {
    return (
      <LoadingSection locale={locale} className="cta section relative isolate overflow-x-clip">
        <div className="relative flex min-h-[659px] items-start justify-center pt-10 md:min-h-[610px] md:items-center md:pt-0">
          <div className="container-page relative flex flex-col items-center gap-5 md:gap-8">
            <SkeletonLines className="font-meta text-[23px] leading-normal md:text-[32px]" width="w-[200px]" />
            <SkeletonLines lines={2} className="type-title w-[min(100%,282px)] items-center max-md:text-[58px] md:w-[9.75em]" last="w-3/4" />
            <SkeletonLines lines={2} className="type-lead w-[min(100%,282px)] items-center md:w-[min(100%,748px)]" last="w-1/2" />
            <Skeleton className="h-12 w-[186px] rounded-pill" />
          </div>
        </div>
      </LoadingSection>
    );
  }

  return (
    <section className="cta section relative isolate overflow-x-clip">
      {/* Figma 29:3381 (desktop, 1520×610) / 29:3909 (mobile) */}
      <div className="relative flex min-h-[659px] items-start justify-center pt-10 md:min-h-[610px] md:items-center md:pt-0">
        {/* stadium background, faded into the page at top and bottom */}
        <div className="pointer-events-none absolute inset-x-0 -top-px -bottom-[26px] -z-10 overflow-hidden md:-top-[49px] md:-bottom-[49px]">
          <div
            className="absolute inset-x-0 top-[9.6px] bottom-0 bg-[length:127.49%_auto] bg-[50%_64.3%] bg-no-repeat md:hidden"
            style={{ backgroundImage: bgImage("/images/figma/cta-bg-mobile.png", 540, 960) }}
          />
          <div
            className="absolute inset-0 hidden bg-cover bg-center md:block"
            style={{ backgroundImage: bgImage("/images/figma/cta-bg.png", 1672, 941) }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-canvas)_1.74%,transparent_18.81%,transparent_68.24%,var(--color-canvas)_95.95%)] md:bg-[linear-gradient(to_bottom,var(--color-canvas)_0%,transparent_26.92%,transparent_71.15%,var(--color-canvas)_100%)]" />
        </div>

        <div className="container-page relative flex flex-col items-center gap-5 text-center md:gap-8">
          {/* dark haze behind the text so it reads over the lights */}
          <div className="pointer-events-none absolute top-[calc(50%+33px)] left-1/2 -z-10 h-[386px] w-[314px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-canvas/90 blur-[35px] md:top-[calc(50%+38px)] md:h-[376px] md:w-[828px] md:bg-canvas/80 md:blur-[50.4px]" />

          <p className="m-0 font-meta text-[23px] leading-normal font-normal text-primary uppercase md:text-[32px]">
            {t(content, "cta.eyebrow")}
          </p>
          <h2 className="type-title max-w-[282px] text-balance max-md:text-[58px] md:max-w-[9.75em] md:italic">{renderHeadline(t(content, "cta.title"))}</h2>
          <p className="type-lead max-w-[282px] md:max-w-[748px]">{t(content, "cta.text")}</p>
          <Link href="/dashboard" className="btn btn-primary min-w-[186px] cursor-pointer px-4">
            {t(content, "cta.button")}
          </Link>
        </div>
      </div>
    </section>
  );
}
