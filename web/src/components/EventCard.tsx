import React from "react";
import { MapPin, Users, ExternalLink, Globe } from "lucide-react";
import type { Evento, EventoTba } from "../types";

interface EventCardProps {
  evento: Evento | EventoTba;
  mesAbreviado?: string;
}

export const EventCard: React.FC<EventCardProps> = ({ evento, mesAbreviado }) => {
  const isTba = !("data" in evento) || !evento.data || evento.data.length === 0;
  const dias = !isTba ? (evento as Evento).data : [];
  const formattedDays = dias.join(", ");

  const getBadgeStyle = (tipo: string) => {
    switch (tipo) {
      case "presencial":
        return "px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-ceara-orange/10 text-ceara-orange border border-ceara-orange/20";
      case "online":
        return "px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-ceara-blue/10 text-ceara-blue border border-ceara-blue/20";
      case "híbrido":
        return "px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-ceara-amber/10 text-ceara-amber border border-ceara-amber/20";
      default:
        return "px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700";
    }
  };

  return (
    <article className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4 relative overflow-hidden group border-t-2 border-t-transparent hover:border-t-ceara-orange animate-fade-in">
      <div className="flex justify-between items-start gap-2">
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-lg p-2 text-center min-w-[55px] flex flex-col justify-center items-center">
          <div className={`font-extrabold text-slate-900 dark:text-white leading-none ${isTba ? "text-xs" : "text-base"}`}>
            {isTba ? "TBA" : formattedDays}
          </div>
          <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mt-0.5 tracking-wider">
            {isTba ? "A definir" : mesAbreviado || "Dia"}
          </div>
        </div>
        <span className={getBadgeStyle(evento.tipo)}>{evento.tipo}</span>
      </div>

      <div className="flex flex-col gap-2 flex-1">
        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-ceara-orange transition-colors duration-200">
          {evento.nome}
        </h3>

        <div className="flex flex-col gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          {evento.tipo !== "online" && evento.cidade && (
            <div className="flex items-center gap-1.5">
              <MapPin size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
              <span>{evento.cidade}</span>
            </div>
          )}

          {evento.tipo === "online" && (
            <div className="flex items-center gap-1.5">
              <Globe size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
              <span>Evento Online</span>
            </div>
          )}

          {evento.comunidade && (
            <div className="flex items-center gap-1.5">
              <Users size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
              <span>Organizado por: <strong className="font-semibold text-slate-700 dark:text-slate-300">{evento.comunidade}</strong></span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800/80">
        <a
          href={evento.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs group-hover:bg-gradient-to-r group-hover:from-ceara-orange group-hover:to-ceara-amber group-hover:text-white group-hover:border-transparent transition-all duration-200 shadow-sm"
          aria-label={`Ver detalhes e se inscrever no evento ${evento.nome}`}
        >
          <span>Inscrever-se</span>
          <ExternalLink size={13} />
        </a>
      </div>
    </article>
  );
};
