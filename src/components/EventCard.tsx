"use client";

// @ts-ignore
import moment from "moment/min/moment-with-locales";
import Image from "next/image";
import { TeamsIcon, LocationIcon, CalendarIcon, ArrowSmallIcon } from "@/components/EventIcons";

// status badge styles (Figma 29:2012 upcoming, 29:2050 live, 29:2092 completed)
const badges: any = {
  live: "border-primary bg-primary/50 px-8 py-2 text-white backdrop-blur-[3px]",
  upcoming: "border-accent-green bg-accent-green/20 px-4 py-[9px] text-ink backdrop-blur-badge",
  completed: "border-accent-blue bg-accent-blue/12 px-4 py-[9px] text-white backdrop-blur-badge",
};

export default function EventCard({ event, moreText, locale }: any) {
  return (
    <article className="relative flex w-[316px] shrink-0 flex-col md:w-[365.75px]">
      {/* picture */}
      <div className="relative aspect-[366/265] w-full overflow-hidden rounded-t-card border border-b-0 border-line">
        <Image
          alt=""
          src={event.image}
          width={1672}
          height={941}
          sizes="(min-width: 768px) 366px, 316px"
          draggable={false}
          className="block size-full object-cover object-center"
        />
      </div>

      {/* status */}
      <span
        className={
          "absolute start-4 top-4 rounded-pill border text-[12px] leading-[1.4] tracking-[-0.02em] uppercase " +
          (badges[event.status] || badges.upcoming)
        }
      >
        {event.status}
      </span>

      {/* body */}
      <div className="flex flex-1 flex-col gap-5 rounded-b-card border border-t-0 border-line bg-canvas/10 p-5 backdrop-blur-card">
        <div className="flex flex-col gap-2">
          <h3 className="type-card-title truncate text-[28px] text-white md:text-[32px]">{event.title}</h3>
          <p className="type-small line-clamp-2 min-h-12 text-[12px] tracking-[0.03em] md:text-[14px]">{event.description}</p>
        </div>

        <div className="flex items-start justify-between">
          <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <TeamsIcon className="size-5 text-primary" />
            <span className="type-meta-sm">{event.teams}</span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <LocationIcon className="size-5 text-primary" />
            <span className="type-meta-sm truncate">{event.location}</span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <CalendarIcon className="size-5 text-primary" />
            <time dateTime={event.start_date} className="type-meta-sm">
              {moment(event.start_date).locale(locale).format("D MMM YYYY")}
            </time>
          </div>
        </div>

        <div className="mt-auto h-px w-full bg-white/20 [transform:scaleY(0.5)]" />

        {/* the name says which event it is for (every card has the same visible text) */}
        <button
          type="button"
          className="btn btn-primary btn-sm w-full"
          aria-label={moreText + ": " + event.title}
          onClick={() => alert("Coming soon")}
        >
          {moreText}
          <ArrowSmallIcon className="rtl-flip size-5" />
        </button>
      </div>
    </article>
  );
}
