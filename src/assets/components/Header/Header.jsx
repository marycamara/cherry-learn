import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../../context/useTheme";

function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="header">
      <div>
        <h1>My Workplace</h1>
        <p>Your personal developer journal</p>
      </div>

      <button
        className="theme-button"
        onClick={toggleTheme}
        aria-label="Toggle color theme"
      >
        {theme === "dark" ? <Sun size={20} /> : <Moon scale={20} />}
      </button>
    </header>
  );
}

export default Header;
