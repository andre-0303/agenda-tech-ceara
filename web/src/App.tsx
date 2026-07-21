import { useState, useMemo, useEffect, useRef } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Filters } from "./components/Filters";
import { EventCard } from "./components/EventCard";
import { Communities } from "./components/Communities";
import { HowItWorks } from "./components/HowItWorks";
import { Pagination } from "./components/Pagination";
import type { Database, Evento, EventoTba, TipoEvento } from "./types";
import { CalendarOff } from "lucide-react";

import databaseJson from "../../src/db/database.json";
import Footer from "./components/Footer";

const database = databaseJson as Database;

const EVENTS_PER_PAGE = 10;

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | TipoEvento>("all");
  const [selectedCity, setSelectedCity] = useState<"all" | string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const eventsSectionRef = useRef<HTMLElement>(null);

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

  const filteredFlatEvents = useMemo(() => {
    const flat: Array<{ ano: number; mes: string; evento: Evento }> = [];
    filteredGroupedEvents.forEach((anoObj) => {
      anoObj.meses.forEach((mesObj) => {
        mesObj.eventos.forEach((evento) => {
          flat.push({ ano: anoObj.ano, mes: mesObj.mes, evento });
        });
      });
    });
    return flat;
  }, [filteredGroupedEvents]);

  const totalPages = Math.max(1, Math.ceil(filteredFlatEvents.length / EVENTS_PER_PAGE));

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedType, selectedCity]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const paginatedGroupedEvents = useMemo(() => {
    const start = (currentPage - 1) * EVENTS_PER_PAGE;
    const pageItems = filteredFlatEvents.slice(start, start + EVENTS_PER_PAGE);

    const result: Array<{ ano: number; meses: Array<{ mes: string; eventos: Evento[] }> }> = [];
    pageItems.forEach(({ ano, mes, evento }) => {
      let anoGroup = result[result.length - 1];
      if (!anoGroup || anoGroup.ano !== ano) {
        anoGroup = { ano, meses: [] };
        result.push(anoGroup);
      }
      let mesGroup = anoGroup.meses[anoGroup.meses.length - 1];
      if (!mesGroup || mesGroup.mes !== mes) {
        mesGroup = { mes, eventos: [] };
        anoGroup.meses.push(mesGroup);
      }
      mesGroup.eventos.push(evento);
    });
    return result;
  }, [filteredFlatEvents, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    eventsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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

  const capitalizeFirst = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <div className="min-h-screen flex flex-col text-stone-900 dark:text-stone-100 font-sans transition-colors duration-300">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-6 flex-1">
        <Hero
          totalEvents={stats.totalEvents}
          totalCities={stats.totalCities}
          totalCommunities={stats.totalCommunities}
        />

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
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-mockup-paper/80 dark:bg-mockup-surface/80 border-2 border-dashed border-stone-300 dark:border-mockup-border rounded-lg text-stone-500 gap-4 w-full animate-fade-in my-6">
            <CalendarOff size={48} className="text-stone-400 dark:text-stone-600" />
            <h3 className="font-display text-xl font-medium text-stone-900 dark:text-white">Nenhum evento encontrado</h3>
            <p className="text-sm max-w-md">
              Tente ajustar sua busca ou limpar os filtros para ver outros eventos tech do Ceará.
            </p>
            <button
              onClick={handleResetFilters}
              className="bg-mockup-orange hover:bg-mockup-orange-hover text-white font-bold px-6 py-2.5 rounded-lg border-2 border-mockup-border shadow-stamp-sm text-xs transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            >
              Ver todos os eventos
            </button>
          </div>
        ) : (
          <section ref={eventsSectionRef} className="flex flex-col gap-8 my-4 scroll-mt-4">
            {paginatedGroupedEvents.map((anoObj) => (
              <div key={anoObj.ano} className="flex flex-col gap-8">
                <div className="flex items-center gap-3">
                  <span className="font-display italic text-2xl text-mockup-orange/70">{anoObj.ano}</span>
                  <div className="ticket-divider-h flex-1" />
                </div>
                {anoObj.meses.map((mesObj) => (
                  <div key={mesObj.mes} className="flex flex-col gap-3">
                    <h2 className="font-display text-lg font-medium text-stone-900 dark:text-white">
                      {capitalizeFirst(mesObj.mes)}
                    </h2>
                    <div className="flex flex-col gap-3.5">
                      {mesObj.eventos.map((evento, index) => (
                        <EventCard
                          key={`${evento.nome}-${index}`}
                          evento={evento}
                          mesNome={mesObj.mes}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}

            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />

            {filteredTbaEvents.length > 0 && (
              <div className="flex flex-col gap-3 my-4">
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-lg font-medium text-stone-900 dark:text-white">A Anunciar (TBA)</h2>
                  <span className="bg-mockup-teal/10 text-mockup-teal border border-mockup-teal/30 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider font-mono">
                    Sem data confirmada
                  </span>
                </div>
                <div className="flex flex-col gap-3.5">
                  {filteredTbaEvents.map((evento, index) => (
                    <EventCard key={`tba-${evento.nome}-${index}`} evento={evento} />
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        <Communities />

        <HowItWorks />
      </main>

      <Footer/>
    </div>
  );
}
