import { useState, useMemo } from "react";
import { Header } from "./components/Header";
import { Filters } from "./components/Filters";
import { EventCard } from "./components/EventCard";
import { HowItWorks } from "./components/HowItWorks";
import type { Database, Evento, EventoTba, TipoEvento } from "./types";
import { CalendarOff } from "lucide-react";

import databaseJson from "../../src/db/database.json";

const database = databaseJson as Database;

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

  const allScheduledEvents = useMemo(() => {
    const list: Array<{ event: Evento; year: number; month: string }> = [];
    database.eventos.forEach((anoObj) => {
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

  const allTbaEvents = useMemo(() => {
    return database.tba || [];
  }, []);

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

  const isFiltered = searchQuery !== "" || selectedType !== "all" || selectedCity !== "all";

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

  const filteredTbaEvents = useMemo(() => {
    return allTbaEvents.filter(matchesFilters);
  }, [allTbaEvents, searchQuery, selectedType, selectedCity]);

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
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <Header
        totalEvents={stats.totalEvents}
        totalCities={stats.totalCities}
        totalCommunities={stats.totalCommunities}
      />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-12 flex-1">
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
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl text-slate-500 gap-4 w-full animate-fade-in">
            <CalendarOff size={48} className="text-slate-400 dark:text-slate-600" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Nenhum evento encontrado</h3>
            <p className="text-sm max-w-md">
              Tente ajustar sua busca ou limpar os filtros para ver outros eventos tech do Ceará.
            </p>
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-gradient-to-r from-ceara-orange to-ceara-amber text-white shadow-glow hover:shadow-glow-hover transition-all duration-200 cursor-pointer"
            >
              Ver todos os eventos
            </button>
          </div>
        ) : (
          <section className="flex flex-col gap-10">
            {filteredGroupedEvents.map((anoObj) => (
              <div key={anoObj.ano} className="flex flex-col gap-8">
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-4 after:content-[''] after:flex-1 after:h-px after:bg-slate-200 dark:after:bg-slate-800 pb-2">
                  {anoObj.ano}
                </h2>
                {anoObj.meses.map((mesObj) => (
                  <div key={mesObj.mes} className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-6">
                    <h3 className="text-xl font-bold text-ceara-orange capitalize md:sticky md:top-24 h-fit pt-2">
                      {mesObj.mes}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
              <div className="bg-gradient-to-br from-ceara-orange/5 to-ceara-amber/5 border border-dashed border-ceara-orange/40 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 animate-fade-in">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">A Anunciar (TBA)</h3>
                  <span className="bg-ceara-orange/10 text-ceara-orange border border-ceara-orange/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Sem data confirmada
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900 py-12 px-4 mt-auto text-center text-slate-600 dark:text-slate-400">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
          <div className="font-extrabold text-lg bg-gradient-to-r from-ceara-orange to-ceara-amber bg-clip-text text-transparent">
            Agenda Tech Ceará
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm">
            <a href="https://github.com/andre-0303/agenda-tech-ceara" target="_blank" rel="noopener noreferrer" className="hover:text-ceara-orange transition-colors">
              GitHub do Projeto
            </a>
            <a href="https://github.com/andre-0303/agenda-tech-ceara/blob/main/docs/CONTRIBUINDO.md" target="_blank" rel="noopener noreferrer" className="hover:text-ceara-orange transition-colors">
              Como Contribuir
            </a>
            <a href="https://github.com/andre-0303/agenda-tech-ceara/issues" target="_blank" rel="noopener noreferrer" className="hover:text-ceara-orange transition-colors">
              Reportar Problema
            </a>
          </div>
          <div className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            © {new Date().getFullYear()} Agenda Tech Ceará. Mantido de forma colaborativa pela comunidade local.
          </div>
        </div>
      </footer>
    </div>
  );
}
