import React from "react";
import { MapPin, Users, ExternalLink, Globe } from "lucide-react";
import type { Evento, EventoTba } from "../types";

interface EventCardProps {
  evento: Evento | EventoTba;
  mesAbreviado?: string;
}

export const EventCard: React.FC<EventCardProps> = ({ evento, mesAbreviado }) => {
  // Check if it has the "data" property (Evento vs EventoTba)
  const isTba = !("data" in evento) || !evento.data || evento.data.length === 0;
  const dias = !isTba ? (evento as Evento).data : [];

  // Format dates: e.g. ["11", "12"] -> "11, 12" or "11-12"
  const formattedDays = dias.join(", ");

  // Class for modality badge
  const getBadgeClass = (tipo: string) => {
    switch (tipo) {
      case "presencial":
        return "badge badge-presencial";
      case "online":
        return "badge badge-online";
      case "híbrido":
        return "badge badge-hibrido";
      default:
        return "badge";
    }
  };

  return (
    <article className="event-card fade-in">
      <div className="card-header">
        <div className="date-badge">
          <div className="date-day" style={{ fontSize: isTba ? "0.95rem" : "1.25rem", fontWeight: 800 }}>
            {isTba ? "TBA" : formattedDays}
          </div>
          <div className="date-type">{isTba ? "A definir" : mesAbreviado || "Dia"}</div>
        </div>
        <span className={getBadgeClass(evento.tipo)}>{evento.tipo}</span>
      </div>

      <div className="event-info">
        <h3 className="event-title">{evento.nome}</h3>
        
        <div className="event-meta">
          {evento.tipo !== "online" && evento.cidade && (
            <div className="meta-item">
              <MapPin size={15} className="meta-icon" />
              <span>{evento.cidade}</span>
            </div>
          )}
          
          {evento.tipo === "online" && (
            <div className="meta-item">
              <Globe size={15} className="meta-icon" />
              <span>Evento Online</span>
            </div>
          )}

          {evento.comunidade && (
            <div className="meta-item">
              <Users size={15} className="meta-icon" />
              <span>Organizado por: <strong>{evento.comunidade}</strong></span>
            </div>
          )}
        </div>
      </div>

      <div className="event-actions">
        <a
          href={evento.url}
          target="_blank"
          rel="noopener noreferrer"
          className="card-link"
          aria-label={`Ver detalhes e se inscrever no evento ${evento.nome}`}
        >
          <span>Inscrever-se</span>
          <ExternalLink size={14} />
        </a>
      </div>
    </article>
  );
};
