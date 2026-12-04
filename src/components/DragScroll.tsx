"use client";

import { useEffect, useRef, useState } from "react";

// Horizontal scroller: touch and trackpads scroll natively, a mouse can drag it.
// The grab cursor only shows when the content is wider than the box.
export default function DragScroll({ className, children }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moved: false, x: 0, scroll: 0 });
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const check = () => {
      const el = ref.current;
      if (el) setOverflowing(el.scrollWidth > el.clientWidth + 1);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [children]);

  const onPointerDown = (e: any) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || !overflowing) return;
    drag.current = { active: true, moved: false, x: e.clientX, scroll: el.scrollLeft };
  };

  const onPointerMove = (e: any) => {
    const el = ref.current;
    if (!el || !drag.current.active) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.scroll - dx;
  };

  const onPointerUp = () => {
    drag.current.active = false;
  };

  // a drag should not also click the button under the pointer
  const onClickCapture = (e: any) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  return (
    <div
      ref={ref}
      className={
        "overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
        (overflowing ? "cursor-grab select-none active:cursor-grabbing " : "") +
        className
      }
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      onPointerCancel={onPointerUp}
      onClickCapture={onClickCapture}
      onDragStart={(e) => e.preventDefault()}
    >
      {children}
    </div>
  );
}
