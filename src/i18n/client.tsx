"use client";
import { createContext, useContext } from "react";
import type { Locale } from "./locale";
import { translator, type T } from "./messages";

const Ctx = createContext<{ locale: Locale; t: T }>({ locale: "es", t: translator("es") });

export function I18nProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <Ctx.Provider value={{ locale, t: translator(locale) }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
