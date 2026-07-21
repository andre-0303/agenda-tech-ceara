import React, { useEffect, useState } from "react";
import { Sun, Moon, Search } from "lucide-react";
import Logo from "../assets/logo.png";
interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const GithubIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Header: React.FC<HeaderProps> = ({ searchQuery, setSearchQuery }) => {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return systemPrefersDark ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 py-3 bg-mockup-paper/90 dark:bg-mockup-bg/90 backdrop-blur-md border-b-2 border-mockup-border/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand logo */}
        <a href="/" className="flex items-center gap-2.5 font-bold text-base text-stone-900 dark:text-white shrink-0 hover:opacity-90">
           <img src={Logo} className="h-12 w-12" alt="logo" />
          <span className="font-display text-xl italic tracking-tight">
            Agenda Tech <span className="text-mockup-orange not-italic font-semibold">Ceará</span>
          </span>
        </a>

        {/* Middle: Integrated Search Bar */}
        <div className="relative flex-1 max-w-md hidden sm:flex items-center">
          <Search size={15} className="absolute left-3 text-stone-400 dark:text-stone-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Buscar eventos, comunidades..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-2 pl-9 pr-4 bg-stone-100 dark:bg-mockup-surface border-2 placeholder:text-base text-base border-stone-200 dark:border-mockup-border rounded-lg text-stone-900 dark:text-stone-200 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-mockup-teal focus:border-mockup-teal transition-all"
            aria-label="Buscar eventos"
          />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4 text-xs font-medium text-stone-600 dark:text-stone-300">
          <a
            href="#comunidades"
            onClick={scrollToSection("comunidades")}
            className="hover:text-mockup-teal text-base transition-colors hidden md:block"
          >
            Comunidades
          </a>
          <a
            href="https://github.com/andre-0303/agenda-tech-ceara/blob/main/docs/CONTRIBUINDO.md"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-mockup-teal text-base transition-colors hidden md:block"
          >
            Contribuir
          </a>

          <a
            href="https://github.com/andre-0303/agenda-tech-ceara"
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-600 hidden md:block dark:text-stone-300 hover:text-mockup-teal transition-colors p-2"
            title="GitHub"
            aria-label="GitHub Repository"
          >
            <GithubIcon size={18} />
          </a>

          {/* Theme Switcher Pill */}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 p-1 bg-stone-100 dark:bg-mockup-surface border-2 border-stone-200 dark:border-mockup-border rounded-full cursor-pointer hover:border-stone-300 dark:hover:border-stone-700 transition-all"
            title={`Alternar tema`}
            aria-label="Toggle theme"
          >
            <span className={`p-2 rounded-full transition-colors ${theme === "dark" ? "bg-stone-800 text-mockup-orange" : "text-stone-400"}`}>
              <Moon size={15} />
            </span>
            <span className={`p-2 rounded-full transition-colors ${theme === "light" ? "bg-mockup-orange text-white" : "text-stone-400"}`}>
              <Sun size={15} />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
