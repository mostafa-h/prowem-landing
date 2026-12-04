"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { Loader } from "@/components/Loading";

export default function Dashboard() {
  const [locale, setLocale] = useState("en");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [events, setEvents] = useState<any>([]);
  // true while the texts / the events of the chosen language are being loaded
  const [textsLoading, setTextsLoading] = useState(true);
  const [eventsLoading, setEventsLoading] = useState(true);

  useEffect(() => {
    document.title = "Dashboard";
    setTextsLoading(true);
    setEventsLoading(true);
    axios.get("/api/content?locale=" + locale).then((res) => {
      setTitle(res.data.data[locale]["hero.title"]);
      setSubtitle(res.data.data[locale]["hero.subtitle"]);
      setTextsLoading(false);
    });
    axios.get("/api/events?locale=" + locale + "&status=all").then((res) => {
      setEvents(res.data.data);
      setEventsLoading(false);
    });
  }, [locale]);

  function saveText(key: string, value: string) {
    axios.put("/api/content", { key: key, locale: locale, value: value }).then(() => {
      alert("Saved!");
      window.location.reload();
    });
  }

  function saveEvent(id: number) {
    const titleInput: any = document.getElementById("event-title-" + id);
    const statusInput: any = document.getElementById("event-status-" + id);
    axios
      .put("/api/events", { id: id, locale: locale, title: titleInput.value, status: statusInput.value })
      .then(() => {
        alert("Saved!");
        window.location.reload();
      });
  }

  return (
    <main className="dashboard">
      <a href="/en">back to site</a>
      <h1 className="dashboard-title font-normal">Dashboard</h1>

      <div className="dashboard-box">
        <label htmlFor="dashboard-locale" className="font-bold">
          Language
        </label>
        <br />
        <select id="dashboard-locale" value={locale} onChange={(e) => setLocale(e.target.value)}>
          <option value="en">English</option>
          <option value="de">Deutsch</option>
          <option value="ar">Arabic</option>
        </select>
      </div>

      <section className="dashboard-box" aria-labelledby="dashboard-hero">
        <h2 id="dashboard-hero" className="m-0 text-[length:inherit] font-bold">
          Hero section
        </h2>
        {/* the inputs only appear once the texts are there, so nothing typed is overwritten */}
        {textsLoading ? (
          <Loader label="Loading texts…" showLabel className="py-3" />
        ) : (
          <>
            <label htmlFor="dashboard-hero-title" className="sr-only">
              Title
            </label>
            <input
              id="dashboard-hero-title"
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onPaste={(e) => e.preventDefault()}
            />
            <button type="button" className="dashboard-btn text-inherit [font:inherit]" onClick={() => saveText("hero.title", title)}>
              Save
            </button>
            <br />
            <label htmlFor="dashboard-hero-subtitle" className="sr-only">
              Subtitle
            </label>
            <textarea id="dashboard-hero-subtitle" placeholder="Subtitle" value={subtitle} onChange={(e) => setSubtitle(e.target.value)}></textarea>
            <button type="button" className="dashboard-btn text-inherit [font:inherit]" onClick={() => saveText("hero.subtitle", subtitle)}>
              Save
            </button>
          </>
        )}
      </section>

      <section className="dashboard-box" aria-labelledby="dashboard-events">
        <h2 id="dashboard-events" className="m-0 text-[length:inherit] font-bold">
          Events
        </h2>
        {eventsLoading ? (
          <Loader label="Loading events…" showLabel className="py-3" />
        ) : (
          events.map((ev: any) => (
            <div className="dashboard-row" key={ev.id + "-" + locale}>
              <label htmlFor={"event-title-" + ev.id} className="sr-only">
                Event title
              </label>
              <input type="text" id={"event-title-" + ev.id} defaultValue={ev.title} placeholder="Event title" />
              <label htmlFor={"event-status-" + ev.id} className="sr-only">
                Status
              </label>
              <select id={"event-status-" + ev.id} defaultValue={ev.status}>
                <option value="upcoming">upcoming</option>
                <option value="live">live</option>
                <option value="completed">completed</option>
              </select>
              <button type="button" className="dashboard-btn text-inherit [font:inherit]" onClick={() => saveEvent(ev.id)}>
                Save
              </button>
            </div>
          ))
        )}
      </section>
    </main>
  );
}
