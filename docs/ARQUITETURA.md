# Arquitetura

## Princípio central

O `src/db/database.json` é a **única fonte da verdade**. Nada mais é editado manualmente:
- O `README.md` é gerado a partir dele.
- Um eventual site (fase futura) consome o mesmo JSON.
- Contribuições não tocam em código — só preenchem um formulário de issue.

## Pipeline completo

```
1. Contribuidor abre uma issue usando um Issue Form
2. GitHub Action é disparada em `issues: opened`
3. Action extrai os campos da issue (github-issue-parser) e valida com Zod
4. Script Node insere o evento no database.json (ordenado por ano/mês/data)
5. Bot cria uma branch, comita como o autor original da issue
6. Bot abre um Pull Request (Closes #N), atribui reviewers
7. Após merge → workflow gera o README.md a partir do database.json
8. Commit automático do README atualizado
```

## Por que Pull Request e não commit direto?

Toda contribuição passa por revisão humana antes de ir para `main`. O bot faz o trabalho mecânico (parsing, validação, formatação), mas quem decide se o evento é legítimo e relevante para o Ceará são os mantenedores.

## Componentes

### Issue Forms (`.github/ISSUE_TEMPLATE/*.yml`)
Formulários estruturados do GitHub. Cada tipo de evento (presencial, online, híbrido) tem seu próprio template, com campos obrigatórios e dropdowns (ex: lista de cidades do Ceará). Isso elimina texto livre malformado.

### Parsing da issue (GitHub Action)
Usamos a action `stefanbuck/github-issue-parser` para converter o corpo da issue (markdown gerado pelo Issue Form) em um JSON estruturado, em vez de regex frágil em bash.

### Scripts Node (`src/`)
- `add-event.ts` — insere um evento novo no `database.json`, mantendo a ordenação por ano → mês → data.
- `parse-issue.ts` — converte o JSON do `github-issue-parser` (labels de dropdown acentuadas, dias separados por vírgula, cidade "Outra") no formato que `add-event.ts` espera, e chama a inserção.
- `remove-event.ts` — remove um evento (usado no fluxo de "deletar evento").
- `archive-events.ts` — marca `arquivado: true` em anos anteriores ao atual e gera `docs/arquivo/<ano>.md`.
- `generate-readme.ts` — renderiza o `database.json` em `README.md`.
- `validate-database.ts` — valida o schema do JSON inteiro com Zod (roda em CI a cada PR).

### GitHub Actions (`.github/workflows/`)
- `create-event.yml` — dispara em `issues: opened` com label `evento`; roda `parse-issue.ts` e abre um PR via `peter-evans/create-pull-request`, comitando como o autor da issue.
- `validate-database.yml` — roda `pnpm validate` e `pnpm test` em todo Pull Request.
- `generate-readme.yml` — dispara em push na `main` que altera `database.json`; roda `generate-readme.ts` e comita o `README.md` direto.
- `rename-issue-title.yml` — renomeia o título da issue com o nome do evento extraído do corpo.
- `welcome.yml` — comenta boas-vindas na primeira issue/PR de um contribuidor (`actions/first-interaction`).

**Atenção:** os labels usados nos gatilhos (`evento`, `presencial`, `hibrido`, `online`, `deletar-evento`, `arquivar-evento`) precisam existir no repositório antes de qualquer issue ser aberta — o campo `labels:` de um Issue Form só aplica labels já cadastrados, não os cria. Ver [`SETUP.md`](SETUP.md).

### Schema (Zod)
Ver [`SCHEMA.md`](SCHEMA.md) para a estrutura completa. O schema garante que nenhum PR quebre o formato do JSON.

### Geração do README
Em vez de um template engine pesado (Jinja2 no original), usamos template literals do próprio TypeScript ou uma função de renderização simples — o markdown de saída é direto o suficiente para não precisar de dependência extra.

## Diferenças em relação ao agenda-tech-brasil original

| Original | Agenda Tech Ceará |
|---|---|
| Python | Node.js / TypeScript |
| Parsing manual (awk/grep/sed) | `github-issue-parser` action |
| Jinja2 | Template literals TS |
| pytest | Vitest |
| Escopo nacional | Escopo Ceará (cidades, comunidades locais) |
