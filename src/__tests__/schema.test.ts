import { describe, expect, it } from "vitest";

import { DatabaseSchema, EventoSchema, EventoTbaSchema } from "../schema.js";

describe("EventoSchema", () => {
  it("aceita evento online sem cidade", () => {
    const resultado = EventoSchema.safeParse({
      nome: "Live Node.js CE",
      data: ["17", "18"],
      url: "https://example.com/evento-online",
      tipo: "online",
      comunidade: "Node.js Fortaleza",
    });

    expect(resultado.success).toBe(true);
  });

  it("exige cidade para evento presencial", () => {
    const resultado = EventoSchema.safeParse({
      nome: "Meetup Presencial",
      data: ["21"],
      url: "https://example.com/meetup-presencial",
      tipo: "presencial",
    });

    expect(resultado.success).toBe(false);

    if (resultado.success) {
      return;
    }

    expect(resultado.error.issues[0]?.path).toEqual(["cidade"]);
  });
});

describe("EventoTbaSchema", () => {
  it("aceita evento TBA sem data", () => {
    const resultado = EventoTbaSchema.safeParse({
      nome: "Evento sem data definida",
      url: "https://example.com/evento-tba",
      tipo: "online",
    });

    expect(resultado.success).toBe(true);
  });
});

describe("DatabaseSchema", () => {
  it("aceita a estrutura vazia inicial do database", () => {
    const resultado = DatabaseSchema.safeParse({
      eventos: [],
      tba: [],
    });

    expect(resultado.success).toBe(true);
  });
});
