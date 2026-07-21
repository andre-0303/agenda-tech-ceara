import React from "react";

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

export default function Footer() {
  return (
    <footer className="mt-auto">
      <div className="ticket-divider-h max-w-4xl mx-auto" />
      <div className="border-t-2 border-mockup-border/30 bg-mockup-paper dark:bg-mockup-bg py-10 px-4 text-center text-stone-500 dark:text-stone-400">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <a href="https://github.com/andre-0303/agenda-tech-ceara" target="_blank" rel="noopener noreferrer" className="hover:text-mockup-teal transition-colors">
              GitHub do Projeto
            </a>
            <a href="https://github.com/andre-0303/agenda-tech-ceara/blob/main/docs/CONTRIBUINDO.md" target="_blank" rel="noopener noreferrer" className="hover:text-mockup-teal transition-colors">
              Como Contribuir
            </a>
            <a href="https://github.com/andre-0303/agenda-tech-ceara/issues" target="_blank" rel="noopener noreferrer" className="hover:text-mockup-teal transition-colors">
              Reportar Problema
            </a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 font-mono text-xs">
            <span className="text-stone-400 dark:text-stone-600 uppercase tracking-wider">Feito por</span>
            <a
              href="https://github.com/andre-0303"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-semibold text-stone-700 dark:text-stone-300 hover:text-mockup-orange transition-colors"
            >
              <GithubIcon size={14} />
              andre-0303
            </a>
            <span className="text-stone-300 dark:text-stone-700">&</span>
            <a
              href="https://github.com/Marcossousadev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-semibold text-stone-700 dark:text-stone-300 hover:text-mockup-orange transition-colors"
            >
              <GithubIcon size={14} />
              Marcossousadev
            </a>
          </div>

          <div className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            © 2026 Agenda Tech Ceará. Mantido de forma colaborativa pela comunidade local.
          </div>
        </div>
      </div>
    </footer>
  );
}
