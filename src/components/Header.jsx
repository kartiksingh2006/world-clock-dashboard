import React from "react";
import { Globe, Moon, Sun } from "lucide-react";

function Header({ darkMode, setDarkMode }) {
  return (
    <header className="header">

      <div className="brand">

        <div className="brand-icon">
          <Globe size={28} />
        </div>

        <div>
          <h1>World Clock</h1>
          <p>Real-Time Global Dashboard</p>
        </div>

      </div>

      <button
        className="theme-button"
        onClick={() => setDarkMode(!darkMode)}
        title="Toggle theme"
      >
        {darkMode ? <Sun size={21} /> : <Moon size={21} />}
      </button>

    </header>
  );
}

export default Header;