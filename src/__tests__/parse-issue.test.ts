import { describe, expect, it } from "vitest";

import { construirEntradaEvento } from "../parse-issue.js";

describe("construirEntradaEvento", () => {
  it("monta evento presencial a partir do JSON da issue", () => {
    const entrada = construirEntradaEvento(
      {
        nome: "CaririJS Meetup #12",
        url: "https://example.com/evento",
        cidade: "Juazeiro do Norte",
        "cidade-outra": "",
        mes: "Julho",
        dias: "17",
        ano: "2026",
        comunidade: "CaririJS",
      },
      "presencial",
    );

    expect(entrada).toEqual({
      ano: 2026,
      mes: "julho",
      evento: {
        nome: "CaririJS Meetup #12",
        url: "https://example.com/evento",
        tipo: "presencial",
        cidade: "Juazeiro do Norte",
        comunidade: "CaririJS",
        data: ["17"],
      },
    });
  });

  it("usa cidade-outra quando a cidade escolhida foi Outra", () => {
    const entrada = construirEntradaEvento(
      {
        nome: "Evento em Icó",
        url: "https://example.com/ico",
        cidade: "Outra",
        "cidade-outra": "Icó",
        mes: "Agosto",
        dias: "1",
        ano: "2026",
      },
      "presencial",
    );

    if (entrada.tba) {
      throw new Error("esperava evento agendado");
    }

    expect(entrada.evento.cidade).toBe("Icó");
  });

  it("divide multiplos dias separados por virgula e remove espacos", () => {
    const entrada = construirEntradaEvento(
      {
        nome: "Evento de 3 dias",
        url: "https://example.com/3dias",
        cidade: "Fortaleza",
        mes: "Outubro",
        dias: "8, 9, 10",
        ano: "2026",
      },
      "presencial",
    );

    if (entrada.tba) {
      throw new Error("esperava evento agendado");
    }

    expect(entrada.evento.data).toEqual(["8", "9", "10"]);
  });

  it("nao exige cidade para evento online", () => {
    const entrada = construirEntradaEvento(
      {
        nome: "Live Node.js CE",
        url: "https://example.com/live",
        mes: "Julho",
        dias: "20",
        ano: "2026",
        comunidade: "Node.js Fortaleza",
      },
      "online",
    );

    if (entrada.tba) {
      throw new Error("esperava evento agendado");
    }

    expect(entrada.evento.cidade).toBeUndefined();
  });

  it("monta evento TBA quando checkbox sem-data esta marcado", () => {
    const entrada = construirEntradaEvento(
      {
        nome: "Evento sem data",
        url: "https://example.com/tba",
        "sem-data": ["Ainda não há data definida para este evento."],
      },
      "online",
    );

    expect(entrada).toEqual({
      tba: true,
      evento: {
        nome: "Evento sem data",
        url: "https://example.com/tba",
        tipo: "online",
        comunidade: undefined,
      },
    });
  });

  it("lanca erro quando mes esta ausente ou invalido para evento agendado", () => {
    expect(() =>
      construirEntradaEvento(
        {
          nome: "Evento sem mes",
          url: "https://example.com/sem-mes",
          cidade: "Fortaleza",
          dias: "1",
          ano: "2026",
        },
        "presencial",
      ),
    ).toThrow(/Mês inválido/);
  });
});
