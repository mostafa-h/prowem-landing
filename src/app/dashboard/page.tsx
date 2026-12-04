"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Loader } from "@/components/Loading";
import Logo from "@/components/Logo";
import { ArrowIcon } from "@/components/EventIcons";

export default function Dashboard() {
  // admin session: null while checking, then true (editor shown) or false (sign-in form shown)
  const [signedIn, setSignedIn] = useState<any>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  // language of the texts edited in each section (each section has its own language select)
  const [heroLocale, setHeroLocale] = useState("en");
  const [eventsLocale, setEventsLocale] = useState("en");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [events, setEvents] = useState<any>([]);
  // true while the texts / the events of the chosen language are being loaded
  const [textsLoading, setTextsLoading] = useState(true);
  const [eventsLoading, setEventsLoading] = useState(true);

  useEffect(() => {
    document.title = "Dashboard";
    // the dashboard is English, left-to-right (also when reached from /ar without a page load)
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    // the session cookie can't be read by scripts (HttpOnly): ask the server
    axios
      .get("/api/auth/session")
      .then((res) => setSignedIn(res.data.authenticated === true))
      .catch(() => setSignedIn(false));
  }, []);

  // hero texts in the language chosen in the Hero section (once signed in)
  useEffect(() => {
    if (!signedIn) return;
    setTextsLoading(true);
    axios.get("/api/content?locale=" + heroLocale).then((res) => {
      setTitle(res.data.data[heroLocale]["hero.title"]);
      setSubtitle(res.data.data[heroLocale]["hero.subtitle"]);
      setTagline(res.data.data[heroLocale]["hero.tagline"]);
      setTextsLoading(false);
    });
  }, [heroLocale, signedIn]);

  // events in the language chosen in the Events section (once signed in)
  useEffect(() => {
    if (!signedIn) return;
    setEventsLoading(true);
    axios.get("/api/events?locale=" + eventsLocale + "&status=all").then((res) => {
      setEvents(res.data.data);
      setEventsLoading(false);
    });
  }, [eventsLocale, signedIn]);

  function signIn(e: any) {
    e.preventDefault();
    setLoginError("");
    setSigningIn(true);
    axios
      .post("/api/auth/login", { username: username, password: password })
      .then((res) => {
        setSigningIn(false);
        if (res.data && res.data.success === true) {
          setPassword("");
          setSignedIn(true);
        } else {
          setLoginError((res.data && res.data.error) || "Could not sign in");
        }
      })
      .catch((err) => {
        setSigningIn(false);
        if (err.response && err.response.data && err.response.data.error) {
          setLoginError(err.response.data.error);
        } else {
          setLoginError("The server could not be reached");
        }
      });
  }

  function signOut() {
    axios
      .post("/api/auth/logout")
      .then(() => setSignedIn(false))
      .catch(() => alert("Could not sign out: the server could not be reached"));
  }

  // after a save: "Saved!" when the api confirms it, otherwise show why it failed. The page is not
  // reloaded: the fields already show what was saved, and other fields keep what was typed
  function onSaved(res: any) {
    if (res.data && res.data.success === true) {
      alert("Saved!");
    } else {
      alert("Not saved: " + ((res.data && res.data.error) || "unknown error"));
    }
  }

  function onSaveError(err: any) {
    if (err.response && err.response.status == 401) {
      // the session ran out (or was signed out elsewhere): back to the sign-in form
      alert("Not saved: you are not signed in any more. Please sign in again.");
      setSignedIn(false);
    } else if (err.response && err.response.data && err.response.data.error) {
      alert("Not saved: " + err.response.data.error);
    } else if (err.response) {
      alert("Not saved: the server answered with error " + err.response.status);
    } else {
      alert("Not saved: the server could not be reached");
    }
  }

  function saveText(key: string, value: string) {
    axios.put("/api/content", { key: key, locale: heroLocale, value: value }).then(onSaved).catch(onSaveError);
  }

  function saveEvent(id: number) {
    const titleInput: any = document.getElementById("event-title-" + id);
    const statusInput: any = document.getElementById("event-status-" + id);
    axios
      .put("/api/events", { id: id, locale: eventsLocale, title: titleInput.value, status: statusInput.value })
      .then(onSaved)
      .catch(onSaveError);
  }

  return (
    <main className="dashboard">
      {/* top bar: logo and the way back to the site (like the landing page header) */}
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-[60rem] items-center justify-between gap-4 px-(--gutter) md:h-20">
          <Logo label="Prowem" className="h-6 w-[130px] text-primary md:h-8 md:w-[174px]" />
          <div className="flex items-center gap-3 md:gap-6">
            <Link href="/en" className="type-link text-sm whitespace-nowrap">
              <ArrowIcon className="size-5 rotate-180" />
              Back to site
            </Link>
            {signedIn && (
              <button type="button" className="btn btn-outline btn-sm" onClick={signOut}>
                Sign out
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[60rem] flex-col gap-6 px-(--gutter) py-10 md:gap-8 md:py-16">
        <h1 className="dashboard-title type-title m-0 text-[clamp(2.5rem,2rem+2vw,3.5rem)] text-ink">Dashboard</h1>

        {signedIn === null && <Loader label="Checking sign-in…" showLabel className="py-10" />}

        {/* not signed in: only the sign-in form */}
        {signedIn === false && (
          <form className="dashboard-box card flex w-full max-w-md flex-col gap-5" onSubmit={signIn}>
            <h2 className="type-card-title m-0 text-[1.75rem] md:text-[2rem]">Sign in</h2>
            <div>
              <label htmlFor="login-username" className="field-label">
                User name
              </label>
              <input
                id="login-username"
                type="text"
                className="field"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="login-password" className="field-label">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                className="field"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {loginError && <p className="m-0 text-sm text-primary">{loginError}</p>}
            <button type="submit" className="btn btn-primary btn-sm h-12 self-start" disabled={signingIn}>
              {signingIn ? "Signing in…" : "Sign in"}
            </button>
          </form>
        )}

        {signedIn && (
          <>
            <section className="dashboard-box card flex flex-col gap-5" aria-labelledby="dashboard-hero">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 id="dashboard-hero" className="type-card-title m-0 text-[1.75rem] md:text-[2rem]">
                  Hero section
                </h2>
                <div className="flex items-center gap-3">
                  <label htmlFor="dashboard-hero-locale" className="field-label m-0">
                    Language
                  </label>
                  <select id="dashboard-hero-locale" className="field w-40" value={heroLocale} onChange={(e) => setHeroLocale(e.target.value)}>
                    <option value="en">English</option>
                    <option value="de">Deutsch</option>
                    <option value="ar">Arabic</option>
                  </select>
                </div>
              </div>
              {/* the inputs only appear once the texts are there, so nothing typed is overwritten */}
              {textsLoading ? (
                <Loader label="Loading texts…" showLabel className="py-3" />
              ) : (
                <>
                  <div>
                    <label htmlFor="dashboard-hero-title" className="field-label">
                      Title
                    </label>
                    <div className="flex gap-3">
                      <input
                        id="dashboard-hero-title"
                        type="text"
                        className="field flex-1"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onPaste={(e) => e.preventDefault()}
                      />
                      <button type="button" className="dashboard-btn btn btn-primary btn-sm h-12 shrink-0" onClick={() => saveText("hero.title", title)}>
                        Save
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="dashboard-hero-subtitle" className="field-label">
                      Subtitle
                    </label>
                    <div className="flex items-start gap-3">
                      <textarea id="dashboard-hero-subtitle" className="field flex-1" placeholder="Subtitle" value={subtitle} onChange={(e) => setSubtitle(e.target.value)}></textarea>
                      <button type="button" className="dashboard-btn btn btn-primary btn-sm h-12 shrink-0" onClick={() => saveText("hero.subtitle", subtitle)}>
                        Save
                      </button>
                    </div>
                  </div>
                  {/* the short text shown instead of the subtitle on phones */}
                  <div>
                    <label htmlFor="dashboard-hero-tagline" className="field-label">
                      Tagline (mobile)
                    </label>
                    <div className="flex gap-3">
                      <input id="dashboard-hero-tagline" type="text" className="field flex-1" placeholder="Tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} />
                      <button type="button" className="dashboard-btn btn btn-primary btn-sm h-12 shrink-0" onClick={() => saveText("hero.tagline", tagline)}>
                        Save
                      </button>
                    </div>
                  </div>
                </>
              )}
            </section>

            <section className="dashboard-box card flex flex-col gap-5" aria-labelledby="dashboard-events">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 id="dashboard-events" className="type-card-title m-0 text-[1.75rem] md:text-[2rem]">
                  Events
                </h2>
                <div className="flex items-center gap-3">
                  <label htmlFor="dashboard-events-locale" className="field-label m-0">
                    Language
                  </label>
                  <select id="dashboard-events-locale" className="field w-40" value={eventsLocale} onChange={(e) => setEventsLocale(e.target.value)}>
                    <option value="en">English</option>
                    <option value="de">Deutsch</option>
                    <option value="ar">Arabic</option>
                  </select>
                </div>
              </div>
              {eventsLoading ? (
                <Loader label="Loading events…" showLabel className="py-3" />
              ) : (
                <div className="flex flex-col">
                  {events.map((ev: any) => (
                    // one event per row; on phones the title takes its own line, status and Save below it
                    <div className="dashboard-row flex flex-wrap items-center gap-3 border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0" key={ev.id + "-" + eventsLocale}>
                      <label htmlFor={"event-title-" + ev.id} className="sr-only">
                        Event title
                      </label>
                      <input type="text" id={"event-title-" + ev.id} className="field basis-full sm:basis-0 sm:flex-1" defaultValue={ev.title} placeholder="Event title" />
                      <label htmlFor={"event-status-" + ev.id} className="sr-only">
                        Status
                      </label>
                      <select id={"event-status-" + ev.id} className="field flex-1 sm:w-44 sm:flex-none" defaultValue={ev.status}>
                        <option value="upcoming">upcoming</option>
                        <option value="live">live</option>
                        <option value="completed">completed</option>
                      </select>
                      <button type="button" className="dashboard-btn btn btn-primary btn-sm h-12 shrink-0" onClick={() => saveEvent(ev.id)}>
                        Save
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
