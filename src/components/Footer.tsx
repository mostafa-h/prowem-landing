"use client";

import { useEffect, useRef } from "react";
import { useContent, t } from "@/lib/api";
import Logo from "./Logo";

// links in the order of the Figma footer (29:3501); items without a section on the page are plain labels
const LINKS = [
  { key: "nav.lifecycle", href: "#lifecycle" },
  { key: "footer.nav.capabilities", href: "#services" },
  { key: "nav.clubs" },
  { key: "nav.why" },
  { key: "footer.nav.details", href: "#events" },
  { key: "nav.plans" },
  { key: "nav.faq", href: "#faq" },
];

// codes shown under "Find us" (title CODES), in one line joined with " - ", as terminal text
const CODES = [
  "PRW-7KQ2MD",
  "PRW-C5VJ6R",
  "PRW-V1BX7U",
  "PRW-B4XN8T",
  "PRW-N9CD6P",
  "PRW-H2ZF7Y",
  "PRW-A3NK5E",
];

// typing animation of the codes (CSS only, see .typing in globals.css): the cursor blinks once,
// then one character appears every TYPE_STEP ms, then the cursor keeps blinking
const TYPE_START = 1200;
const TYPE_STEP = 60;

export default function Footer({ locale }: any) {
  // texts missing in this language are shown in English
  const content = useContent(locale, "en");

  // the typing starts when the codes scroll into view (the footer is at the bottom of the page)
  const typingRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = typingRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("typing-on");
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        el.classList.add("typing-on");
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // every character of the codes line (codes joined with " - "), numbered for its delay
  let charIndex = 0;
  const typed = (chars: string) =>
    chars.split("").map((c) => {
      const delay = TYPE_START + charIndex++ * TYPE_STEP;
      return (
        <span key={charIndex} className="typing-char" style={{ animationDelay: delay + "ms" }}>
          {c}
        </span>
      );
    });

  // Turned off: it only produced console messages (notification and location prompts on page
  // load, and an unload listener Chrome blocks), and none of its results were used.
  // useEffect(() => {
  //   // ask permission so we can send goal notifications later
  //   if ("Notification" in window) {
  //     Notification.requestPermission();
  //   }
  //   // get the location of the user to show the nearest events (todo)
  //   if (navigator.geolocation) {
  //     navigator.geolocation.getCurrentPosition(function (pos) {
  //       console.log("user location", pos);
  //     });
  //   }
  //   // remember the scroll position when the user leaves
  //   window.addEventListener("unload", function () {
  //     localStorage.setItem("scroll", String(window.scrollY));
  //   });
  // }, []);

  const text = (key: string) => (content ? t(content, key) : "...");

  // column headings are h2: the footer sits outside <main>, next to the page's section headings
  const heading = "m-0 font-meta text-[14px] leading-[1.4] font-medium tracking-[0.04em] text-[#27313b]/40 uppercase";
  const item = "font-nav text-[14px] leading-normal font-medium text-[#212830]";
  const small = "font-meta text-[10px] leading-[1.4] font-medium text-[#27313b]/40";

  return (
    <footer className="footer relative bg-primary">
      {/* Figma 29:3483 (desktop) / 29:4000 (mobile) */}
      <div className="mx-auto flex max-w-[calc(1224px+2*var(--gutter))] flex-col gap-[55px] px-(--gutter) pt-8 pb-12 md:pt-16">
        <div className="flex flex-col gap-6 md:flex-row">
          <div className="md:flex-1">
            <Logo width={217} height={40} label="Prowem" className="block h-[41px] w-[223px] text-canvas md:h-10 md:w-[217px]" />
          </div>

          <nav className="flex flex-col gap-6 md:flex-1" aria-labelledby="footer-info">
            <h2 className={heading} id="footer-info">
              {text("footer.info")}
            </h2>
            <ul className="m-0 flex list-none flex-col items-start gap-1 p-0">
              {LINKS.map((link) => (
                <li key={link.key} className="flex">
                  {link.href ? (
                    <a href={link.href} className={item + " hover:underline"}>
                      {text(link.key)}
                    </a>
                  ) : (
                    <span className={item}>{text(link.key)}</span>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-6 md:flex-1">
            <h2 className={heading}>{text("footer.contact")}</h2>
            <address className="flex flex-col items-start gap-1 not-italic">
              <a href={"tel:" + text("footer.phone").replace(/[^+\d]/g, "")} className={item + " hover:underline"} dir="ltr">
                {text("footer.phone")}
              </a>
              <a href={"mailto:" + text("footer.email")} className={item + " hover:underline"}>
                {text("footer.email")}
              </a>
            </address>
          </div>

          <div className="flex flex-col gap-6 md:flex-1">
            <h2 className={heading}>{text("footer.find")}</h2>
            <div className="flex flex-col gap-2">
              <address className={"not-italic " + item}>{text("footer.address")}</address>
              <p className={"m-0 " + item + " text-[12px] opacity-80"}>{text("footer.hours")}</p>
            </div>
            {/* codes: titled like the column headings, then one line of terminal text (monospace,
                regular weight) joined with " - ". It wraps at the column width, never inside a code.
                Always left-to-right */}
            <div className="flex flex-col gap-2">
              <h3 className={heading}>CODES</h3>
              {/* the $ prompt sits in the left padding (absolute), so wrapped lines start under the
                  first code, not under the $ (2ch = "$ " in the monospace font) */}
              <p ref={typingRef} dir="ltr" className="typing relative m-0 ps-[2ch] font-mono text-[13px] leading-6 font-normal text-[#212830]/60">
                <span className="absolute top-0 left-0 text-[#27313b]/40 select-none">$</span>
                {CODES.map((code, i) => (
                  <span key={code}>
                    <code className="whitespace-nowrap">{typed(code)}</code>
                    {/* non-breaking space before the dot: a line never starts with "-" */}
                    {i < CODES.length - 1 ? typed("\u00a0· ") : ""}
                  </span>
                ))}
                {/* terminal block cursor right after the last typed character: light colour, soft
                    blink before and after the typing, solid while typing */}
                <span
                  className="typing-cursor ms-[0.1em] inline-block h-[1.1em] w-[0.6em] bg-[#27313b]/40 align-[-0.2em]"
                  style={{ animationDelay: "0ms, " + (TYPE_START + charIndex * TYPE_STEP) + "ms" }}
                  aria-hidden="true"
                />
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-between gap-6">
          <p className={"m-0 " + small}>{text("footer.copyright")}</p>
          <p className={"m-0 text-end " + small}>{text("footer.privacy")}</p>
        </div>
      </div>
    </footer>
  );
}
