import { Moon, Sun } from "lucide-react";
import { useLayoutEffect, useState } from "react";

export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return window.localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    try {
      window.localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    } catch {
      // The theme remains usable when storage is unavailable.
    }
  }, [isDarkMode]);

  return (
    <button
      type="button"
      className="icon-button"
      aria-label="Dark mode"
      aria-pressed={isDarkMode}
      onClick={() => setIsDarkMode((dark) => !dark)}
    >
      {isDarkMode ? (
        <Sun size={20} aria-hidden="true" />
      ) : (
        <Moon size={20} aria-hidden="true" />
      )}
    </button>
  );
};
