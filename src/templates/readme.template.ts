import type { Database } from "../schema.js";

function renderContadorEventos(database: Database): string {
  const eventosAgendados = database.eventos.reduce((totalAnos, ano) => {
    const totalMeses = ano.meses.reduce((totalMes, mes) => {
      return totalMes + mes.eventos.length;
    }, 0);

    return totalAnos + totalMeses;
  }, 0);

  const eventosTba = database.tba.length;

  if (eventosAgendados === 0 && eventosTba === 0) {
    return "Ainda sem eventos publicados no banco inicial.";
  }

  return `Atualmente o projeto lista ${eventosAgendados} evento(s) agendado(s) e ${eventosTba} item(ns) em TBA.`;
}

export function renderReadme(database: Database): string {
  const resumoEventos = renderContadorEventos(database);

  return `<div align="center">
  <img width="300" alt="Logo do Agenda Tech Ceará" src="./assets/logo.png" />

  <p><strong>Agenda colaborativa de eventos tech do Ceará</strong></p>
  <p>Lista viva de meetups, comunidades, workshops e conferências mantida via issues no GitHub</p>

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

\`\`\`
Issue (formulário) -> GitHub Action -> valida + insere no database.json -> Pull Request -> merge -> README gerado automaticamente
\`\`\`

O \`src/db/database.json\` é a fonte única da verdade. O README atual e um eventual site futuro são apenas visões geradas a partir dele.

## Stack

- Node.js 20+
- pnpm
- TypeScript
- \`tsx\` para executar scripts sem build step
- Zod para validar o schema
- Vitest para testes
- GitHub Actions para automação de contribuição

## Status do banco

${resumoEventos}

## Quero contribuir com um evento

Não precisa clonar o repositório. Basta [abrir uma issue](../../issues/new/choose) usando o template correspondente ao tipo de evento: presencial, online ou híbrido. Veja o passo a passo em [\`docs/CONTRIBUINDO.md\`](docs/CONTRIBUINDO.md).

## Quero rodar o projeto localmente

Veja [\`docs/SETUP.md\`](docs/SETUP.md) para instalação, scripts disponíveis e estrutura do projeto.

## Documentação

| Arquivo | Conteúdo |
|---|---|
| [\`docs/ARQUITETURA.md\`](docs/ARQUITETURA.md) | Pipeline completo de issue -> JSON -> PR -> README |
| [\`docs/SCHEMA.md\`](docs/SCHEMA.md) | Estrutura do \`database.json\` |
| [\`docs/CONTRIBUINDO.md\`](docs/CONTRIBUINDO.md) | Como contribuir com eventos via formulário |
| [\`docs/SETUP.md\`](docs/SETUP.md) | Ambiente local, scripts e fluxo de desenvolvimento |
| [\`docs/tasks.md\`](docs/tasks.md) | Roadmap e checklist de implementação |
| [\`CLAUDE.md\`](CLAUDE.md) | Contexto do projeto para assistentes |
| [\`AGENTS.md\`](AGENTS.md) | Convenções para agentes de IA neste repositório |

## Licença

MIT
`;
}
