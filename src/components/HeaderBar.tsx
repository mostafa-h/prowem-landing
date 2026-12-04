"use client";

import { useEffect, useState } from "react";

// the fixed header bar: background is 10% at the top of the page and 90% once the page is scrolled.
// Only the bar is a client component; the header content stays server-rendered and comes in as children.
export default function HeaderBar({ children }: any) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="header"
      className={
        "fixed inset-x-0 top-0 z-50 backdrop-blur-[5px] transition-colors duration-300 " +
        (scrolled ? "bg-canvas/90" : "bg-canvas/10")
      }
    >
      {children}
    </header>
  );
}
