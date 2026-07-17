# Agenda Tech Ceará

> Lista viva de eventos, meetups e comunidades tech que acontecem no Ceará — mantida pela comunidade, via issues do GitHub.

Inspirado no [agenda-tech-brasil](https://github.com/agenda-tech-brasil/agenda-tech-brasil), mas com foco regional no Ceará e stack 100% Node/TypeScript.

## A ideia

Você conhece um evento, meetup, workshop ou comunidade tech que acontece no Ceará? Abra uma issue preenchendo o formulário, e um bot cuida do resto: valida os dados, atualiza o banco de dados e abre um Pull Request pra revisão. Sem precisar tocar em código.

## Como funciona (visão geral)

```
Issue (formulário) → GitHub Action → valida + insere no database.json → Pull Request → merge → README gerado automaticamente
```

O `database.json` é a fonte única da verdade. O README (e futuramente um site) são apenas *views* geradas a partir dele.

Detalhes completos da arquitetura em [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md).

## Stack

- Node.js 20+ / TypeScript
- `tsx` para rodar scripts sem build step
- Zod para validação de schema
- Vitest para testes
- GitHub Actions para automação (Issue Forms + PR automático)

## Quero contribuir com um evento

Não precisa clonar o repositório. Basta [abrir uma issue](../../issues/new/choose) usando o template correspondente ao tipo de evento (presencial, online ou híbrido). Veja o passo a passo em [`docs/CONTRIBUINDO.md`](docs/CONTRIBUINDO.md).

## Quero rodar o projeto localmente

Veja [`docs/SETUP.md`](docs/SETUP.md) para instalação de dependências e scripts disponíveis.

## Documentação

| Arquivo | Conteúdo |
|---|---|
| [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) | Como o pipeline issue → JSON → PR → README funciona |
| [`docs/SCHEMA.md`](docs/SCHEMA.md) | Estrutura do `database.json` |
| [`docs/CONTRIBUINDO.md`](docs/CONTRIBUINDO.md) | Como contribuir com eventos via issue |
| [`docs/SETUP.md`](docs/SETUP.md) | Instalação e ambiente de desenvolvimento local |
| [`tasks.md`](tasks.md) | Roadmap e checklist de implementação |
| [`CLAUDE.md`](CLAUDE.md) | Contexto do projeto para o Claude Code |
| [`AGENTS.md`](AGENTS.md) | Convenções para agentes de IA que trabalharem neste repo |

## Status

🚧 Projeto em construção. Acompanhe o progresso em [`tasks.md`](tasks.md).

## Licença

MIT
