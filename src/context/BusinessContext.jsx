// FILE: murekk-panel-frontend/src/context/BusinessContext.jsx

import { createContext, useContext, useState } from "react";

const BusinessContext = createContext();

export function BusinessProvider({ children }) {
  // Bu liste backend'den gelecek (şimdilik mock)
  const [businessList, setBusinessList] = useState([
    { id: 1, name: "Bella Nova Restoran", package: "premium" },
    { id: 2, name: "Liva Cafe", package: "standard" },
    { id: 3, name: "Kervan Steakhouse", package: "premium" },
  ]);

  const [selectedBusiness, setSelectedBusiness] = useState(businessList[0]);

  return (
    <BusinessContext.Provider
      value={{
        businessList,
        selectedBusiness,
        setSelectedBusiness,
        setBusinessList,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  return useContext(BusinessContext);
}
