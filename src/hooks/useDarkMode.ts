import { useState, useEffect } from "react";

const useDarkMode = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("doodle-dark") === "true";
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("doodle-dark", String(isDark));
  }, [isDark]);

  return { isDark, toggle: () => setIsDark((p) => !p) };
};

export default useDarkMode;
