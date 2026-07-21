import React, { useEffect, useState } from "react";
import { Sun, Moon, Calendar, MapPin, Users, Plus } from "lucide-react";
import Logo from "../assets/logo.png";
interface HeaderProps {
  totalEvents: number;
  totalCities: number;
  totalCommunities: number;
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

export const Header: React.FC<HeaderProps> = ({
  totalEvents,
  totalCities,
  totalCommunities,
}) => {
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

  const scrollToHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("contribuidor");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="sticky top-0 py-4 z-50 bg-white/70 dark:bg-slate-950/75 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 font-extrabold text-xl bg-gradient-to-r from-ceara-orange to-ceara-amber bg-clip-text text-transparent hover:opacity-90">
            <img src={Logo} alt="Logo" className=" h-14 w-14 md:w-16 md:h-16 object-contain" />
            <span>Agenda Tech Ceará</span>
          </a>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/andre-0303/agenda-tech-ceara"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg cursor-pointer flex items-center justify-center border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-px transition-all duration-200"
              title="Ver repositório no GitHub"
              aria-label="GitHub Repository"
            >
              <GithubIcon size={20} />
            </a>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg cursor-pointer flex items-center justify-center border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-px transition-all duration-200"
              title={`Alternar para modo ${theme === "dark" ? "claro" : "escuro"}`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      <section className="relative py-20 px-4 text-center overflow-hidden bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-ceara-orange/5 via-transparent to-transparent">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6 relative z-10">
          <div className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-ceara-orange/10 text-ceara-orange border border-ceara-orange/20 animate-fade-in">
            Comunidade Ceará
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl leading-tight animate-fade-in [animation-delay:0.1s]">
            Agenda colaborativa de <span className="bg-gradient-to-r from-ceara-orange to-ceara-amber bg-clip-text text-transparent">eventos tech</span> do Ceará
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed animate-fade-in [animation-delay:0.2s]">
            Lista viva de meetups, comunidades, workshops e conferências mantida 100% via issues no GitHub. Sem burocracia, feito por devs para devs.
          </p>
          <div className="flex flex-wrap gap-4 justify-center animate-fade-in [animation-delay:0.3s]">
            <button onClick={scrollToHowItWorks} className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-ceara-orange to-ceara-amber text-white shadow-glow hover:shadow-glow-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer">
              <Plus size={18} />
              Quero cadastrar um evento
            </button>
            <a
              href="https://github.com/andre-0303/agenda-tech-ceara"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              <GithubIcon size={18} />
              Ver no GitHub
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 max-w-3xl w-full mx-auto mt-12 bg-white/70 dark:bg-slate-900/70 backdrop-blur border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 shadow-md animate-fade-in [animation-delay:0.4s]">
            <div className="flex flex-col items-center text-center">
              <div className="text-3xl font-extrabold flex items-center justify-center gap-2 text-slate-900 dark:text-white">
                <Calendar size={24} className="text-ceara-orange" />
                <span>{totalEvents}</span>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Eventos Listados</div>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="text-3xl font-extrabold flex items-center justify-center gap-2 text-slate-900 dark:text-white">
                <MapPin size={24} className="text-ceara-blue" />
                <span>{totalCities}</span>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Cidades Atendidas</div>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="text-3xl font-extrabold flex items-center justify-center gap-2 text-slate-900 dark:text-white">
                <Users size={24} className="text-ceara-amber" />
                <span>{totalCommunities}</span>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Comunidades Ativas</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
