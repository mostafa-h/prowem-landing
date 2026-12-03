"use client";

import { useContent, t } from "@/lib/api";
import { useIsMobile } from "@/lib/useIsMobile";
import { renderHeadline } from "@/lib/headline";

const features = [
  { icon: "/images/figma/icon-cup.svg", key: "hero.feature.1" },
  { icon: "/images/figma/icon-video.svg", key: "hero.feature.2" },
  { icon: "/images/figma/icon-mobile.svg", key: "hero.feature.3" },
  { icon: "/images/figma/icon-club.svg", key: "hero.feature.4" },
];

export default function Hero({ locale }: any) {
  const content = useContent(locale);
  const isMobile = useIsMobile();

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="relative isolate min-h-[calc(102px+min(167vw,56rem))] overflow-hidden md:aspect-[1916/1001] md:min-h-[44rem]">
      {/* background: mobile portrait scene (Figma 29:3525) */}
      <div className="bg-fade-both absolute inset-x-0 top-[102px] -z-10 h-[min(167vw,56rem)] md:hidden">
        <img src="/images/figma/hero-mobile.png" className="block size-full object-cover object-top" />
      </div>

      {/* background: desktop scene with the service cards (Figma 29:380) */}
      <div className="absolute inset-0 -z-10 hidden md:block">
        <img src="/images/figma/hero-desktop.png" className="block size-full object-cover object-[70%_0%] xl:object-top" />
        {/* bottom fade (Figma 29:410): transparent -> page colour at 77%, solid to the edge */}
        <div className="absolute inset-x-0 -bottom-px h-[max(6rem,10.1vw)] bg-linear-to-b from-canvas/0 to-canvas to-77%" />
      </div>

      <div className="container-page relative pt-[calc(var(--header-height)+clamp(2rem,1.3421rem+2.6316vw,4.5rem))]">
        <div className="flex flex-col items-center gap-8 text-center md:w-[min(543px,46%)] md:items-start md:gap-[clamp(3rem,0.5rem+5vw,6.25rem)] md:text-start rtl:md:ms-auto">
          <div className="flex flex-col items-center gap-8 md:items-start md:gap-[clamp(2.5rem,1.5rem+2vw,4.25rem)]">
            <div className="relative flex flex-col items-center gap-8 md:items-start">
              {/* dark glow behind the text (Figma 29:414) */}
              <img
                src="/images/figma/hero-glow.svg"
                width={777.6}
                height={752.6}
                className="pointer-events-none absolute start-[calc(50%-338.8px)] top-[calc(50%-212.8px)] -z-10 hidden max-w-none md:block"
              />
              <div className="type-display" id="title">
                {renderHeadline(t(content, "hero.title"))}
              </div>
              <p className="type-lead max-w-[360px] md:max-w-none">
                {isMobile ? t(content, "hero.tagline") : t(content, "hero.subtitle")}
              </p>
            </div>

            <div className="hidden flex-wrap items-center gap-x-2 gap-y-4 md:flex xl:flex-nowrap">
              {features.map((feature, i) => (
                <div className="contents" key={feature.key}>
                  {i > 0 && (
                    <div className="flex h-[51px] w-0 items-center justify-center">
                      <img src="/images/figma/divider-line.svg" width={51} height={1} className="max-w-none rotate-90" />
                    </div>
                  )}
                  <div className="type-meta">
                    <img src={feature.icon} width={44} height={44} className="shrink-0" />
                    <span className="w-min">{t(content, feature.key)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="btn btn-primary w-full md:w-auto"
            role="btn"
            onClick={() => {
              window.location.href = "#events";
            }}
          >
            {t(content, "hero.cta_primary")}
            <img src="/images/figma/icon-arrow-right.svg" width={24} height={24} className="rtl-flip" />
          </div>
        </div>
      </div>
    </div>
  );
}
