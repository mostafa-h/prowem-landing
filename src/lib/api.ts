"use client";

import axios from "axios";
import { useEffect, useState } from "react";

// texts per locale, one request per locale for the whole page: every section that calls
// useContent with the same locale shares the same request and answer
const requests: any = {};

function loadTexts(locale: string) {
  if (!requests[locale]) {
    requests[locale] = axios.get("/api/content?locale=" + locale).then(
      (res) => {
        console.log("content loaded", res.data);
        return res.data.data[locale];
      },
      (err) => {
        // not kept, so the next section asks again
        delete requests[locale];
        throw err;
      }
    );
  }
  return requests[locale];
}

// loads the texts of the page from the api
// fallbackLocale (optional): texts missing in locale are taken from this locale
export function useContent(locale: string, fallbackLocale?: string) {
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    if (fallbackLocale && fallbackLocale != locale) {
      Promise.all([loadTexts(fallbackLocale), loadTexts(locale)]).then(([fallback, texts]) => {
        setContent({ ...fallback, ...texts });
      });
    } else {
      loadTexts(locale).then((texts: any) => {
        setContent(texts);
      });
    }
  }, []);

  return content;
}

export function t(content: any, key: string) {
  if (content[key]) {
    return content[key];
  }
  return key;
}
