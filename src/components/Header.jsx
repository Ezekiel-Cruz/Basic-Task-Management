import { useState, useEffect } from "react";
import { HiSun, HiMoon } from "react-icons/hi";

export default function Header() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    // Get theme from localStorage or default to 'dark'
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    console.log("Switching theme from", theme, "to", newTheme); // Debug log
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <header className="navbar bg-base-100 shadow-md border-b border-base-300">
      {/* Empty left section for centering */}
      <div className="navbar-start">
        <div className="w-12"></div> {/* Spacer to balance the right side */}
      </div>

      {/* Centered Title */}
      <div className="navbar-center">
        <h1 className="text-xl font-bold">📋 Task Manager</h1>
      </div>

      {/* Theme Toggle in Right Corner */}
      <div className="navbar-end">
        <div className="flex items-center gap-2">
          <span className="text-xs opacity-70">{theme}</span>
          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle hover:bg-base-200"
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? (
              <HiMoon className="w-5 h-5" />
            ) : (
              <HiSun className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
