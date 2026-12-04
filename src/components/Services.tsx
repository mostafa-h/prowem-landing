"use client";

import _ from "lodash";
import { useState } from "react";
import Image from "next/image";
import { useContent, t } from "@/lib/api";
import { CupIcon, VideoIcon, MobileIcon, ClubIcon, ChevronIcon } from "@/components/ServiceIcons";
import { LoadingSection, Skeleton, SkeletonLines } from "./Loading";

// one accent, icon and picture per service (Figma 29:1860 desktop, 29:3604 mobile).
// Only Live Streaming has a picture in Figma; the others keep an empty frame for now.
const looks = [
  { accent: "var(--color-primary)", Icon: CupIcon, image: "" },
  { accent: "var(--color-accent-green)", Icon: VideoIcon, image: "/images/figma/service-live-streaming.png" },
  { accent: "var(--color-accent-purple)", Icon: MobileIcon, image: "" },
  { accent: "var(--color-accent-blue)", Icon: ClubIcon, image: "" },
];

function Picture({ src, className }: any) {
  return (
    <div className={"overflow-hidden rounded-md border-[0.5px] border-ink-muted " + className}>
      {src && (
        <Image
          alt=""
          src={src}
          width={1672}
          height={941}
          sizes="(min-width: 1280px) 608px, (min-width: 768px) 768px, 100vw"
          className="block size-full object-cover object-left"
        />
      )}
    </div>
  );
}

// the timeline of the open card: fills in 10s, then the next card opens.
// paused: frozen where it is (used while a closing card fades out). It also stops while the
// pointer is over the accordion or keyboard focus is in it (group/services on both accordions),
// so a card doesn't change while someone reads it
const HOLD = "group-hover/services:[animation-play-state:paused] group-focus-within/services:[animation-play-state:paused]";

function Timeline({ onDone, paused, className }: any) {
  return (
    // relative only when no className is given: the desktop passes "absolute …", and with both
    // classes Tailwind's .relative (later in the CSS) won, moving the bar above the card, out of sight
    <div className={"h-1 bg-[#202b37] " + (className || "relative")}>
      <div
        className={"animate-service-progress relative h-full rounded-e-[20px] bg-(--accent) " + (paused ? "[animation-play-state:paused]" : HOLD)}
        onAnimationEnd={onDone}
      >
        <span className="absolute -end-0.5 top-1/2 size-2 -translate-y-1/2 rounded-full bg-ink-muted" />
      </div>
    </div>
  );
}

// the coloured light and hairlines behind / around each glass card
function Decor({ open }: any) {
  return (
    <>
      {/* blobs under the glass, blurred by it */}
      <div
        className={
          "absolute rounded-full bg-(--accent) opacity-60 " +
          (open ? "start-12 bottom-[15px] h-[52px] w-[94px]" : "start-[87px] bottom-[15px] h-[77px] w-[43px]")
        }
      />
      <div
        className={
          "absolute rounded-full bg-[#ddd] opacity-60 " +
          (open ? "start-12 top-[5px] h-[50px] w-[74px]" : "start-[87px] top-1 h-[77px] w-[43px]")
        }
      />
      <div className="absolute -start-5 top-[152px] h-[104px] w-[39px] rounded-full bg-(--accent) opacity-55" />
    </>
  );
}

function Lines({ open }: any) {
  return (
    <>
      <div className={"absolute start-[34px] top-px h-px bg-linear-to-r from-white/0 via-white/60 to-white/0 opacity-60 " + (open ? "end-[135px]" : "end-[68px]")} />
      <div className="absolute start-[7px] bottom-0 h-px w-[289px] max-w-full bg-linear-to-r from-white/0 via-white/60 to-white/0 opacity-50" />
      <div className="absolute start-0 top-[90px] h-[140px] w-0.5 bg-linear-to-b from-transparent via-(--accent)/60 to-transparent" />
      <div className="absolute end-0 top-[81px] h-[151px] w-px bg-linear-to-b from-transparent via-(--accent)/60 to-transparent opacity-60" />
    </>
  );
}

function IconTile({ Icon, small }: any) {
  return (
    <div
      className={
        "relative shrink-0 overflow-hidden rounded-tile border border-[color-mix(in_srgb,var(--accent)_20%,transparent)] bg-surface-tile text-(--accent) shadow-tile backdrop-blur-tile " +
        (small ? "size-[60px] p-[9px]" : "size-[66px] p-2")
      }
    >
      <Icon className="size-full" />
      {/* accent glow under the icon */}
      <div className={"absolute start-3 h-4 w-[39px] rounded-full bg-(--accent) opacity-40 blur-[7px] " + (small ? "top-[52px]" : "top-[62px]")} />
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_12px_0_rgb(255_255_255/0.03)]" />
    </div>
  );
}

