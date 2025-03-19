import React, { createContext, useContext, useState, useEffect } from "react";

const GlobalContext = createContext(undefined);
const STORAGE_KEY = 'selectedSite';

export const GlobalProvider = ({ children }) => {
  // Initialize state from localStorage; expects an object with at least { id, name }
  const [globalSite, setGlobalSite] = useState(() => {
    const storedSite = localStorage.getItem(STORAGE_KEY);
    return storedSite ? JSON.parse(storedSite) : null;
  });

  // Update localStorage whenever globalSite changes
  useEffect(() => {
    if (globalSite) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(globalSite));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [globalSite]);

  return (
    <GlobalContext.Provider value={{ site: globalSite, setSite: setGlobalSite }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobal must be used within a GlobalProvider');
  }
  return context;
};
