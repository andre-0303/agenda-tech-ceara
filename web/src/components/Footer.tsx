export default function Footer(){
    return (
        <footer className="border-t border-slate-200 dark:border-mockup-border/80 bg-white dark:bg-mockup-bg py-10 px-4 mt-auto text-center text-slate-500 dark:text-slate-400">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-3">
          <div className="flex flex-wrap justify-center gap-6 text-sm sm:text-sm font-medium">
            <a href="https://github.com/andre-0303/agenda-tech-ceara" target="_blank" rel="noopener noreferrer" className="hover:text-mockup-orange transition-colors">
              GitHub do Projeto
            </a>
            <a href="https://github.com/andre-0303/agenda-tech-ceara/blob/main/docs/CONTRIBUINDO.md" target="_blank" rel="noopener noreferrer" className="hover:text-mockup-orange transition-colors">
              Como Contribuir
            </a>
            <a href="https://github.com/andre-0303/agenda-tech-ceara/issues" target="_blank" rel="noopener noreferrer" className="hover:text-mockup-orange transition-colors">
              Reportar Problema
            </a>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            © 2026 Agenda Tech Ceará. Mantido de forma colaborativa pela comunidade local.
          </div>
        </div>
      </footer>
    );
}