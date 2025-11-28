// FILE: murekk-panel-frontend/src/context/SecurityContext.jsx

import { createContext, useContext, useState, useEffect } from "react";

const SecurityContext = createContext();

export function SecurityProvider({ children }) {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(() => {
    const saved = localStorage.getItem("twoFactorEnabled");
    return saved === "true";
  });

  const [twoFactorMethod, setTwoFactorMethod] = useState(() => {
    return localStorage.getItem("twoFactorMethod") || "email";
  });

  useEffect(() => {
    localStorage.setItem("twoFactorEnabled", twoFactorEnabled ? "true" : "false");
  }, [twoFactorEnabled]);

  useEffect(() => {
    localStorage.setItem("twoFactorMethod", twoFactorMethod);
  }, [twoFactorMethod]);

  function enableTwoFactor(method = "email") {
    setTwoFactorEnabled(true);
    setTwoFactorMethod(method);
  }

  function disableTwoFactor() {
    setTwoFactorEnabled(false);
  }

  return (
    <SecurityContext.Provider
      value={{
        twoFactorEnabled,
        twoFactorMethod,
        enableTwoFactor,
        disableTwoFactor,
      }}
    >
      {children}
    </SecurityContext.Provider>
  );
}

export function useSecurity() {
  return useContext(SecurityContext);
}
