import enDashboard from "@/locales/en/dashboard.json";
import ptBRDashboard from "@/locales/pt-BR/dashboard.json";

export type DashboardLocale = "en" | "pt-BR";

const STORAGE_KEY = "papermark-dashboard-locale";

const translations: Record<DashboardLocale, typeof enDashboard> = {
  en: enDashboard,
  "pt-BR": ptBRDashboard,
};

/** Detect the best locale from browser or localStorage. */
export function detectDashboardLocale(): DashboardLocale {
  if (typeof window === "undefined") return "en";

  // 1. Explicit user preference stored in localStorage
  const stored = localStorage.getItem(STORAGE_KEY) as DashboardLocale | null;
  if (stored && stored in translations) return stored;

  // 2. Browser language
  const lang = navigator.language ?? "en";
  if (lang.startsWith("pt")) return "pt-BR";

  return "en";
}

export function saveDashboardLocale(locale: DashboardLocale) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, locale);
  }
}

type DeepRecord = Record<string, unknown>;

/** Resolve a dot-separated key like "nav.dashboard" from a nested object. */
function resolve(obj: DeepRecord, key: string): string {
  return key.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object") {
      return (acc as DeepRecord)[part];
    }
    return undefined;
  }, obj) as string ?? key;
}

export function createDashboardT(locale: DashboardLocale) {
  const dict = translations[locale] as unknown as DeepRecord;
  return (key: string, fallback?: string): string => {
    const result = resolve(dict, key);
    if (typeof result === "string") return result;
    return fallback ?? key;
  };
}
