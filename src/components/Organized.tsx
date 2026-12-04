"use client";

import { useContent, t } from "@/lib/api";
import { ArrowIcon } from "./EventIcons";
import { bgImage } from "@/lib/bgImage";
import { LoadingSection, Skeleton, SkeletonLines } from "./Loading";

// the two service cards (Figma 29:3272 / 29:3280 desktop, 29:3815 / 29:3823 mobile)
const cards = [
  {
    title: "organized.ops.title",
    text: "organized.ops.text",
    icon: "/images/figma/icon-users.svg",
    iconSize: "w-[53.0418px] h-[37.1892px]",
    iconMobile: "/images/figma/icon-users-mobile.svg",
    iconMobileSize: "w-[41.5167px] h-[29.2432px]",
    glow: "start-[24px]",
    shade: "bg-black/50",
    blur: "max-md:backdrop-blur-[700px]",
  },
  {
    title: "organized.tech.title",
    text: "organized.tech.text",
    icon: "/images/figma/icon-cpu.svg",
    iconSize: "size-[52px]",
    iconMobile: "/images/figma/icon-cpu-mobile.svg",
    iconMobileSize: "size-[40px]",
    glow: "start-[18px]",
    shade: "bg-black/70",
    blur: "max-md:backdrop-blur-[20px]",
  },
];

export default function Organized({ locale }: any) {
  const content = useContent(locale);

  // while the texts load: the same block height, with placeholders for the title, subtitle,
  // cards and button (the background photo loads with the real content)
  if (!content) {
    return (
      <LoadingSection locale={locale} className="organized section relative isolate">
        <div className="relative flex min-h-[calc(177.68vw+6px)] flex-col md:min-h-[calc(47.97vw+37px)]">
          <div className="container-page flex flex-1 flex-col justify-between gap-12">
            <div className="flex flex-col gap-5 md:items-center md:gap-0">
              <div className="flex flex-col items-center gap-5 md:gap-12">
                <SkeletonLines lines={2} className="type-title w-[min(100%,640px)] items-center" last="w-3/4 md:text-[1.25em]" />
                <SkeletonLines lines={3} md={2} className="type-lead w-full max-w-[640px] items-center max-md:text-[14px] max-md:leading-6" last="w-1/2" />
              </div>
              <CardsLoading className="md:hidden" />
            </div>
            <div className="flex flex-col items-center gap-6">
              <CardsLoading className="max-md:hidden" />
              <Skeleton className="h-12 w-full rounded-pill md:w-[220px]" />
            </div>
          </div>
        </div>
      </LoadingSection>
    );
  }

  return (
    <section className="organized section relative isolate">
      {/* Figma 29:3241 (desktop) / 29:3806 (mobile) */}
      <div className="relative flex min-h-[calc(177.68vw+6px)] flex-col md:min-h-[calc(47.97vw+37px)]">
        {/* background photo, faded into the page at top and bottom */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-x-0 top-[25px] bottom-[12px] hidden opacity-90 md:block">
            <div
              className="absolute inset-0 bg-cover bg-[50%_34%] opacity-90"
              style={{ backgroundImage: bgImage("/images/figma/organized-bg.png", 1670, 941) }}
            />
            <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/0 to-canvas" />
          </div>
          <div className="absolute inset-x-0 top-[2.5px] bottom-0 md:hidden">
            <div
              className="absolute inset-x-0 top-[9.4vw] aspect-[941/1672] bg-cover bg-center"
              style={{ backgroundImage: bgImage("/images/figma/organized-bg-mobile.png", 471, 836) }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-canvas)_1.74%,transparent_18.81%,transparent_68.24%,var(--color-canvas)_95.95%)]" />
          </div>
        </div>

        <div className="container-page flex flex-1 flex-col justify-between gap-12">
          <div className="flex flex-col gap-5 md:items-center md:gap-0">
            <div className="flex flex-col items-center gap-5 md:gap-12">
              <h2 className="type-title text-center md:italic" id="organized-title">
                {t(content, "organized.title1")}{" "}
                <span className="orange md:block md:text-[1.25em]">{t(content, "organized.title2")}</span>
              </h2>
              <p className="type-lead max-w-[640px] text-center max-md:text-[14px] max-md:leading-6">
                {t(content, "organized.subtitle")}
              </p>
            </div>

            {/* mobile: cards sit under the text */}
            <Cards content={content} className="md:hidden" />
          </div>

          <div className="flex flex-col items-center gap-6">
            <Cards content={content} className="max-md:hidden" />
            <button
              type="button"
              className="btn btn-primary w-full cursor-pointer md:w-auto"
              onClick={() => alert("Thank you! We will contact you.")}
            >
              {t(content, "organized.cta")}
              <ArrowIcon className="rtl-flip" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Cards({ content, className }: any) {
  return (
    <ul className={"m-0 flex w-full max-w-[1162px] list-none flex-col gap-3 p-0 md:gap-[30px] lg:flex-row " + className}>
      {cards.map((card) => (
        <li key={card.title} className="relative flex-1">
          {/* orange glow behind the card (side by side, lg+) / dark band behind the glass (mobile) */}
          <img alt="" src="/images/figma/organized-glow.svg" width={120} height={120} className={"absolute top-[-86.82px] hidden max-w-none lg:block " + card.glow} />
          <div className={"absolute start-5 top-[34.5px] h-[41px] w-[calc(100%-44px)] md:hidden " + card.shade} />

          <div
            className={
              "relative box-border flex h-full items-start gap-2 rounded-[12px] border border-line bg-black/5 p-2.5 md:gap-4 md:rounded-card md:border-primary md:bg-surface md:p-6 md:backdrop-blur-card " +
              card.blur
            }
          >
            <div className="flex size-[60px] shrink-0 items-center justify-center overflow-clip rounded-full border border-primary/80 shadow-tile backdrop-blur-[5px] md:size-[88px]">
              <img alt="" src={card.iconMobile} className={"block max-w-none -translate-y-[0.45px] md:hidden " + card.iconMobileSize} />
              <img alt="" src={card.icon} className={"hidden max-w-none md:block " + card.iconSize} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1 md:gap-2">
              <h3 className="type-card-title text-[20px] leading-normal text-white md:text-[28px]">{t(content, card.title)}</h3>
              <p className="type-small text-[10px] leading-4 tracking-[0.03em] md:text-[16px] md:leading-6">{t(content, card.text)}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

// placeholders for the two cards while the texts load (same box, icon and text sizes as Cards)
function CardsLoading({ className }: any) {
  return (
    <div className={"flex w-full max-w-[1162px] flex-col gap-3 md:gap-[30px] lg:flex-row " + className}>
      {[0, 1].map((i) => (
        <div key={i} className="box-border flex flex-1 items-start gap-2 rounded-[12px] border border-line bg-surface p-2.5 md:gap-4 md:rounded-card md:p-6">
          <Skeleton className="size-[60px] shrink-0 rounded-full md:size-[88px]" />
          <div className="flex min-w-0 flex-1 flex-col gap-1 md:gap-2">
            <SkeletonLines className="type-card-title text-[20px] leading-normal md:text-[28px]" width="w-1/2" />
            <SkeletonLines lines={2} className="type-small text-[10px] leading-4 md:text-[16px] md:leading-6" />
          </div>
        </div>
      ))}
    </div>
  );
}
