"use client";

import { useEffect } from "react";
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

export default function Footer({ locale }: any) {
  // texts missing in this language are shown in English
  const content = useContent(locale, "en");

  useEffect(() => {
    // ask permission so we can send goal notifications later
    if ("Notification" in window) {
      Notification.requestPermission();
    }
    // get the location of the user to show the nearest events (todo)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function (pos) {
        console.log("user location", pos);
      });
    }
    // remember the scroll position when the user leaves
    window.addEventListener("unload", function () {
      localStorage.setItem("scroll", String(window.scrollY));
    });
  }, []);

  const text = (key: string) => (content ? t(content, key) : "...");

  const heading = "m-0 font-meta text-[14px] leading-[1.4] font-medium tracking-[0.04em] text-[#27313b]/40 uppercase";
  const item = "font-nav text-[14px] leading-normal font-medium text-[#212830]";
  const small = "font-meta text-[10px] leading-[1.4] font-medium text-[#27313b]/40";

  return (
    <div className="footer relative bg-primary">
      {/* Figma 29:3483 (desktop) / 29:4000 (mobile) */}
      <div className="mx-auto flex max-w-[calc(1224px+2*var(--gutter))] flex-col gap-[55px] px-(--gutter) pt-8 pb-12 md:pt-16">
        <div className="flex flex-col gap-6 md:flex-row">
          <div className="md:flex-1">
            <Logo width={217} height={40} className="block h-[41px] w-[223px] text-canvas md:h-10 md:w-[217px]" />
          </div>

          <div className="flex flex-col gap-6 md:flex-1">
            <p className={heading}>{text("footer.info")}</p>
            <div className="flex flex-col items-start gap-1">
              {LINKS.map((link) =>
                link.href ? (
                  <a key={link.key} href={link.href} className={item + " hover:underline"}>
                    {text(link.key)}
                  </a>
                ) : (
                  <span key={link.key} className={item}>
                    {text(link.key)}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="flex flex-col gap-6 md:flex-1">
            <p className={heading}>{text("footer.contact")}</p>
            <div className="flex flex-col items-start gap-1">
              <a href={"tel:" + text("footer.phone").replace(/[^+\d]/g, "")} className={item + " hover:underline"} dir="ltr">
                {text("footer.phone")}
              </a>
              <a href={"mailto:" + text("footer.email")} className={item + " hover:underline"}>
                {text("footer.email")}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6 md:flex-1">
            <p className={heading}>{text("footer.find")}</p>
            <div className="flex flex-col gap-2">
              <p className={"m-0 " + item}>{text("footer.address")}</p>
              <p className={"m-0 " + item + " text-[12px] opacity-80"}>{text("footer.hours")}</p>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-between gap-6">
          <p className={"m-0 " + small}>{text("footer.copyright")}</p>
          <p className={"m-0 text-end " + small}>{text("footer.privacy")}</p>
        </div>
      </div>
    </div>
  );
}
