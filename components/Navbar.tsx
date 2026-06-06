"use client";

import { useTheme } from "next-themes";

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
<nav className="sticky top-0 z-50 bg-white/40 backdrop-blur-md shadow-sm">      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-black dark:text-white">
          Gouthami
        </h1>

        <div className="flex items-center gap-8">

          <a href="#about" className="hover:text-blue-600">
            About
          </a>

          <a href="#skills" className="hover:text-blue-600">
            Skills
          </a>

          <a href="#projects" className="hover:text-blue-600">
            Projects
          </a>

          <a href="#experience" className="hover:text-blue-600">
            Experience
          </a>

          <a href="#education">Education</a>

          <a href="#contact" className="hover:text-blue-600">
            Contact
          </a>

          <button
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            className="px-4 py-2 border rounded-lg"
          >
            Toggle
          </button>

        </div>
      </div>
    </nav>
  );
}