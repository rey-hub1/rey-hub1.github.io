import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";
import { ThemeAnimationType, useModeAnimation } from "react-theme-switch-animation";

export default function ThemeToggle({ className = "" }) {
  const { theme, setTheme } = useTheme();

  const { ref, toggleSwitchTheme } = useModeAnimation({
    animationType: ThemeAnimationType.BLUR_CIRCLE,
    isDarkMode: theme === "dark",
    onDarkModeChange: (isDark) => {
      setTheme(isDark ? "dark" : "light");
    }
  });

  return (
    <button
      ref={ref}
      type="button"
      onClick={toggleSwitchTheme}
      aria-label="Toggle theme"
      className={`cursor-target group relative flex h-9 w-9 items-center justify-center rounded-none border-2 border-line text-ink transition-all duration-100 hover:border-accent hover:text-accent shadow-[2px_2px_0_0_currentColor] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none ${className}`}
    >
      {theme === "dark" ? (
        <FiSun className="h-4 w-4" />
      ) : (
        <FiMoon className="h-4 w-4" />
      )}
    </button>
  );
}
