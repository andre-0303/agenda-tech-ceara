<div align="center">
  <img width="300" alt="Logo do Agenda Tech Ceará" src="./assets/logo.png" />

  <p><strong>Agenda colaborativa de eventos tech do Ceará</strong></p>
  <p>Lista viva de meetups, comunidades, workshops e conferências mantida via issues no GitHub</p>

  <img src="https://img.shields.io/github/actions/workflow/status/andre-0303/agenda-tech-ceara/validate-database.yml?branch=main&style=flat-square&label=build" alt="Status do build" />
  <img src="https://img.shields.io/github/license/andre-0303/agenda-tech-ceara?style=flat-square" alt="Licença MIT" />
  <img src="https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 20+" />
  <img src="https://img.shields.io/badge/pnpm-10-F69220?style=flat-square&logo=pnpm&logoColor=white" alt="pnpm 10" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/tsx-scripts-5A67D8?style=flat-square" alt="tsx para scripts" />
  <img src="https://img.shields.io/badge/Zod-schema-3E67B1?style=flat-square" alt="Zod para schema" />
  <img src="https://img.shields.io/badge/Vitest-tests-6E9F18?style=flat-square&logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/GitHub_Actions-automation-2088FF?style=flat-square&logo=githubactions&logoColor=white" alt="GitHub Actions" />
</div>

---

# Agenda Tech Ceará

> Lista viva de eventos, meetups e comunidades tech que acontecem no Ceará, mantida pela comunidade via issues do GitHub.

Inspirado no [agenda-tech-brasil](https://github.com/agenda-tech-brasil/agenda-tech-brasil), mas com foco regional no Ceará e stack 100% Node/TypeScript.

## A ideia

Você conhece um evento, meetup, workshop ou comunidade tech que acontece no Ceará? Abra uma issue preenchendo o formulário, e um bot cuida do resto: valida os dados, atualiza o banco de dados e abre um Pull Request para revisão. Sem precisar tocar em código.

## Como funciona

```
Issue (formulário) -> GitHub Action -> valida + insere no database.json -> Pull Request -> merge -> README gerado automaticamente
```

O `src/db/database.json` é a fonte única da verdade. O README atual e um eventual site futuro são apenas visões geradas a partir dele.

## Stack

- Node.js 20+
- pnpm
- TypeScript
- `tsx` para executar scripts sem build step
- Zod para validar o schema
- Vitest para testes
- GitHub Actions para automação de contribuição

## Status do banco

Atualmente o projeto lista 9 evento(s) agendado(s) e 0 item(ns) em TBA.

## Próximos eventos

## 2026

### Agosto

- **[Startup ON](https://www.sympla.com.br/evento/startupon-fortaleza-ceara/3498868?mp_rloc=Congressos+e+Palestras&mp_rtil=Todos+os+eventos)** — dia 14 ![presencial](https://img.shields.io/badge/presencial-2563EB?style=flat-square) · Fortaleza · Abstartups
- **[Security BSides](https://www.sympla.com.br/evento/security-bsides-fortaleza-2026/3494778?referrer=www.google.com&referrer=www.goog)** — dia 15 ![presencial](https://img.shields.io/badge/presencial-2563EB?style=flat-square) · Fortaleza · Universidade Estácio

### Setembro

- **[EXPOCELL Tecnologia](https://expocell.com.br)** — dia 11, 12 ![presencial](https://img.shields.io/badge/presencial-2563EB?style=flat-square) · Fortaleza
- **[SST Summit 2026 - A Era do Cuidado](https://sstsummit.com.br)** — dia 18 ![presencial](https://img.shields.io/badge/presencial-2563EB?style=flat-square) · Fortaleza
- **[Security Leaders Fortaleza](https://securityleaders.com.br/eventos/security-leaders-fortaleza-2026/)** — dia 23 ![presencial](https://img.shields.io/badge/presencial-2563EB?style=flat-square) · Fortaleza

### Outubro

- **[Siará Tech Summit](https://stssebrae.com.br/)** — dia 8, 9, 10 ![presencial](https://img.shields.io/badge/presencial-2563EB?style=flat-square) · Fortaleza · Sebrae

### Novembro

- **[Abrint Nordeste 2026](https://abrint.com.br/eventos/abrint-nordeste-2026/)** — dia 05 ![presencial](https://img.shields.io/badge/presencial-2563EB?style=flat-square) · Fortaleza · Abrint
- **[RPA & AI Tech Fortaleza](https://iimainfo.com.br/2026-rpa-ai-tech-fortaleza/)** — dia 12, 13 ![presencial](https://img.shields.io/badge/presencial-2563EB?style=flat-square) · Fortaleza

### Dezembro

- **[XV Connepi](https://www.even3.com.br/connepi-fortaleza-2026/)** — dia 9, 10, 11 ![presencial](https://img.shields.io/badge/presencial-2563EB?style=flat-square) · Fortaleza · IFCE

## Quero contribuir com um evento

Não precisa clonar o repositório. Basta [abrir uma issue](../../issues/new/choose) usando o template correspondente ao tipo de evento: presencial, online ou híbrido. Veja o passo a passo em [`docs/CONTRIBUINDO.md`](docs/CONTRIBUINDO.md).

## Quero rodar o projeto localmente

Veja [`docs/SETUP.md`](docs/SETUP.md) para instalação, scripts disponíveis e estrutura do projeto.

## Documentação

| Arquivo | Conteúdo |
|---|---|
| [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) | Pipeline completo de issue -> JSON -> PR -> README |
| [`docs/SCHEMA.md`](docs/SCHEMA.md) | Estrutura do `database.json` |
| [`docs/CONTRIBUINDO.md`](docs/CONTRIBUINDO.md) | Como contribuir com eventos via formulário |
| [`docs/SETUP.md`](docs/SETUP.md) | Ambiente local, scripts e fluxo de desenvolvimento |
| [`docs/tasks.md`](docs/tasks.md) | Roadmap e checklist de implementação |
| [`CLAUDE.md`](CLAUDE.md) | Contexto do projeto para assistentes |
| [`AGENTS.md`](AGENTS.md) | Convenções para agentes de IA neste repositório |

## Licença

[MIT](LICENSE)
