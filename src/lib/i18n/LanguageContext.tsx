import { createContext, useContext, useState, type ReactNode } from "react";
import type { Language } from "../auth/types";

interface LanguageContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const toggle = () => setLang((l) => (l === "en" ? "bn" : "en"));
  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

/** Renders bilingual text inline as "EN / BN" */
export function Bi({ en, bn, separator = " / " }: { en: string; bn: string; separator?: string }) {
  return (
    <>
      {en}
      <span className="text-muted-foreground">{separator}{bn}</span>
    </>
  );
}
