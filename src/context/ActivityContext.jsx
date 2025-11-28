// FILE: murekk-panel-frontend/src/context/ActivityContext.jsx

import { createContext, useContext, useState } from "react";

const ActivityContext = createContext();

export function ActivityProvider({ children }) {
  const [activityList, setActivityList] = useState([
    { text: "Sisteme giriş yapıldı", time: "2 dk önce" },
    { text: "Profil bilgileri düzenlendi", time: "10 dk önce" },
  ]);

  function addActivity(text) {
    const entry = {
      text,
      time: new Date().toLocaleString(),
    };

    setActivityList((prev) => [entry, ...prev].slice(0, 10)); // sadece son 10 işleme izin ver
  }

  return (
    <ActivityContext.Provider value={{ activityList, addActivity }}>
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  return useContext(ActivityContext);
}
