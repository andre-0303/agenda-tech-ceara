import { useState, useMemo } from "react";
import { Header } from "./components/Header";
import { Filters } from "./components/Filters";
import { EventCard } from "./components/EventCard";
import { HowItWorks } from "./components/HowItWorks";
import type { Database, Evento, EventoTba, TipoEvento } from "./types";
import { CalendarOff } from "lucide-react";

// Import database.json directly
import databaseJson from "../../src/db/database.json";

const database = databaseJson as Database;

// Helper to abbreviate month names for the date badges
const getMesAbreviado = (mes: string): string => {
  const mesesMap: { [key: string]: string } = {
    janeiro: "Jan",
    fevereiro: "Fev",
    marco: "Mar",
    abril: "Abr",
    maio: "Mai",
    junho: "Jun",
    julho: "Jul",
    agosto: "Ago",
    setembro: "Set",
    outubro: "Out",
    novembro: "Nov",
    dezembro: "Dez",
  };
  return mesesMap[mes.toLowerCase()] || mes.substring(0, 3);
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | TipoEvento>("all");
  const [selectedCity, setSelectedCity] = useState<"all" | string>("all");

  // Flat list of all scheduled events with their year and month context
  const allScheduledEvents = useMemo(() => {
    const list: Array<{ event: Evento; year: number; month: string }> = [];
    database.eventos.forEach((anoObj) => {
      // Don't skip archived years in the interface, we want to show all events!
      // But we can separate them or show them sorted.
      anoObj.meses.forEach((mesObj) => {
        mesObj.eventos.forEach((evento) => {
          list.push({
            event: evento,
            year: anoObj.ano,
            month: mesObj.mes,
          });
        });
      });
    });
    return list;
  }, []);

  // List of all TBA events
  const allTbaEvents = useMemo(() => {
    return database.tba || [];
  }, []);

  // Compute stats based on ALL data
  const stats = useMemo(() => {
    const cities = new Set<string>();
    const communities = new Set<string>();
    let eventCount = 0;

    allScheduledEvents.forEach(({ event }) => {
      eventCount++;
      if (event.cidade) cities.add(event.cidade);
      if (event.comunidade) communities.add(event.comunidade);
    });

    allTbaEvents.forEach((event) => {
      if (event.cidade) cities.add(event.cidade);
      if (event.comunidade) communities.add(event.comunidade);
    });

    return {
      totalEvents: eventCount + allTbaEvents.length,
      totalCities: cities.size,
      totalCommunities: communities.size,
    };
  }, [allScheduledEvents, allTbaEvents]);

  // Extract all unique cities for the dropdown
  const availableCities = useMemo(() => {
    const citiesSet = new Set<string>();
    allScheduledEvents.forEach(({ event }) => {
      if (event.cidade) citiesSet.add(event.cidade);
    });
    allTbaEvents.forEach((event) => {
      if (event.cidade) citiesSet.add(event.cidade);
    });
    return Array.from(citiesSet).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [allScheduledEvents, allTbaEvents]);

  // Check if any filter is active
  const isFiltered = searchQuery !== "" || selectedType !== "all" || selectedCity !== "all";

  // Filter function for events
  const matchesFilters = (event: Evento | EventoTba) => {
    const matchesSearch =
      searchQuery === "" ||
      event.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (event.comunidade && event.comunidade.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = selectedType === "all" || event.tipo === selectedType;

    const matchesCity =
      selectedCity === "all" ||
      (event.cidade && event.cidade.toLowerCase() === selectedCity.toLowerCase());

    return matchesSearch && matchesType && matchesCity;
  };

  // Filtered scheduled events grouped by year and month
  const filteredGroupedEvents = useMemo(() => {
    const result: Array<{
      ano: number;
      meses: Array<{
        mes: string;
        eventos: Evento[];
      }>;
    }> = [];

    database.eventos.forEach((anoObj) => {
      const filteredMonths: Array<{ mes: string; eventos: Evento[] }> = [];

      anoObj.meses.forEach((mesObj) => {
        const matching = mesObj.eventos.filter(matchesFilters);
        if (matching.length > 0) {
          filteredMonths.push({
            mes: mesObj.mes,
            eventos: matching,
          });
        }
      });

      if (filteredMonths.length > 0) {
        result.push({
          ano: anoObj.ano,
          meses: filteredMonths,
        });
      }
    });

    return result;
  }, [searchQuery, selectedType, selectedCity]);

  // Filtered TBA events
  const filteredTbaEvents = useMemo(() => {
    return allTbaEvents.filter(matchesFilters);
  }, [allTbaEvents, searchQuery, selectedType, selectedCity]);

  // Total matching events count
  const matchingCount = useMemo(() => {
    let count = 0;
    filteredGroupedEvents.forEach((ano) => {
      ano.meses.forEach((mes) => {
        count += mes.eventos.length;
      });
    });
    return count + filteredTbaEvents.length;
  }, [filteredGroupedEvents, filteredTbaEvents]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedType("all");
    setSelectedCity("all");
  };

  return (
    <>
      <Header
        totalEvents={stats.totalEvents}
        totalCities={stats.totalCities}
        totalCommunities={stats.totalCommunities}
      />

      <main className="main-container">
        <Filters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedCity={selectedCity}
          setSelectedCity={setSelectedCity}
          availableCities={availableCities}
          onReset={handleResetFilters}
          isFiltered={isFiltered}
        />

        {matchingCount === 0 ? (
          <div className="empty-state fade-in">
            <CalendarOff size={48} className="empty-icon" />
            <h3 className="empty-title">Nenhum evento encontrado</h3>
            <p>
              Tente ajustar sua busca ou limpar os filtros para ver outros eventos tech do Ceará.
            </p>
            <button onClick={handleResetFilters} className="btn-primary">
              Ver todos os eventos
            </button>
          </div>
        ) : (
          <section className="timeline-section">
            {filteredGroupedEvents.map((anoObj) => (
              <div key={anoObj.ano} className="year-group">
                <h2 className="year-header">{anoObj.ano}</h2>
                {anoObj.meses.map((mesObj) => (
                  <div key={mesObj.mes} className="month-group">
                    <h3 className="month-header">{mesObj.mes}</h3>
                    <div className="events-list">
                      {mesObj.eventos.map((evento, index) => (
                        <EventCard
                          key={`${evento.nome}-${index}`}
                          evento={evento}
                          mesAbreviado={getMesAbreviado(mesObj.mes)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}

            {filteredTbaEvents.length > 0 && (
              <div className="tba-section fade-in">
                <div className="tba-header">
                  <h3 className="tba-title">A Anunciar (TBA)</h3>
                  <span className="tba-badge">Sem data confirmada</span>
                </div>
                <div className="events-list">
                  {filteredTbaEvents.map((evento, index) => (
                    <EventCard key={`tba-${evento.nome}-${index}`} evento={evento} />
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        <HowItWorks />
      </main>

      <footer className="footer-container">
        <div className="footer-content">
          <div className="footer-logo">Agenda Tech Ceará</div>
          <div className="footer-links">
            <a href="https://github.com/andre-0303/agenda-tech-ceara" target="_blank" rel="noopener noreferrer">
              GitHub do Projeto
            </a>
            <a href="https://github.com/andre-0303/agenda-tech-ceara/blob/main/docs/CONTRIBUINDO.md" target="_blank" rel="noopener noreferrer">
              Como Contribuir
            </a>
            <a href="https://github.com/andre-0303/agenda-tech-ceara/issues" target="_blank" rel="noopener noreferrer">
              Reportar Problema
            </a>
          </div>
          <div className="footer-credit">
            © {new Date().getFullYear()} Agenda Tech Ceará. Mantido de forma colaborativa pela comunidade local.
          </div>
        </div>
      </footer>
    </>
  );
}
