// FILE: src/context/LanguageContext.jsx

import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("tr");

  const toggleLang = () => setLang((l) => (l === "tr" ? "en" : "tr"));

  const t = (tr, en) => (lang === "tr" ? tr : en);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
