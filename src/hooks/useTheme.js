import { useEffect, useState } from "react";

const THEME_KEY = "suswin-theme";

// index.html has already picked the theme: the saved choice, or light.
function getInitialTheme() {
  return document.documentElement.dataset.theme || "light";
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(THEME_KEY, next);
    setTheme(next);
  };

  return { theme, toggleTheme };
}
