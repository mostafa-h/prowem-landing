"use client";

import { useState } from "react";

// the mobile menu: the toggle button and the panel below the header bar, opened and closed in
// the browser (no page load). The panel's content is rendered on the server and comes in as
// children; tapping a link in it closes the menu (section links then just scroll).
// defaultOpen: open on load (?menu=open)
export default function MobileMenu({ defaultOpen, openLabel, closeLabel, openIcon, closeIcon, children }: any) {
  const [open, setOpen] = useState(!!defaultOpen);

  function onPanelClick(e: any) {
    if (e.target.closest("a")) {
      setOpen(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className="flex size-10 cursor-pointer items-center justify-center border-0 bg-transparent p-0 xl:hidden"
        aria-label={open ? closeLabel : openLabel}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? closeIcon : openIcon}
      </button>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-t border-line bg-canvas/90 backdrop-blur-[5px] xl:hidden" onClick={onPanelClick}>
          {children}
        </div>
      )}
    </>
  );
}
