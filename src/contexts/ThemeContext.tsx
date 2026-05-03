import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";

export type StylePref = "doodle" | "aura";
export type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  style: StylePref;
  mode: ThemeMode;
  hasChosen: boolean;
  setStyle: (s: StylePref) => void;
  setMode: (m: ThemeMode) => void;
  setBoth: (s: StylePref, m: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STYLE_KEY = "dashboard-style";
const MODE_KEY = "dashboard-mode";
const CHOSEN_KEY = "dashboard-theme-chosen";

const applyToDom = (style: StylePref, mode: ThemeMode) => {
  const root = document.documentElement;
  root.setAttribute("data-style", style);
  if (mode === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [style, setStyleState] = useState<StylePref>(() => (localStorage.getItem(STYLE_KEY) as StylePref) || "aura");
  const [mode, setModeState] = useState<ThemeMode>(() => (localStorage.getItem(MODE_KEY) as ThemeMode) || "dark");
  const [hasChosen, setHasChosen] = useState<boolean>(() => localStorage.getItem(CHOSEN_KEY) === "true");

  useEffect(() => {
    applyToDom(style, mode);
  }, [style, mode]);

  const setStyle = useCallback((s: StylePref) => {
    setStyleState(s);
    localStorage.setItem(STYLE_KEY, s);
    localStorage.setItem(CHOSEN_KEY, "true");
    setHasChosen(true);
  }, []);

  const setMode = useCallback((m: ThemeMode) => {
    setModeState(m);
    localStorage.setItem(MODE_KEY, m);
    localStorage.setItem(CHOSEN_KEY, "true");
    setHasChosen(true);
  }, []);

  const setBoth = useCallback((s: StylePref, m: ThemeMode) => {
    setStyleState(s);
    setModeState(m);
    localStorage.setItem(STYLE_KEY, s);
    localStorage.setItem(MODE_KEY, m);
    localStorage.setItem(CHOSEN_KEY, "true");
    setHasChosen(true);
  }, []);

  return (
    <ThemeContext.Provider value={{ style, mode, hasChosen, setStyle, setMode, setBoth }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