export default function Services({ locale }: any) {
  const content = useContent(locale);
  const [active, setActive] = useState(0);
  // per card: bumps each time the card opens, so its timeline restarts
  const [starts, setStarts] = useState([0, 0, 0, 0]);

  // while the texts load: the title block, the card row (desktop) and the stacked cards
  // (mobile / tablet) as placeholders of the same size; the first card is the open one
  if (!content) {
    return (
      <LoadingSection locale={locale} className="services relative isolate overflow-x-clip pt-[clamp(5rem,2.5rem+8vw,13.6875rem)]" id="services">
        <div className="container-page">
          <SkeletonLines lines={3} md={2} className="type-title mx-auto max-w-narrow items-center" width="w-[85%]" last="w-3/4" />
          <SkeletonLines lines={6} md={4} xl={2} className="type-lead mt-5 items-center md:mt-12" last="w-1/2" />
        </div>

        <div className="mx-auto mt-12 hidden w-full max-w-[1567px] px-6 xl:block">
          <div className="@container flex h-[543px] justify-center gap-2 [--closed-w:clamp(170px,calc((100cqw_-_871px)_/_3),216px)]">
            <Skeleton className="h-full max-w-[847px] min-w-0 flex-[1_1_0%] rounded-card-lg" />
            <Skeleton className="h-full flex-[0_0_var(--closed-w)] rounded-card-lg" />
            <Skeleton className="h-full flex-[0_0_var(--closed-w)] rounded-card-lg" />
            <Skeleton className="h-full flex-[0_0_var(--closed-w)] rounded-card-lg" />
          </div>
        </div>

        <div className="container-page">
          <div className="mx-auto mt-5 flex max-w-3xl flex-col gap-5 xl:hidden">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="flex flex-col gap-5 rounded-[16px] border border-line bg-surface p-4">
                <div className="flex min-h-20 items-center gap-4">
                  <Skeleton className="size-[60px] shrink-0 rounded-tile" />
                  <SkeletonLines className="type-card-title flex-1 text-[25px]" width="w-1/2" />
                  <Skeleton className="size-10 shrink-0 rounded-full" />
                </div>
                {index == 0 && (
                  <>
                    <SkeletonLines lines={3} className="type-body" />
                    <Skeleton className="aspect-[328/190] w-full" />
                    <Skeleton className="h-1 w-full" />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </LoadingSection>
    );
  }

  const items = _.map([1, 2, 3, 4], (n) => {
    return {
      num: _.padStart(String(n), 2, "0"),
      title: t(content, "services." + n + ".title"),
      text: t(content, "services." + n + ".text"),
    };
  });

  const open = (index: number) => {
    setActive(index);
    setStarts(starts.map((n, i) => (i == index ? n + 1 : n)));
  };

  const next = () => {
    open((active + 1) % items.length);
  };

  return (
    <section className="services relative isolate overflow-x-clip pt-[clamp(5rem,2.5rem+8vw,13.6875rem)]" id="services">
      {/* background image: natural size (not scaled), 80px below the top of the section, centred
          horizontally; anything wider than the screen is clipped by the section */}
      <img alt=""
        src="/images/figma/service-bg.png"
        className="pointer-events-none absolute top-[80px] left-1/2 -z-10 block h-auto w-auto max-w-none -translate-x-1/2"
      />

      <div className="container-page">
        <h2 className="type-title mx-auto max-w-narrow text-center md:italic" id="services-title">
          {t(content, "services.title1")} <span className="orange block">{t(content, "services.title2")}</span>
        </h2>
        <p className="type-lead mt-5 text-center md:mt-12">{t(content, "services.subtitle")}</p>
      </div>

      {/* desktop: horizontal accordion. Wider than the page container (24px side margins) so the
          open card keeps its Figma size: 847 wide with a 608 x 447 picture. The closed cards give
          way first (216 -> 170); the open card only shrinks on screens below ~1430px. */}
      <div className="mx-auto mt-12 hidden w-full max-w-[1567px] px-6 xl:block">
        {/* closed card width and padding follow the row width; --info-w is the text column width,
            shared by closed and open cards so the descriptions never change width */}
        <div className="group/services @container flex h-[543px] justify-center gap-2 [--closed-p:clamp(16px,calc((100cqw_-_871px)_/_27),24px)] [--closed-w:clamp(170px,calc((100cqw_-_871px)_/_3),216px)] [--info-w:calc(var(--closed-w)_-_2_*_var(--closed-p))] [--open-w:min(847px,calc(100cqw_-_3_*_var(--closed-w)_-_24px))] [--img-w:min(608px,calc(var(--open-w)_-_68px_-_var(--info-w)))]">
          {_.map(items, (item, index) => {
            const look = looks[index];
            const isOpen = index == active;
            return (
              <div
                key={index}
                style={{ "--accent": look.accent } as any}
                className={
                  "relative min-w-0 overflow-hidden rounded-card-lg transition-[flex-grow,flex-basis] duration-700 ease-in-out-soft " +
                  (isOpen ? "max-w-[847px] flex-[1_1_0%]" : "flex-[0_0_var(--closed-w)] cursor-pointer")
                }
                onClick={() => {
                  if (!isOpen) open(index);
                }}
              >
                <Decor open={isOpen} />
                <div className="absolute inset-0 rounded-card-lg border border-line bg-surface backdrop-blur-card">
                  {/* text + button: one column of the same width (--info-w) at the same place (the
                      closed card's padding) in every state, so neither moves sideways while a card
                      opens, closes or animates its width. The text takes the room above the button
                      (text that doesn't fit is clipped); the button is centred under it. */}
                  <div className="absolute start-(--closed-p) top-(--closed-p) bottom-(--closed-p) flex w-(--info-w) flex-col gap-2">
                    <div className="flex min-h-0 flex-1 flex-col items-start gap-4 overflow-hidden">
                      <div className="type-number text-(--accent)">{item.num}</div>
                      <IconTile Icon={look.Icon} />
                      <h3
                        className={
                          "type-card-title w-full text-white hyphens-auto " +
                          (isOpen ? "" : "text-[clamp(25px,calc((100cqw_-_871px)_/_20.25),32px)]")
                        }
                      >
                        {item.title}
                      </h3>
                      <div className="h-0.5 w-12 shrink-0 bg-(--accent)" />
                      <p className="type-body tracking-[0.03em]">{item.text}</p>
                    </div>

                    {/* the click reaches the card's onClick, which opens it */}
                    <button
                      type="button"
                      aria-label={item.title}
                      aria-expanded={isOpen}
                      className="btn btn-icon shrink-0 self-center border-(--accent) text-(--accent) hover:bg-[color-mix(in_srgb,var(--accent)_15%,transparent)]"
                    >
                      <ChevronIcon className="rtl-flip" />
                    </button>
                  </div>
                </div>

                {/* picture + timeline: always rendered at the open card's size and place, so a
                    closing card fades them out while its narrowing edge clips them, and an
                    opening card fades them in as it grows */}
                <div
                  className={
                    "pointer-events-none absolute inset-0 transition-opacity duration-700 ease-in-out-soft " +
                    (isOpen ? "opacity-100" : "opacity-0")
                  }
                >
                  <Picture
                    src={look.image}
                    className="absolute start-[calc(var(--open-w)_-_24px_-_var(--img-w))] top-6 h-[447px] w-(--img-w)"
                  />
                  <Timeline
                    key={starts[index]}
                    paused={!isOpen}
                    onDone={isOpen ? next : undefined}
                    className="absolute start-[calc(var(--open-w)_-_24px_-_var(--img-w))] bottom-[46px] w-(--img-w)"
                  />
                </div>
                <Lines open={isOpen} />
              </div>
            );
          })}
        </div>
      </div>

      {/* mobile / tablet: stacked accordion */}
      <div className="container-page">
        <div className="group/services mx-auto mt-5 flex max-w-3xl flex-col gap-5 xl:hidden">
          {_.map(items, (item, index) => {
            const look = looks[index];
            const isOpen = index == active;
            return (
              <div
                key={index}
                style={{ "--accent": look.accent } as any}
                className={"relative overflow-hidden rounded-[16px] " + (isOpen ? "" : "cursor-pointer")}
                onClick={() => open(index)}
              >
                {/* blobs under the glass */}
                <div className="absolute inset-x-[78px] -bottom-[31px] h-[49px] rounded-full bg-(--accent) opacity-60" />
                <div className="absolute start-[114px] end-[129px] -top-[21px] h-12 rounded-full bg-[#ddd] opacity-60" />
                <div className="absolute -start-[11px] top-[7px] h-14 w-[21px] rounded-full bg-(--accent) opacity-55" />

                <div className="relative flex flex-col gap-5 rounded-[16px] border border-line bg-surface p-4 backdrop-blur-[65px]">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <IconTile Icon={look.Icon} small />
                      <h3 className="type-card-title w-full text-[25px] text-white hyphens-auto">{item.title}</h3>
                    </div>
                    {/* the click reaches the card's onClick, which opens it */}
                    <button type="button" aria-label={item.title} aria-expanded={isOpen} className="btn btn-icon size-10 shrink-0 border-(--accent) text-(--accent)">
                      <ChevronIcon className={"rotate-90"} />
                    </button>
                  </div>

                  {isOpen && (
                    <>
                      <p className="type-body tracking-[0.03em]">{item.text}</p>
                      <Picture src={look.image} className="aspect-[328/190] w-full" />
                      <Timeline key={starts[index]} onDone={next} />
                    </>
                  )}
                </div>

                {/* hairlines */}
                <div className="absolute start-1/2 top-px h-px w-[259px] -translate-x-1/2 bg-linear-to-r from-white/0 via-white/60 to-white/0 opacity-60 rtl:translate-x-1/2" />
                <div className="absolute start-1/2 bottom-0 h-px w-[289px] -translate-x-1/2 bg-linear-to-r from-white/0 via-white/60 to-white/0 opacity-50 rtl:translate-x-1/2" />
                <div className="absolute start-0 top-1/2 h-[140px] max-h-full w-0.5 -translate-y-1/2 bg-linear-to-b from-transparent via-(--accent)/60 to-transparent" />
                <div className="absolute end-0 top-1/2 h-[114px] max-h-full w-px -translate-y-1/2 bg-linear-to-b from-transparent via-(--accent)/60 to-transparent opacity-60" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
