export type TipoEvento = "presencial" | "online" | "híbrido";

export interface Evento {
  nome: string;
  url: string;
  tipo: TipoEvento;
  cidade?: string;
  comunidade?: string;
  data: string[];
}

export interface EventoTba {
  nome: string;
  url: string;
  tipo: TipoEvento;
  cidade?: string;
  comunidade?: string;
}

export interface Mes {
  mes: string;
  arquivado: boolean;
  eventos: Evento[];
}

export interface Ano {
  ano: number;
  arquivado: boolean;
  meses: Mes[];
}

export interface Database {
  eventos: Ano[];
  tba: EventoTba[];
}
