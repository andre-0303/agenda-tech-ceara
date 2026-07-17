# Schema do `database.json`

Estrutura hierárquica: **ano → mês → eventos**. Baseada no modelo do agenda-tech-brasil, adaptada para incluir cidade do Ceará como campo mais relevante (em vez de UF, já que o escopo é um único estado).

## Estrutura geral

```json
{
  "eventos": [
    {
      "ano": 2026,
      "arquivado": false,
      "meses": [
        {
          "mes": "julho",
          "arquivado": false,
          "eventos": [
            {
              "nome": "CaririJS Meetup",
              "data": ["17"],
              "url": "https://example.com",
              "cidade": "Juazeiro do Norte",
              "tipo": "presencial",
              "comunidade": "CaririJS"
            }
          ]
        }
      ]
    }
  ],
  "tba": []
}
```

## Campos de um evento

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `nome` | string | sim | Nome do evento/agenda |
| `data` | string[] | sim (exceto TBA) | Dias do mês em que ocorre (ex: `["17"]` ou `["17","18"]`) |
| `url` | string (URL) | sim | Link para mais informações/inscrição |
| `cidade` | string | condicional | Obrigatório se `tipo` for `presencial` ou `híbrido` |
| `tipo` | `"presencial" \| "online" \| "híbrido"` | sim | Modalidade do evento |
| `comunidade` | string | não | Comunidade organizadora, se houver |

## Validação (Zod)

O schema é validado por `src/schema.ts`, algo como:

```ts
import { z } from "zod";

export const EventoSchema = z.object({
  nome: z.string().min(1),
  data: z.array(z.string()).min(1),
  url: z.string().url(),
  cidade: z.string().optional(),
  tipo: z.enum(["presencial", "online", "híbrido"]),
  comunidade: z.string().optional(),
}).refine(
  (e) => e.tipo === "online" || (e.cidade && e.cidade.length > 0),
  { message: "Cidade é obrigatória para eventos presenciais ou híbridos" }
);
```

Esse schema é a base para validar tanto o input vindo da issue quanto o `database.json` inteiro em CI.

## Seção `tba`

Eventos sem data definida ("To Be Announced") ficam numa lista separada, sem hierarquia de ano/mês, até que a data seja confirmada (nova issue de atualização).
