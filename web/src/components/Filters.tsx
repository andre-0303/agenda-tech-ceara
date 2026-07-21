import React from "react";
import { Search, MapPin, SlidersHorizontal, RotateCcw } from "lucide-react";
import type { TipoEvento } from "../types";

interface FiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedType: "all" | TipoEvento;
  setSelectedType: (type: "all" | TipoEvento) => void;
  selectedCity: "all" | string;
  setSelectedCity: (city: "all" | string) => void;
  availableCities: string[];
  onReset: () => void;
  isFiltered: boolean;
}

export const Filters: React.FC<FiltersProps> = ({
  searchQuery,
  setSearchQuery,
  selectedType,
  setSelectedType,
  selectedCity,
  setSelectedCity,
  availableCities,
  onReset,
  isFiltered,
}) => {
  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl p-6 shadow-md flex flex-col gap-6 animate-fade-in [animation-delay:0.2s]">
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1.2fr] gap-4 items-center">
        <div className="relative flex items-center">
          <Search size={18} className="absolute left-4 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Buscar eventos por nome, comunidade..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-3 pl-12 pr-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-ceara-orange/20 focus:border-ceara-orange transition-all duration-200"
            aria-label="Buscar eventos"
          />
        </div>

        <div className="relative flex items-center">
          <MapPin size={18} className="absolute left-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full py-3 pl-12 pr-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-100 text-sm cursor-pointer appearance-none focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-ceara-orange/20 focus:border-ceara-orange transition-all duration-200"
            aria-label="Filtrar por cidade"
          >
            <option value="all">Todas as Cidades</option>
            {availableCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-1">
            <SlidersHorizontal size={14} className="text-slate-400" />
            Modalidade:
          </span>
          <button
            onClick={() => setSelectedType("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 cursor-pointer ${
              selectedType === "all" ? "!bg-ceara-orange/10 !border-ceara-orange/30 !text-ceara-orange font-bold" : ""
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setSelectedType("presencial")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 cursor-pointer ${
              selectedType === "presencial" ? "!bg-ceara-orange/10 !border-ceara-orange/30 !text-ceara-orange font-bold" : ""
            }`}
          >
            Presencial
          </button>
          <button
            onClick={() => setSelectedType("online")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 cursor-pointer ${
              selectedType === "online" ? "!bg-ceara-orange/10 !border-ceara-orange/30 !text-ceara-orange font-bold" : ""
            }`}
          >
            Online
          </button>
          <button
            onClick={() => setSelectedType("híbrido")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 cursor-pointer ${
              selectedType === "híbrido" ? "!bg-ceara-orange/10 !border-ceara-orange/30 !text-ceara-orange font-bold" : ""
            }`}
          >
            Híbrido
          </button>
        </div>
      </div>

      {isFiltered && (
        <div className="flex justify-end">
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-px active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <RotateCcw size={14} />
            Limpar filtros
          </button>
        </div>
      )}
    </section>
  );
};
