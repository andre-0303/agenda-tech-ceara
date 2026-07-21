import React from "react";

interface HeroProps {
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

export const Hero: React.FC<HeroProps> = ({
  totalEvents,
  totalCities,
  totalCommunities,
}) => {
  const scrollToHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("contribuidor");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-8 border-b-2 border-mockup-border/40 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        {/* Left Column: Title and Subtitle */}
        <div>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-mockup-teal font-semibold mb-2">
            Ceará · Brasil
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-stone-900 dark:text-white tracking-tight leading-[1.05]">
            Agenda Tech <span className="italic text-mockup-orange">Ceará</span>
          </h1>
          <p className="text-base text-stone-600 dark:text-stone-400 mt-3 max-w-md">
            Agenda colaborativa e open-source de eventos tech do Ceará.
          </p>
        </div>

        {/* Right Column: CTA Button and Stats Line */}
        <div className="flex flex-col items-stretch md:items-end gap-3 w-full md:w-auto">
          <button
            onClick={scrollToHowItWorks}
            className="bg-mockup-orange hover:bg-mockup-orange-hover text-white font-bold px-8 py-3 rounded-lg border-2 border-mockup-border shadow-stamp text-sm text-center transition-all cursor-pointer active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            Cadastrar Evento
          </button>
            <a
            target="_blank"
            href="https://github.com/andre-0303/agenda-tech-ceara"
            className="bg-[#161B22] flex items-center justify-center gap-2 hover:bg-mockup-teal-hover lg:hidden text-white font-bold px-8 py-3
            rounded-lg text-sm text-center transition-all cursor-pointer border-2 border-mockup-border shadow-stamp active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
           <GithubIcon size={18} /> Github
          </a>

          <div className="font-mono text-xs text-stone-500 dark:text-stone-400 text-left md:text-right tracking-tight">
            <span className="font-bold text-stone-900 dark:text-white">{totalEvents}</span> eventos ·{" "}
            <span className="font-bold text-stone-900 dark:text-white">{totalCities}</span> {totalCities === 1 ? "cidade" : "cidades"} ·{" "}
            <span className="font-bold text-mockup-teal">{totalCommunities}</span> comunidades
          </div>
        </div>
      </div>

      {/* Modality Selection Bar */}
      <div className="mt-8 pt-6 border-t-2 border-dashed border-mockup-border/50 flex flex-col sm:flex-row items-center gap-4">
        <p className="text-sm font-medium text-stone-600 dark:text-stone-400 shrink-0">
          Selecione a modalidade para cadastrar seu evento agora:
        </p>
        <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
          <a
            href="https://github.com/andre-0303/agenda-tech-ceara/issues/new?template=01-criar-evento-presencial.yml"
            target="_blank"
            rel="noopener noreferrer"
            id="btn-cadastrar-presencial"
            className="flex items-center gap-2 bg-mockup-orange hover:bg-mockup-orange-hover text-white font-bold text-sm px-5 py-2.5 rounded-lg border-2 border-mockup-border transition-all cursor-pointer shadow-stamp-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            <span className="text-lg leading-none">+</span>
            Evento Presencial
          </a>
          <a
            href="https://github.com/andre-0303/agenda-tech-ceara/issues/new?template=02-criar-evento-hibrido.yml"
            target="_blank"
            rel="noopener noreferrer"
            id="btn-cadastrar-hibrido"
            className="flex items-center gap-2 bg-stone-100 dark:bg-[#1a1d29] hover:bg-stone-200 dark:hover:bg-[#21253a] border-2 border-stone-300 dark:border-mockup-border/80 text-stone-800 dark:text-stone-200 font-semibold text-sm px-5 py-2.5 rounded-lg transition-all cursor-pointer"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            Evento Híbrido
          </a>
          <a
            href="https://github.com/andre-0303/agenda-tech-ceara/issues/new?template=03-criar-evento-online.yml"
            target="_blank"
            rel="noopener noreferrer"
            id="btn-cadastrar-online"
            className="flex items-center gap-2 bg-stone-100 dark:bg-[#1a1d29] hover:bg-stone-200 dark:hover:bg-[#21253a] border-2 border-stone-300 dark:border-mockup-border/80 text-stone-800 dark:text-stone-200 font-semibold text-sm px-5 py-2.5 rounded-lg transition-all cursor-pointer"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1.5 8.5C5.5 4 10.2 2 12 2s6.5 2 10.5 6.5M5 12c1.9-2.7 4.2-4 7-4s5.1 1.3 7 4M8.5 15.5C9.7 14 10.8 13 12 13s2.3 1 3.5 2.5M12 19h.01" />
            </svg>
            Evento Online
          </a>
        </div>
      </div>
    </section>
  );
};
