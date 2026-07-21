import React from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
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
    <section className="my-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-[2fr_1.5fr_auto] gap-3 items-center w-full">
        {/* Search Input */}
        <div>
          <input
            type="text"
            placeholder="Buscar por nome..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-2.5 placeholder:text-base text-base bg-stone-100 dark:bg-mockup-surface border-2 border-stone-200 dark:border-mockup-border rounded-lg px-4 text-stone-900 dark:text-stone-200 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:border-mockup-teal transition-all"
            aria-label="Buscar por nome"
          />
        </div>

        {/* City Select Dropdown */}
        <div className="relative">
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full bg-stone-100 py-3 text-sm dark:bg-mockup-surface border-2 border-stone-200 dark:border-mockup-border rounded-lg px-4 text-stone-900 dark:text-stone-200 cursor-pointer appearance-none focus:outline-none focus:border-mockup-teal transition-all pr-8"
            aria-label="Filtrar por cidade"
          >
            <option value="all">Todas as Cidades</option>
            {availableCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
        </div>

        {/* Modality Segmented Control */}
        <div className="bg-stone-100 dark:bg-mockup-surface border-2 border-stone-200 dark:border-mockup-border rounded-lg p-1 flex items-center justify-between sm:justify-start gap-1">
          <button
            onClick={() => setSelectedType(selectedType === "presencial" ? "all" : "presencial")}
            className={`px-3 py-2 rounded-md text-sm font-semibold cursor-pointer transition-all ${
              selectedType === "presencial"
                ? "bg-mockup-orange text-white font-bold"
                : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"
            }`}
          >
            Presencial
          </button>
          <button
            onClick={() => setSelectedType(selectedType === "online" ? "all" : "online")}
            className={`px-3 py-2 rounded-md text-sm font-semibold cursor-pointer transition-all ${
              selectedType === "online"
                ? "bg-mockup-orange text-white font-bold"
                : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"
            }`}
          >
            Online
          </button>
          <button
            onClick={() => setSelectedType(selectedType === "híbrido" ? "all" : "híbrido")}
            className={`px-3 py-2 rounded-md text-sm font-semibold cursor-pointer transition-all ${
              selectedType === "híbrido"
                ? "bg-mockup-orange text-white font-bold"
                : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"
            }`}
          >
            Hibrido
          </button>
        </div>
      </div>

      {isFiltered && (
        <div className="flex justify-end mt-2">
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-sm text-stone-500 hover:text-mockup-orange transition-colors cursor-pointer"
          >
            <RotateCcw size={12} />
            <span>Limpar filtros</span>
          </button>
        </div>
      )}
    </section>
  );
};
