# Setup do ambiente local

## Pré-requisitos

- Node.js 20 ou superior
- pnpm (`corepack enable` já habilita no Node 20+)
- Conta no GitHub com permissão de admin no repositório (para configurar Actions, se for você quem for hospedar)

## Instalação

```bash
git clone <url-do-repositorio>
cd agenda-tech-ceara
pnpm install
```

## Scripts disponíveis

| Comando | O que faz |
|---|---|
| `pnpm add-event` | Insere um evento no `database.json` (usado pela Action, mas pode rodar local com env vars simuladas) |
| `pnpm remove-event` | Remove um evento pelo nome |
| `pnpm archive-events` | Move eventos de anos anteriores para `docs/arquivo/<ano>.md` |
| `pnpm generate-readme` | Gera o `README.md` a partir do `database.json` |
| `pnpm validate` | Valida o `database.json` inteiro contra o schema Zod |
| `pnpm test` | Roda a suíte de testes (Vitest) |
| `pnpm lint` | Roda o linter |

## Estrutura de pastas

```
.github/
  ISSUE_TEMPLATE/     # Formulários de contribuição
  workflows/          # Automação (CI/CD)
src/
  db/
    database.json     # Fonte única da verdade
  add-event.ts
  remove-event.ts
  archive-events.ts
  generate-readme.ts
  validate-database.ts
  schema.ts            # Validação Zod
  templates/            # Templates de geração do README
  __tests__/
docs/
  arquivo/             # Eventos de anos anteriores, arquivados
tasks.md
CLAUDE.md
AGENTS.md
```

## Testando o pipeline localmente

Como o parsing real depende do payload de uma issue do GitHub, os testes usam fixtures simulando o JSON que a action `github-issue-parser` produziria. Não é necessário abrir uma issue de verdade para testar a lógica de inserção/remoção/geração.

## Variáveis de ambiente

Nenhuma variável sensível é necessária para desenvolvimento local — a automação de PR usa o `GITHUB_TOKEN` padrão fornecido pelo próprio GitHub Actions, sem configuração manual de secrets.

## Configuração inicial do repositório (uma vez, se for você quem for hospedar)

Os Issue Forms em `.github/ISSUE_TEMPLATE/` aplicam labels automaticamente (`labels:` no YAML), mas o GitHub só aplica labels que **já existem** no repositório — não os cria. Antes de abrir a primeira issue, crie estes labels (Settings → Labels, ou `gh label create`):

- `evento`
- `presencial`
- `hibrido`
- `online`
- `deletar-evento`
- `arquivar-evento`

Sem eles, os workflows de `.github/workflows/` (que filtram por label) simplesmente não disparam.
