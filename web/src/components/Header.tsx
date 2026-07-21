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
    // Check local storage or prefers-color-scheme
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
      root.classList.add("dark-theme");
      root.classList.remove("light-theme");
    } else {
      root.classList.add("light-theme");
      root.classList.remove("dark-theme");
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
      <header className="nav-container">
        <div className="nav-content">
          <a href="/" className="logo-group">
            <img src={Logo} alt="Logo" className="logo-img" />
            <span>Agenda Tech Ceará</span>
          </a>
          <div className="nav-actions">
            <a
              href="https://github.com/andre-0303/agenda-tech-ceara"
              target="_blank"
              rel="noopener noreferrer"
              className="theme-toggle-btn"
              title="Ver repositório no GitHub"
              aria-label="GitHub Repository"
            >
              <GithubIcon size={20} />
            </a>
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              title={`Alternar para modo ${theme === "dark" ? "claro" : "escuro"}`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge fade-in">Comunidade Ceará</div>
          <h1 className="hero-title fade-in" style={{ animationDelay: "0.1s" }}>
            Agenda colaborativa de <span>eventos tech</span> do Ceará
          </h1>
          <p className="hero-description fade-in" style={{ animationDelay: "0.2s" }}>
            Lista viva de meetups, comunidades, workshops e conferências mantida 100% via issues no GitHub. Sem burocracia, feito por devs para devs.
          </p>
          <div className="hero-ctas fade-in" style={{ animationDelay: "0.3s" }}>
            <button onClick={scrollToHowItWorks} className="btn-primary">
              <Plus size={18} />
              Quero cadastrar um evento
            </button>
            <a
              href="https://github.com/andre-0303/agenda-tech-ceara"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <GithubIcon size={18} />
              Ver no GitHub
            </a>
          </div>

          <div className="stats-bar fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="stat-item">
              <div className="stat-value">
                <Calendar size={24} className="meta-icon" style={{ color: "var(--accent-primary)", marginBottom: "4px" }} />
                <span>{totalEvents}</span>
              </div>
              <div className="stat-label">Eventos Listados</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">
                <MapPin size={24} className="meta-icon" style={{ color: "var(--accent-blue)", marginBottom: "4px" }} />
                <span>{totalCities}</span>
              </div>
              <div className="stat-label">Cidades Atendidas</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">
                <Users size={24} className="meta-icon" style={{ color: "var(--accent-secondary)", marginBottom: "4px" }} />
                <span>{totalCommunities}</span>
              </div>
              <div className="stat-label">Comunidades Ativas</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
