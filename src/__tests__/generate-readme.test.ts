import { describe, expect, it } from "vitest";

import type { Database } from "../schema.js";
import { renderReadme } from "../templates/readme.template.js";

describe("renderReadme", () => {
  it("gera um topo em markdown com logo e stack real do projeto", () => {
    const readme = renderReadme({
      eventos: [],
      tba: [],
    });

    expect(readme).toContain("# Agenda Tech Ceará");
    expect(readme).toContain('<div align="center">');
    expect(readme).toContain('src="./assets/logo.png"');
    expect(readme).toContain("Agenda colaborativa de eventos tech do Ceará");
  });

  it("mostra mensagem de banco inicial vazio quando nao ha eventos", () => {
    const readme = renderReadme({
      eventos: [],
      tba: [],
    });

    expect(readme).toContain("Ainda sem eventos publicados no banco inicial.");
    expect(readme).toContain("GitHub Actions");
    expect(readme).toContain("Zod");
    expect(readme).toContain("Vitest");
  });

  it("organiza eventos por ano e mes com badge de modalidade", () => {
    const database: Database = {
      eventos: [
        {
          ano: 2026,
          arquivado: false,
          meses: [
            {
              mes: "marco",
              arquivado: false,
              eventos: [
                {
                  nome: "Evento de Marco",
                  data: ["1"],
                  url: "https://example.com/marco",
                  tipo: "online",
                },
              ],
            },
            {
              mes: "julho",
              arquivado: false,
              eventos: [
                {
                  nome: "CaririJS Meetup",
                  data: ["17"],
                  url: "https://example.com/caririjs",
                  cidade: "Juazeiro do Norte",
                  tipo: "presencial",
                  comunidade: "CaririJS",
                },
              ],
            },
          ],
        },
      ],
      tba: [],
    };

    const readme = renderReadme(database);

    expect(readme).toContain("## 2026");
    expect(readme).toContain("### Julho");
    expect(readme).toContain("### Março");
    expect(readme).toContain("[CaririJS Meetup](https://example.com/caririjs)");
    expect(readme).toContain("Juazeiro do Norte");
    expect(readme).toContain("CaririJS");
    expect(readme).toContain(
      "https://img.shields.io/badge/presencial-2563EB?style=flat-square",
    );
    expect(readme).toContain(
      "https://img.shields.io/badge/online-16A34A?style=flat-square",
    );

    const indiceMarco = readme.indexOf("### Março");
    const indiceJulho = readme.indexOf("### Julho");
    expect(indiceMarco).toBeLessThan(indiceJulho);
  });

  it("lista eventos TBA numa secao separada", () => {
    const database: Database = {
      eventos: [],
      tba: [
        {
          nome: "Evento sem data",
          url: "https://example.com/tba",
          tipo: "híbrido",
          cidade: "Fortaleza",
        },
      ],
    };

    const readme = renderReadme(database);

    expect(readme).toContain("## Data a confirmar (TBA)");
    expect(readme).toContain("[Evento sem data](https://example.com/tba)");
    expect(readme).toContain(
      "https://img.shields.io/badge/h%C3%ADbrido-9333EA?style=flat-square",
    );
  });

  it("nao mostra secao de TBA quando lista esta vazia", () => {
    const readme = renderReadme({ eventos: [], tba: [] });

    expect(readme).not.toContain("## Data a confirmar (TBA)");
  });

  it("lista anos arquivados com link para docs/arquivo", () => {
    const database: Database = {
      eventos: [
        {
          ano: 2024,
          arquivado: true,
          meses: [
            {
              mes: "maio",
              arquivado: true,
              eventos: [
                {
                  nome: "Evento Antigo",
                  data: ["10"],
                  url: "https://example.com/antigo",
                  cidade: "Fortaleza",
                  tipo: "presencial",
                },
              ],
            },
          ],
        },
      ],
      tba: [],
    };

    const readme = renderReadme(database);

    expect(readme).toContain("## Eventos arquivados");
    expect(readme).toContain("[2024](docs/arquivo/2024.md)");
    expect(readme).not.toContain("Evento Antigo");
  });

  it("nao mostra secao de arquivados quando nao ha anos arquivados", () => {
    const readme = renderReadme({ eventos: [], tba: [] });

    expect(readme).not.toContain("## Eventos arquivados");
  });
});
