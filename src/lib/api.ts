"use client";

import axios from "axios";
import { createContext, createElement, useContext, useEffect, useState } from "react";

// texts rendered on the server: the landing page reads them from the database and passes them
// down with ContentProvider, so the sections have their texts in the server HTML (no request,
// no skeleton). Without a provider (or for a locale it doesn't have), useContent loads them
// from the api as before.
const ContentContext = createContext<any>(null);

export function ContentProvider({ texts, children }: any) {
  return createElement(ContentContext.Provider, { value: texts }, children);
}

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
  const serverTexts = useContext(ContentContext);
  let fromServer = null;
  if (serverTexts && serverTexts[locale]) {
    fromServer = fallbackLocale && fallbackLocale != locale ? { ...serverTexts[fallbackLocale], ...serverTexts[locale] } : serverTexts[locale];
  }
  const [content, setContent] = useState<any>(fromServer);

  useEffect(() => {
    if (fromServer) return;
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
