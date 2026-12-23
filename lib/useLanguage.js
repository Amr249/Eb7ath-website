"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "eb7ath-lang";

// Remembered between pages, so moving around in English never starts in Arabic.
let current = "ar";

function storedLang() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem("baheth-lang");
  } catch {
    return null;
  }
}

export function useLanguage() {
  const [lang, setLangState] = useState(() => current);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      const stored = storedLang();
      if ((stored === "ar" || stored === "en") && stored !== lang) {
        setLangState(stored);
        return;
      }
    }
    current = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.classList.remove("lang-wait");
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next = prev === "en" ? "ar" : "en";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return {
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    langClass: lang === "ar" ? "lang-ar" : "",
    langLabel: lang === "en" ? "العربية" : "English",
    toggleLang,
  };
}
