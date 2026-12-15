import React, { createContext, useContext, useEffect, useState } from "react";

const SUPPORTED = ["en", "de"];

function detectLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (SUPPORTED.includes(saved)) return saved;
  } catch (e) {
    // localStorage can be unavailable (e.g. privacy mode)
  }
  const browser = (navigator.language || "").toLowerCase();
  return browser.startsWith("de") ? "de" : "en";
}

const LanguageContext = createContext({ lang: "en", setLang: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch (e) {
      // ignore
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

function isLocalized(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    "en" in value
  );
}

// t() returns the entry for the current language from values shaped like
// { en: "...", de: "..." } and passes every other value through unchanged.
export function useLang() {
  const { lang, setLang } = useContext(LanguageContext);
  const t = (value) =>
    isLocalized(value) ? (value[lang] != null ? value[lang] : value.en) : value;
  return { lang, setLang, t };
}
