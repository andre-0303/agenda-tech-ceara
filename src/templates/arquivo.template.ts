import type { Ano } from "../schema.js";

function renderEvento(evento: Ano["meses"][number]["eventos"][number]): string {
  const dias = evento.data.join(", ");
  const local = evento.cidade ? ` — ${evento.cidade}` : "";

  return `- **${evento.nome}** (dia ${dias}, ${evento.tipo}${local}): ${evento.url}`;
}

export function renderArquivoAno(ano: Ano): string {
  const secoes = ano.meses.map((mes) => {
    const eventos = mes.eventos.map(renderEvento).join("\n");

    return `## ${mes.mes}\n\n${eventos}`;
  });

  return `# Eventos arquivados — ${ano.ano}\n\n${secoes.join("\n\n")}\n`;
}
