// FILE: src/components/UserBar.jsx

import "./UserBar.css";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useEffect, useState } from "react";

export default function UserBar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLang();

  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const formatted =
        now.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-US") +
        " • " +
        now.toLocaleTimeString(lang === "tr" ? "tr-TR" : "en-US");
      setTime(formatted);
    };

    tick();
    const int = setInterval(tick, 1000);
    return () => clearInterval(int);
  }, [lang]);

  return (
    <div className="userbar">
      <div className="userbar-left">
        <h2>{t("Kontrol Paneli", "Dashboard")}</h2>
      </div>

      <div className="userbar-right">
        <span className="clock">{time}</span>

        <button className="lang-btn" onClick={toggleLang}>
          {lang === "tr" ? "🇹🇷" : "🇬🇧"}
        </button>

        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "🌞"}
        </button>

        <div className="user-photo">
          <img src="https://i.pravatar.cc/40" alt="user" />
        </div>
      </div>
    </div>
  );
}
