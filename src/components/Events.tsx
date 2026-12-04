import EventCard from "./EventCard";
import DragScroll from "./DragScroll";
import { ArrowIcon } from "./EventIcons";
import { openDb } from "@/lib/db";
import { LoadingSection, Skeleton, SkeletonLines } from "./Loading";
import { unstable_cache } from "next/cache";

const FILTERS = ["all", "live", "upcoming", "completed"];

// the events of a locale and status filter, read from the database (as GET /api/events does)
// and cached for 1 hour per locale + status; every entry has the "events" tag, so saving an event
// in the dashboard (PUT /api/events → revalidateTag("events")) clears all of them
const getEvents = unstable_cache(
  async (locale: string, status: string) => {
    const db = openDb();
    let rows: any;
    if (status != "all") {
      rows = db.prepare("SELECT * FROM events WHERE status = ?").all(status);
    } else {
      rows = db.prepare("SELECT * FROM events").all();
    }
    db.close();
    for (let i = 0; i < rows.length; i++) {
      rows[i].title = rows[i]["title_" + locale];
      rows[i].description = rows[i]["desc_" + locale];
    }
    return rows;
  },
  ["events"],
  { revalidate: 3600, tags: ["events"] }
);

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
    events = await getEvents(locale, String(current));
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
        <h2 className="type-title text-center md:italic" id="events-title">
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

// shown while the events load (the page wraps Events in <Suspense> with this): title, filter
// bar and a row of cards as placeholders of the same size, so the sections below don't move
export function EventsLoading({ locale }: any) {
  return (
    <LoadingSection locale={locale} className="events section" id="events">
      <div className="container-page">
        <SkeletonLines lines={2} className="type-title items-center" width="w-[min(100%,480px)]" last="w-[min(80%,400px)]" />
        <div className="mt-8 flex items-center justify-between gap-6 md:mt-12">
          <Skeleton className="h-14 w-full rounded-pill md:w-[600px]" />
          <Skeleton className="hidden h-7 w-[180px] shrink-0 md:block" />
        </div>
      </div>
      <div className="mt-8 overflow-hidden px-(--gutter) md:mt-12">
        <div className="mx-auto flex w-max min-w-[min(100%,var(--container-page))] gap-5 md:gap-[19px]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex w-[316px] shrink-0 flex-col md:w-[365.75px]">
              <Skeleton className="aspect-[366/265] w-full rounded-t-card" />
              <div className="flex flex-col gap-5 rounded-b-card border border-t-0 border-line bg-canvas/10 p-5">
                <div className="flex flex-col gap-2">
                  <SkeletonLines className="type-card-title text-[28px] md:text-[32px]" width="w-2/3" />
                  <SkeletonLines lines={2} className="type-small min-h-12 text-[12px] md:text-[14px]" />
                </div>
                <Skeleton className="h-[47px] w-full" />
                <div className="h-px w-full bg-white/10" />
                <Skeleton className="h-10 w-full rounded-pill" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 flex justify-center md:hidden">
        <Skeleton className="h-7 w-[180px]" />
      </div>
    </LoadingSection>
  );
}
