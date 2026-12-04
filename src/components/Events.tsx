import EventCard from "./EventCard";
import DragScroll from "./DragScroll";
import { ArrowIcon } from "./EventIcons";
import { openDb } from "@/lib/db";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:" + (process.env.PORT || 3000);

const FILTERS = ["all", "live", "upcoming", "completed"];

export default async function Events({ locale, status }: any) {
  const db = openDb();
  const rows: any = db
    .prepare("SELECT key, value FROM translations WHERE locale = '" + locale + "' AND key LIKE 'events.%'")
    .all();
  db.close();

  const txt: any = {};
  for (let i = 0; i < rows.length; i++) {
    txt[rows[i].key] = rows[i].value;
  }

  const current = status || "all";

  let events: any = [];
  try {
    // cache for 1 hour for better performance
    const res = await fetch(API + "/api/events?locale=" + locale + "&status=" + current, {
      next: { revalidate: 3600 },
    });
    const json = await res.json();
    events = json.data;
  } catch (e) {
    console.log("events error", e);
  }

  const viewAll = (
    <a href="#" className="inline-flex items-center gap-2 font-body text-[20px] leading-[1.4] font-bold tracking-[-0.02em] text-primary hover:text-primary-hover">
      {txt["events.view_all"] || "events.view_all"}
      <ArrowIcon className="rtl-flip size-6" />
    </a>
  );

  return (
    <section className="events section" id="events">
      <div className="container-page">
        <h2 className="type-title text-center md:italic" id="title">
          {txt["events.title1"] || "events.title1"}{" "}
          <span className="orange block">{txt["events.title2"] || "events.title2"}</span>
        </h2>

        {/* filters (Figma "Services Toggle" 29:1994) + View All on desktop */}
        <div className="mt-8 flex items-center justify-between gap-6 md:mt-12">
          <div className="box-border flex h-14 max-w-full items-center gap-2 overflow-x-auto rounded-pill border border-t-0 border-line bg-surface p-2 backdrop-blur-card [scrollbar-width:none] max-md:w-full md:gap-4 [&::-webkit-scrollbar]:hidden">
            {FILTERS.map((filter) => (
              <a
                key={filter}
                href={"?status=" + filter + "#events"}
                aria-current={current == filter ? "true" : undefined}
                className={
                  "flex h-full shrink-0 items-center justify-center rounded-pill font-body leading-[1.4] whitespace-nowrap " +
                  (current == filter
                    ? "bg-primary-500 px-5 text-[14px] font-bold tracking-[-0.02em] text-white md:text-[16px]"
                    : "px-4 text-[12px] font-light tracking-[-0.02em] text-ink-muted hover:text-white md:min-w-[133px] md:text-[20px]")
                }
              >
                {txt["events.filter." + filter] || "events.filter." + filter}
              </a>
            ))}
          </div>
          <div className="hidden shrink-0 md:block">{viewAll}</div>
        </div>
      </div>

      {/* cards: one row, scrolls / drags sideways when wider than the screen */}
      <DragScroll className="mt-8 px-(--gutter) md:mt-12">
        <div className="mx-auto flex w-max min-w-[min(100%,var(--container-page))] items-stretch gap-5 md:gap-[19px]">
          {events.length == 0 && <p className="type-body">{txt["events.empty"] || "events.empty"}</p>}
          {events.map((ev: any, index: number) => (
            <EventCard key={index} event={ev} locale={locale} moreText={txt["events.more"] || "events.more"} />
          ))}
        </div>
      </DragScroll>

      <div className="mt-8 flex justify-center md:hidden">{viewAll}</div>
    </section>
  );
}
