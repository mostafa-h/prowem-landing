"use client";

import { useState } from "react";
import EventCard from "./EventCard";
import DragScroll from "./DragScroll";

// the status filters and the event cards: all the events come from the server once, a filter
// only shows the matching ones (no page load). The url is updated (?status=...#events), so a
// filtered list can still be linked to / reloaded.
export default function EventsList({ events, filters, initial, labels, viewAll, locale }: any) {
  const [current, setCurrent] = useState(filters.indexOf(initial) != -1 ? initial : "all");
  const shown = current == "all" ? events : events.filter((ev: any) => ev.status == current);

  function choose(e: any, filter: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setCurrent(filter);
    window.history.replaceState(window.history.state, "", "?status=" + filter + "#events");
  }

  return (
    <>
      <div className="container-page">
        {/* filters (Figma "Services Toggle" 29:1994) + View All on desktop */}
        <div className="mt-8 flex items-center justify-between gap-6 md:mt-12">
          <div className="box-border flex h-14 max-w-full items-center gap-2 overflow-x-auto rounded-pill border border-t-0 border-line bg-surface p-2 backdrop-blur-card [scrollbar-width:none] max-md:w-full md:gap-4 [&::-webkit-scrollbar]:hidden">
            {filters.map((filter: string) => (
              <a
                key={filter}
                href={"?status=" + filter + "#events"}
                onClick={(e) => choose(e, filter)}
                aria-current={current == filter ? "true" : undefined}
                className={
                  "flex h-full shrink-0 items-center justify-center rounded-pill font-body leading-[1.4] whitespace-nowrap " +
                  (current == filter
                    ? "bg-primary-500 px-5 text-[14px] font-bold tracking-[-0.02em] text-white md:text-[16px]"
                    : "px-4 text-[12px] font-light tracking-[-0.02em] text-ink-muted hover:text-white md:min-w-[133px] md:text-[20px]")
                }
              >
                {labels["events.filter." + filter]}
              </a>
            ))}
          </div>
          <div className="hidden shrink-0 md:block">{viewAll}</div>
        </div>
      </div>

      {/* cards: one row, scrolls / drags sideways when wider than the screen */}
      <DragScroll className="mt-8 px-(--gutter) md:mt-12">
        <div className="mx-auto flex w-max min-w-[min(100%,var(--container-page))] items-stretch gap-5 md:gap-[19px]">
          {shown.length == 0 && <p className="type-body">{labels["events.empty"]}</p>}
          {shown.map((ev: any) => (
            <EventCard key={ev.id} event={ev} locale={locale} moreText={labels["events.more"]} />
          ))}
        </div>
      </DragScroll>
    </>
  );
}
