import { useEffect, useMemo, useState } from "react";
import { buildContent, DEFAULT_LANG, LANGS } from "../data/info";
import { I18nContext } from "./context";

const STORAGE_KEY = "lang";

function readSavedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LANGS.includes(saved) ? saved : DEFAULT_LANG;
  } catch {
    // localStorage bisa diblokir browser. Pakai bahasa default.
    return DEFAULT_LANG;
  }
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readSavedLang);
  const c = useMemo(() => buildContent(lang), [lang]);

  useEffect(() => {
    document.documentElement.lang = c.lang;
    document.title = c.htmlTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", c.metaDescription);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Tidak apa-apa kalau pilihan bahasa tidak tersimpan.
    }
  }, [lang, c]);

  const value = useMemo(() => ({ lang, setLang, c }), [lang, c]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
