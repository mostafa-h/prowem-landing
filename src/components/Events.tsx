import EventsList from "./EventsList";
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

  // all the events (the filter is applied in the browser, EventsList)
  let events: any = [];
  try {
    events = await getEvents(locale, "all");
  } catch (e) {
    console.log("events error", e);
  }

  // texts of the filters, the empty list and the cards' button
  const labels: any = {};
  for (const key of ["events.empty", "events.more"].concat(FILTERS.map((f) => "events.filter." + f))) {
    labels[key] = txt[key] || key;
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

      </div>

      {/* filters, View All (desktop) and the cards: filtered in the browser */}
      <EventsList events={events} filters={FILTERS} initial={current} labels={labels} viewAll={viewAll} locale={locale} />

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
