# Como contribuir

Você **não precisa saber programar** para adicionar um evento. Todo o processo é feito por formulário.

## Adicionar um evento

1. Vá em **Issues → New Issue**.
2. Escolha o template correspondente:
   - 💙 Criar Evento — Presencial
   - 💙 Criar Evento — Online
   - 💙 Criar Evento — Híbrido
3. Preencha os campos obrigatórios (nome, link, cidade quando aplicável, data).
4. Envie a issue.

A partir daí:
- Um bot valida os dados e insere o evento no `database.json`.
- Um Pull Request é aberto automaticamente, referenciando sua issue.
- Um mantenedor revisa e faz o merge.
- O README é atualizado sozinho.

Você aparece como autor do commit que adicionou o evento — o crédito é seu.

## Remover ou corrigir um evento

Use o template **Deletar Evento**, informando o nome exato do evento a ser removido, com o motivo (evento cancelado, duplicado, dado incorreto, etc.).

## Regras de curadoria

Para manter a lista útil e confiável:
- O evento precisa ter relação com tecnologia (dev, dados, produto, design de produto, etc.).
- Precisa acontecer no Ceará, ser organizado por uma comunidade cearense, ou ser 100% online e majoritariamente direcionado ao público do estado.
- O link precisa levar a uma página oficial do evento (inscrição, site, ou post oficial da comunidade).

## Quer contribuir com código?

Veja [`docs/SETUP.md`](SETUP.md) para rodar o projeto localmente e [`AGENTS.md`](../AGENTS.md) / [`CLAUDE.md`](../CLAUDE.md) para convenções do repositório.
