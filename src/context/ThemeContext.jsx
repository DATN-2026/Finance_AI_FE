// File: src/context/ThemeContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

const getEffectiveDark = (theme) => {
  if (theme === "dark") return true;
  if (theme === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const getThemeKey = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.id) {
      return `app-theme-${user.id}`;
    }
  } catch (e) {
    // ignore
    console.log(e);
  }
  return "app-theme";
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem(getThemeKey()) || "system");
  const [forcedTheme, setForcedTheme] = useState(null);

  useEffect(() => {
    const handleAuthChange = () => {
      const savedTheme = localStorage.getItem(getThemeKey()) || "system";
      setTheme(savedTheme);
    };
    window.addEventListener("auth-change", handleAuthChange);
    return () => window.removeEventListener("auth-change", handleAuthChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      if (forcedTheme) {
        root.classList.toggle("dark", forcedTheme === "dark");
        return;
      }
      root.classList.toggle("dark", getEffectiveDark(theme));
    };
    apply();
    
    if (!forcedTheme) {
      localStorage.setItem(getThemeKey(), theme);
    }

    // Listen for OS changes when in system mode
    if (theme === "system" && !forcedTheme) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = () => apply();
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }
  }, [theme, forcedTheme]);

  return <ThemeContext.Provider value={{ theme, setTheme, setForcedTheme }}>{children}</ThemeContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
