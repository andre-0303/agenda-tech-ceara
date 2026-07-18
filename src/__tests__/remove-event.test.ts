import { describe, expect, it } from "vitest";

import { removerEvento } from "../remove-event.js";
import type { Database } from "../schema.js";

const database: Database = {
  eventos: [
    {
      ano: 2026,
      arquivado: false,
      meses: [
        {
          mes: "julho",
          arquivado: false,
          eventos: [
            {
              nome: "CaririJS Meetup",
              data: ["17"],
              url: "https://example.com",
              cidade: "Juazeiro do Norte",
              tipo: "presencial",
            },
            {
              nome: "Outro Evento",
              data: ["20"],
              url: "https://example.com/outro",
              cidade: "Fortaleza",
              tipo: "presencial",
            },
          ],
        },
      ],
    },
  ],
  tba: [
    {
      nome: "Evento TBA",
      url: "https://example.com/tba",
      tipo: "online",
    },
  ],
};

describe("removerEvento", () => {
  it("remove evento por nome (case-insensitive)", () => {
    const resultado = removerEvento(database, "caririjs meetup");

    expect(resultado.removido).toBe(true);
    expect(resultado.database.eventos[0]?.meses[0]?.eventos).toHaveLength(1);
    expect(resultado.database.eventos[0]?.meses[0]?.eventos[0]?.nome).toBe(
      "Outro Evento",
    );
  });

  it("remove mes vazio depois de remover o unico evento do mes", () => {
    const semOutro = removerEvento(database, "Outro Evento").database;
    const resultado = removerEvento(semOutro, "CaririJS Meetup");

    expect(resultado.database.eventos).toHaveLength(0);
  });

  it("remove evento da lista tba", () => {
    const resultado = removerEvento(database, "Evento TBA");

    expect(resultado.removido).toBe(true);
    expect(resultado.database.tba).toHaveLength(0);
  });

  it("retorna removido false quando nome nao existe", () => {
    const resultado = removerEvento(database, "Evento Inexistente");

    expect(resultado.removido).toBe(false);
    expect(resultado.database).toEqual(database);
  });

  it("nao muta o database original", () => {
    removerEvento(database, "CaririJS Meetup");

    expect(database.eventos[0]?.meses[0]?.eventos).toHaveLength(2);
  });
});
