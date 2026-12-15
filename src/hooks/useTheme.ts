import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "careflow-theme";

const getThemeByTime = (): Theme => {
  const hour = new Date().getHours();
  return hour >= 19 || hour < 6 ? "dark" : "light";
};

const getStoredTheme = (): Theme | null => {
  if (typeof window === "undefined") return null;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "light" || saved === "dark" ? saved : null;
};

const getInitialTheme = (): Theme => getStoredTheme() ?? getThemeByTime();

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
};

export default function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const sync = () => {
      const next = getStoredTheme() ?? getThemeByTime();
      setTheme(next);
      applyTheme(next);
    };

    sync();
    const id = window.setInterval(sync, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const toggleTheme = () => {
    const next: Theme = (getStoredTheme() ?? getThemeByTime()) === "dark" ? "light" : "dark";
    window.localStorage.setItem(STORAGE_KEY, next);
    setTheme(next);
    applyTheme(next);
  };

  return { theme, toggleTheme };
}
