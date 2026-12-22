"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type CmsTheme = "light" | "dark";

interface CmsThemeContextValue {
  theme: CmsTheme;
  toggleTheme: () => void;
}

const STORAGE_KEY = "nirbhaya-cms-theme";

const CmsThemeContext = createContext<CmsThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
});

export function CmsThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<CmsTheme>("light");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        // Sync persisted preference on mount without SSR hydration mismatch.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTheme(saved);
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: CmsTheme = prev === "light" ? "dark" : "light";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors.
      }
      return next;
    });
  }, []);

  return (
    <CmsThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        className="cms-neu-root min-h-screen flex flex-col"
        data-cms-theme={theme}
      >
        {children}
      </div>
    </CmsThemeContext.Provider>
  );
}

export function useCmsTheme() {
  return useContext(CmsThemeContext);
}
