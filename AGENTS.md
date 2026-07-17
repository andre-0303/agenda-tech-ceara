# AGENTS.md

Convenções para qualquer agente de IA (Claude, Copilot, Cursor, etc.) que trabalhe neste repositório.

## Setup

```bash
pnpm install
```

## Comandos

| Ação | Comando |
|---|---|
| Rodar testes | `pnpm test` |
| Validar o database | `pnpm validate` |
| Gerar o README | `pnpm generate-readme` |
| Lint | `pnpm lint` |
| Adicionar evento (dev/local) | `pnpm add-event` |

Rode `pnpm test` e `pnpm validate` antes de considerar qualquer tarefa concluída. Um PR que quebra o schema do `database.json` quebra a automação de contribuição inteira — trate isso como a regressão mais grave possível neste projeto.

## Estrutura do código

- `src/db/database.json` — fonte única de dados. Nunca editar `README.md` manualmente; ele é gerado.
- `src/schema.ts` — schema Zod, ponto único de validação.
- `src/*.ts` — scripts de manipulação (add/remove/archive/generate/validate).
- `.github/ISSUE_TEMPLATE/` — formulários públicos de contribuição.
- `.github/workflows/` — automação CI/CD.

Ver [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) para o pipeline completo (issue → PR → README).

## Estilo de código

- TypeScript estrito (`strict: true` no `tsconfig.json`)
- Sem `any` — se o tipo é incerto, modelar com Zod e inferir (`z.infer<typeof Schema>`)
- Funções puras sempre que possível nos scripts de manipulação do JSON (facilita testes)
- Nomes de domínio em português (`evento`, `mes`, `cidade`), nomes técnicos em inglês

## Testes

- Vitest, arquivos em `src/__tests__/`
- Cada script novo em `src/` precisa de teste correspondente
- Use fixtures para simular o JSON de saída do `github-issue-parser` — não é necessário abrir issues reais para testar

## Limites de escopo

- O projeto cobre eventos tech do **Ceará**. Não expandir escopo geográfico sem instrução explícita.
- Não adicionar dependências novas sem necessidade clara — o objetivo é manter o projeto simples de auditar para contribuidores externos.
- Mudanças em `.github/ISSUE_TEMPLATE/` ou `.github/workflows/` afetam usuários não-técnicos diretamente; validar com cuidado extra.

## PRs

- Título curto e descritivo em português.
- Se a mudança altera o schema do `database.json`, atualizar `docs/SCHEMA.md` no mesmo PR.
- Se a mudança altera o pipeline de automação, atualizar `docs/ARQUITETURA.md` no mesmo PR.
