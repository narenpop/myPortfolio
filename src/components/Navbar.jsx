import React from "react";
import { Link } from "react-router-dom";
const Navbar = ({ onToggleTheme, currentTheme }) => {
  return (
    <nav className="flex justify-between items-center p-4 shadow-md bg-white dark:bg-gray-800">
      <h1 className="text-xl font-bold">Naren's Portfolio</h1>
      <Link to="/"><li>Home</li></Link>
      <Link to="/projects"><li>Projects</li></Link>
      <Link to="/about"><li>About</li></Link>
      <Link to="/contact"><li>Contact</li></Link>
      <div>
        <button
          onClick={onToggleTheme}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          {currentTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;