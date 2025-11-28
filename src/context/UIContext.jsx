// FILE: murekk-panel-frontend/src/context/UIContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

// Desteklenen diller
const languages = {
  tr: {
    welcome: "Hoş geldin Başkan 👋",
    subtitle: "Tüm işletmelerini bu panelden yönetebilirsin.",
    plan: "Murekk Pro"
  },
  en: {
    welcome: "Welcome Boss 👋",
    subtitle: "You can manage all your businesses from this panel.",
    plan: "Murekk Pro"
  },
};

const UIContext = createContext();
export const useUI = () => useContext(UIContext);

export const UIProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");       // "dark" | "light"
  const [lang, setLang] = useState("tr");           // "tr" | "en"
  const [clock, setClock] = useState("");

  // Canlı saat
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(
        now.toLocaleDateString("tr-TR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }) +
          " • " +
          now.toLocaleTimeString("tr-TR", {
            hour: "2-digit",
            minute: "2-digit",
          })
      );
    };

    tick();
    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, []);

  const value = {
    theme,
    setTheme,
    lang,
    setLang,
    t: languages[lang], // aktif dil sözlüğü
    clock,
  };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
};
