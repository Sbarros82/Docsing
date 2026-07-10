"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  DashboardLocale,
  createDashboardT,
  detectDashboardLocale,
  saveDashboardLocale,
} from "@/lib/i18n/dashboard-i18n";

interface LocaleContextValue {
  locale: DashboardLocale;
  setLocale: (locale: DashboardLocale) => void;
  t: (key: string, fallback?: string) => string;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  t: (key) => key,
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<DashboardLocale>("en");

  useEffect(() => {
    setLocaleState(detectDashboardLocale());
  }, []);

  const setLocale = useCallback((next: DashboardLocale) => {
    saveDashboardLocale(next);
    setLocaleState(next);
  }, []);

  const t = useCallback(
    (key: string, fallback?: string) => createDashboardT(locale)(key, fallback),
    [locale],
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
