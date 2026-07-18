import { describe, expect, it } from "vitest";

import { arquivarEventosAntigos } from "../archive-events.js";
import type { Database } from "../schema.js";

const database: Database = {
  eventos: [
    {
      ano: 2024,
      arquivado: false,
      meses: [
        {
          mes: "maio",
          arquivado: false,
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
    {
      ano: 2026,
      arquivado: false,
      meses: [
        {
          mes: "julho",
          arquivado: false,
          eventos: [
            {
              nome: "Evento Atual",
              data: ["1"],
              url: "https://example.com/atual",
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

describe("arquivarEventosAntigos", () => {
  it("arquiva apenas anos anteriores ao ano atual", () => {
    const resultado = arquivarEventosAntigos(database, 2026);

    expect(resultado.arquivados).toHaveLength(1);
    expect(resultado.arquivados[0]?.ano).toBe(2024);

    const ano2024 = resultado.database.eventos.find((a) => a.ano === 2024);
    const ano2026 = resultado.database.eventos.find((a) => a.ano === 2026);

    expect(ano2024?.arquivado).toBe(true);
    expect(ano2024?.meses[0]?.arquivado).toBe(true);
    expect(ano2026?.arquivado).toBe(false);
  });

  it("nao arquiva ano ja marcado como arquivado", () => {
    const jaArquivado: Database = {
      eventos: [{ ...database.eventos[0]!, arquivado: true }],
      tba: [],
    };

    const resultado = arquivarEventosAntigos(jaArquivado, 2026);

    expect(resultado.arquivados).toHaveLength(0);
  });

  it("nao muta o database original", () => {
    arquivarEventosAntigos(database, 2026);

    expect(database.eventos[0]?.arquivado).toBe(false);
  });
});
