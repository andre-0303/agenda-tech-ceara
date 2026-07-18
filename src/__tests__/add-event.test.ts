import { describe, expect, it } from "vitest";

import { inserirEvento } from "../add-event.js";
import type { Database } from "../schema.js";

const databaseVazio: Database = { eventos: [], tba: [] };

describe("inserirEvento", () => {
  it("cria ano e mes quando database esta vazio", () => {
    const resultado = inserirEvento(databaseVazio, {
      ano: 2026,
      mes: "julho",
      evento: {
        nome: "CaririJS Meetup",
        data: ["17"],
        url: "https://example.com",
        cidade: "Juazeiro do Norte",
        tipo: "presencial",
      },
    });

    expect(resultado.eventos).toHaveLength(1);
    expect(resultado.eventos[0]?.ano).toBe(2026);
    expect(resultado.eventos[0]?.meses[0]?.mes).toBe("julho");
    expect(resultado.eventos[0]?.meses[0]?.eventos[0]?.nome).toBe(
      "CaririJS Meetup",
    );
  });

  it("mantem meses em ordem de calendario ao inserir fora de ordem", () => {
    const comDezembro = inserirEvento(databaseVazio, {
      ano: 2026,
      mes: "dezembro",
      evento: {
        nome: "Evento Dezembro",
        data: ["1"],
        url: "https://example.com/dez",
        cidade: "Fortaleza",
        tipo: "presencial",
      },
    });

    const resultado = inserirEvento(comDezembro, {
      ano: 2026,
      mes: "marco",
      evento: {
        nome: "Evento Marco",
        data: ["1"],
        url: "https://example.com/mar",
        cidade: "Fortaleza",
        tipo: "presencial",
      },
    });

    const meses = resultado.eventos[0]?.meses.map((mes) => mes.mes);
    expect(meses).toEqual(["marco", "dezembro"]);
  });

  it("mantem eventos do mesmo mes ordenados por data", () => {
    const primeiro = inserirEvento(databaseVazio, {
      ano: 2026,
      mes: "outubro",
      evento: {
        nome: "Evento dia 20",
        data: ["20"],
        url: "https://example.com/20",
        cidade: "Fortaleza",
        tipo: "presencial",
      },
    });

    const resultado = inserirEvento(primeiro, {
      ano: 2026,
      mes: "outubro",
      evento: {
        nome: "Evento dia 8",
        data: ["8"],
        url: "https://example.com/8",
        cidade: "Fortaleza",
        tipo: "presencial",
      },
    });

    const nomes = resultado.eventos[0]?.meses[0]?.eventos.map(
      (evento) => evento.nome,
    );
    expect(nomes).toEqual(["Evento dia 8", "Evento dia 20"]);
  });

  it("insere ano em ordem crescente quando ano ja existe outro maior", () => {
    const com2027 = inserirEvento(databaseVazio, {
      ano: 2027,
      mes: "janeiro",
      evento: {
        nome: "Evento 2027",
        data: ["1"],
        url: "https://example.com/2027",
        cidade: "Fortaleza",
        tipo: "presencial",
      },
    });

    const resultado = inserirEvento(com2027, {
      ano: 2026,
      mes: "janeiro",
      evento: {
        nome: "Evento 2026",
        data: ["1"],
        url: "https://example.com/2026",
        cidade: "Fortaleza",
        tipo: "presencial",
      },
    });

    expect(resultado.eventos.map((ano) => ano.ano)).toEqual([2026, 2027]);
  });

  it("insere evento TBA na lista tba", () => {
    const resultado = inserirEvento(databaseVazio, {
      tba: true,
      evento: {
        nome: "Evento sem data",
        url: "https://example.com/tba",
        tipo: "online",
      },
    });

    expect(resultado.tba).toHaveLength(1);
    expect(resultado.tba[0]?.nome).toBe("Evento sem data");
  });

  it("nao muta o database original", () => {
    inserirEvento(databaseVazio, {
      ano: 2026,
      mes: "julho",
      evento: {
        nome: "Evento",
        data: ["1"],
        url: "https://example.com",
        cidade: "Fortaleza",
        tipo: "presencial",
      },
    });

    expect(databaseVazio.eventos).toHaveLength(0);
  });
});
