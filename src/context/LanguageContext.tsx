import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  getPortfolioTranslations,
  PortfolioLanguage,
  PortfolioTranslationBundle,
  togglePortfolioLanguage,
} from "../data/portfolioData";

interface LanguageContextValue {
  language: PortfolioLanguage;
  setLanguage: (lang: PortfolioLanguage) => void;
  toggleLanguage: () => void;
  t: PortfolioTranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: getPortfolioTranslations("en"),
});

export const LanguageProvider = ({ children }: PropsWithChildren) => {
  const [language, setLanguage] = useState<PortfolioLanguage>("en");

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      document.documentElement.setAttribute("data-lang", language);
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => togglePortfolioLanguage(prev));
  };

  const t = getPortfolioTranslations(language);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
