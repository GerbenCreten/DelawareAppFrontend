import React, { createContext, useContext, useState, useEffect } from "react";

const GlobalContext = createContext(undefined);
const STORAGE_KEY = 'selectedSite';

export const GlobalProvider = ({ children }) => {
  const [globalVar, setGlobalVar] = useState(() => {
    // Initialize state from localStorage
    const storedSite = localStorage.getItem(STORAGE_KEY);
    return storedSite ? JSON.parse(storedSite) : null;
  });

  // Update localStorage when globalVar changes
  useEffect(() => {
    if (globalVar) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(globalVar));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [globalVar]);

  return (
    <GlobalContext.Provider value={{ globalVar, setGlobalVar }}>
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
