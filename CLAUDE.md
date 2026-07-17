# CLAUDE.md

Contexto para o Claude (Code, Cowork ou chat) ao trabalhar neste repositório.

## O que é este projeto

Agenda Tech Ceará — lista de eventos tech do Ceará, mantida via contribuições por issue no GitHub. Inspirado no [agenda-tech-brasil](https://github.com/agenda-tech-brasil/agenda-tech-brasil), reimplementado em Node/TypeScript. Detalhes completos em [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) e [`docs/SCHEMA.md`](docs/SCHEMA.md).

## Princípio inegociável

**`src/db/database.json` é a única fonte da verdade.** Nunca edite `README.md` diretamente — ele é gerado por `pnpm generate-readme`. Se uma tarefa envolve mudar o conteúdo do README, a mudança correta é no gerador (`src/generate-readme.ts`) ou no `database.json`, não no arquivo final.

## Stack e convenções

- TypeScript, executado via `tsx` (sem build step para os scripts)
- Validação sempre via Zod (`src/schema.ts`) — nenhuma função deve inserir dados no `database.json` sem passar pelo schema
- Testes com Vitest, um arquivo de teste por script em `src/__tests__/`
- Sem dependências de template engine pesadas — geração de markdown via template literals
- Nomes de arquivos e variáveis em português quando se referem a domínio (`evento`, `cidade`, `mes`), em inglês quando são conceitos técnicos genéricos (`schema`, `parser`)

## Ao editar scripts em `src/`

- Toda função que manipula o `database.json` deve preservar a ordenação: anos crescentes, meses na ordem do calendário, eventos por data.
- Rode `pnpm validate` mentalmente antes de propor uma mudança de schema — quebrar o schema quebra o pipeline de automação inteiro.
- Ao adicionar um novo tipo de evento ou campo, atualize `docs/SCHEMA.md` no mesmo PR/commit.

## Ao editar `.github/`

- Issue Forms e workflows não são "só YAML" — são a interface pública do projeto para não-programadores. Mudanças aqui afetam diretamente a experiência de quem só quer cadastrar um evento.
- Sempre teste a lógica de parsing com fixtures antes de assumir que uma mudança no workflow funciona (ver `docs/SETUP.md`).

## O que NÃO fazer

- Não sugerir voltar para Python — a decisão por Node é intencional (ver `docs/ARQUITETURA.md`, tabela de diferenças).
- Não adicionar dependências pesadas para tarefas simples (ex: não trazer um template engine pra gerar um markdown simples).
- Não expandir o escopo geográfico para fora do Ceará sem que isso seja uma decisão explícita do usuário.

## Estado atual do projeto

Consulte [`tasks.md`](tasks.md) para saber em que fase o projeto está antes de propor próximos passos.
