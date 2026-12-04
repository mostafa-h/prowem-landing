"use client";

import { useEffect } from "react";

// keeps <html lang dir> right after a client-side navigation (next/link): the root layout sets
// them on a page load only, and is not rendered again when moving between pages in the browser
export default function HtmlLang({ lang, dir }: any) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);
  return null;
}
