import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import ThemeContext from "./ThemeContext.jsx";
import { isValidTheme } from "@/lib/utils.js";

const DARK_QUERY = "(prefers-color-scheme: dark)";

const subscribeToSystemTheme = (onChange) => {
  const mediaQuery = window.matchMedia(DARK_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
};
const getSystemPrefersDark = () => window.matchMedia(DARK_QUERY).matches;
const getServerSnapshot = () => true;

function readStoredTheme(storageKey, defaultTheme) {
  if (typeof window === "undefined") {
    return isValidTheme(defaultTheme) ? defaultTheme : "system";
  }
  try {
    const stored = window.localStorage.getItem(storageKey);
    if (isValidTheme(stored)) return stored;
  } catch {
    /** Local storage may be unavailable in restricted browser contexts. */
  }
  return isValidTheme(defaultTheme) ? defaultTheme : "system";
}

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  storageKey = "r4-hub-ui-theme",
  ...props
}) {
  const [theme, setThemeState] = useState(() => readStoredTheme(storageKey, defaultTheme));
  const systemPrefersDark = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemPrefersDark,
    getServerSnapshot,
  );

  /** What is actually on screen: "light" or "dark", never "system" */
  const resolvedTheme = theme === "system" ? (systemPrefersDark ? "dark" : "light") : theme;

  /**
   * Applies the selected theme to local state and local storage.
   *
   * The selected value may be "system"; the resolved light/dark
   * value is applied separately by the theme effect.
   */
  const setTheme = useCallback(
    (nextTheme) => {
      if (!isValidTheme(nextTheme)) {
        throw new Error('Invalid theme. Expected "light", "dark", or "system".');
      }
      try {
        window.localStorage.setItem(storageKey, nextTheme);
      } catch {
        /** Theme selection should still work if storage is unavailable. */
      }
      setThemeState(nextTheme);
    },
    [storageKey],
  );

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(resolvedTheme);
  }, [resolvedTheme]);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return (
    <ThemeContext.Provider {...props} value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
