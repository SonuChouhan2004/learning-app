import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [fontSize, setFontSize] = useState(16);

  const toggleTheme = () => setIsDark((prev) => !prev);
  const changeFontSize = (size) => setFontSize(size);

  return (
    <ThemeContext.Provider value={{ isDark, fontSize, toggleTheme, changeFontSize }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
