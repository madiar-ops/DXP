import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
export type Language = "en" | "ru";
const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (en: string, ru: string) => string;
}>({ language: "en", setLanguage: () => {}, t: (en) => en });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => {
    if (localStorage.getItem("dxp-language") === "ru") setLanguage("ru");
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  function changeLanguage(value: Language) {
    setLanguage(value);
    localStorage.setItem("dxp-language", value);
  }
  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: changeLanguage,
        t: (en, ru) => (language === "ru" ? ru : en),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
export const useLanguage = () => useContext(LanguageContext);
