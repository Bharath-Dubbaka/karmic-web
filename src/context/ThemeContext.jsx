import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const useTheme = () => {
   const context = useContext(ThemeContext);
   if (!context) {
      throw new Error("useTheme must be used within a ThemeProvider");
   }
   return context;
};

export const ThemeProvider = ({ children }) => {
   const [isDark, setIsDark] = useState(false); // Start with light mode

   const toggleTheme = () => {
      setIsDark((prev) => !prev);
   };

   useEffect(() => {
      if (isDark) {
         document.documentElement.classList.add("dark");
      } else {
         document.documentElement.classList.remove("dark");
      }
   }, [isDark]);

   return (
      <ThemeContext.Provider value={{ isDark, toggleTheme }}>
         <div className={isDark ? "dark" : ""}>{children}</div>
      </ThemeContext.Provider>
   );
};

export default ThemeProvider;
