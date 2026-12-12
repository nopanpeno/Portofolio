import { createContext, useContext } from "react";

export const I18nContext = createContext(null);

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n harus dipakai di dalam LanguageProvider");
  return ctx;
}
