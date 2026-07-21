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
    <section className="filter-section fade-in" style={{ animationDelay: "0.2s" }}>
      <div className="filter-grid">
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar eventos por nome, comunidade..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
            aria-label="Buscar eventos"
          />
        </div>

        <div className="select-wrapper">
          <MapPin size={18} className="select-icon" />
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="select-input"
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

        <div className="modality-filters">
          <span className="filter-label">
            <SlidersHorizontal size={14} style={{ marginRight: "4px", verticalAlign: "middle" }} />
            Modalidade:
          </span>
          <button
            onClick={() => setSelectedType("all")}
            className={`modality-chip ${selectedType === "all" ? "active" : ""}`}
          >
            Todos
          </button>
          <button
            onClick={() => setSelectedType("presencial")}
            className={`modality-chip ${selectedType === "presencial" ? "active" : ""}`}
          >
            Presencial
          </button>
          <button
            onClick={() => setSelectedType("online")}
            className={`modality-chip ${selectedType === "online" ? "active" : ""}`}
          >
            Online
          </button>
          <button
            onClick={() => setSelectedType("híbrido")}
            className={`modality-chip ${selectedType === "híbrido" ? "active" : ""}`}
          >
            Híbrido
          </button>
        </div>
      </div>

      {isFiltered && (
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={onReset}
            className="btn-secondary"
            style={{ padding: "0.4rem 1rem", fontSize: "0.85rem", borderRadius: "var(--radius-sm)" }}
          >
            <RotateCcw size={14} />
            Limpar filtros
          </button>
        </div>
      )}
    </section>
  );
};
