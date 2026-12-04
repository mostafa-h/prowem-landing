"use client";

import axios from "axios";
import { useEffect, useState } from "react";

// loads the texts of the page from the api
// fallbackLocale (optional): texts missing in locale are taken from this locale
export function useContent(locale: string, fallbackLocale?: string) {
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    // t= is to avoid the browser cache
    axios.get("/api/content?locale=" + locale + "&t=" + Date.now()).then((res) => {
      console.log("content loaded", res.data);
      if (fallbackLocale) {
        setContent({ ...res.data.data[fallbackLocale], ...res.data.data[locale] });
      } else {
        setContent(res.data.data[locale]);
      }
    });
  }, []);

  return content;
}

export function t(content: any, key: string) {
  if (content[key]) {
    return content[key];
  }
  return key;
}
