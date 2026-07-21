import React from "react";
import { MapPin, Users, ExternalLink, Globe } from "lucide-react";
import type { Evento, EventoTba } from "../types";

interface EventCardProps {
  evento: Evento | EventoTba;
  mesNome?: string;
}

export const EventCard: React.FC<EventCardProps> = ({ evento, mesNome }) => {
  const isTba = !("data" in evento) || !evento.data || evento.data.length === 0;
  const dias = !isTba ? (evento as Evento).data : [];

  // Format multiple days compactly: consecutive → range ("8–10"), non-consecutive → separated by "/"
  const formatDays = (days: string[]): string => {
    if (days.length === 0) return "";
    if (days.length === 1) return days[0];

    const nums = days.map(Number);
    const isConsecutive = nums.every((n, i) => i === 0 || n === nums[i - 1] + 1);

    if (isConsecutive) {
      return `${nums[0]}–${nums[nums.length - 1]}`;
    }
    return nums.join("/");
  };

  const formattedDays = formatDays(dias);
  const isMultiDay = dias.length > 1;

  const getMonthAbbrev = (mes?: string) => {
    if (!mes) return "TBA";
    const abbrevMap: { [key: string]: string } = {
      janeiro: "JAN",
      fevereiro: "FEV",
      marco: "MAR",
      abril: "ABR",
      maio: "MAI",
      junho: "JUN",
      julho: "JUL",
      agosto: "AGO",
      setembro: "SET",
      outubro: "OUT",
      novembro: "NOV",
      dezembro: "DEZ",
    };
    return abbrevMap[mes.toLowerCase()] || mes.substring(0, 3).toUpperCase();
  };

  const abbrev = getMonthAbbrev(mesNome);

  return (
    <article className="ticket-notch bg-mockup-paper/90 dark:bg-mockup-surface/90 border-2 border-mockup-border/70 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-stamp-sm hover:-translate-y-0.5 hover:shadow-stamp transition-all duration-200 animate-fade-in">
      <div className="flex items-center gap-4 flex-1">
        {/* Left Date Box */}
        <div className="relative flex items-center gap-4 shrink-0">
          <div className="bg-stone-100 dark:bg-[#1a1d29] border-2 border-stone-200 dark:border-stone-800/80 rounded-lg w-20 min-h-16 sm:min-h-20 px-2 py-2 flex flex-col items-center justify-center shrink-0">
            <span
              className={`font-mono font-bold text-stone-900 dark:text-white leading-tight text-center ${
                isTba
                  ? "text-xs"
                  : isMultiDay
                  ? "text-base sm:text-lg"
                  : "text-2xl sm:text-3xl"
              }`}
            >
              {isTba ? "TBA" : formattedDays}
            </span>
            <span className="text-[10px] font-bold text-stone-500 dark:text-stone-400 uppercase mt-1 tracking-wider">
              {isTba ? "A definir" : abbrev}
            </span>
          </div>
          <div className="ticket-divider self-stretch hidden sm:block" />
        </div>

        {/* Center Info */}
        <div className="flex flex-col gap-2 flex-1">
          <h3 className="font-display text-lg sm:text-xl font-medium text-stone-900 dark:text-white leading-snug">
            {evento.nome}
          </h3>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            {evento.comunidade && (
              <div className="bg-amber-500/10 dark:bg-mockup-orange-badge-bg border border-amber-500/20 dark:border-mockup-orange/30 text-amber-700 dark:text-mockup-orange px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                <Users size={13} className="shrink-0" />
                <span>Organizado por: <strong>{evento.comunidade}</strong></span>
              </div>
            )}

            {evento.tipo !== "online" && evento.cidade && (
              <div className="flex items-center gap-1 text-stone-500 dark:text-stone-400">
                <MapPin size={13} className="shrink-0" />
                <span>{evento.cidade}</span>
              </div>
            )}

            {evento.tipo === "online" && (
              <div className="flex items-center gap-1 text-mockup-teal">
                <Globe size={13} className="shrink-0" />
                <span>Online</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Action Button */}
      <div className="flex justify-end sm:justify-center">
        <a
          href={evento.url}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-stone-100 dark:bg-[#191c28] border-2 border-stone-300 dark:border-stone-700/80 hover:border-mockup-teal hover:text-mockup-teal dark:hover:bg-[#202434] text-stone-800 dark:text-stone-200 font-semibold text-sm px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition-all shrink-0 cursor-pointer"
          aria-label={`Inscrever-se no evento ${evento.nome}`}
        >
          <span>Inscrever-se</span>
          <ExternalLink size={13} />
        </a>
      </div>
    </article>
  );
};
