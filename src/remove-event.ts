import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { parseDatabase, type Database } from "./schema.js";

const DATABASE_PATH = resolve("src/db/database.json");

function mesmoNome(nomeEvento: string, nomeAlvo: string): boolean {
  return nomeEvento.trim().toLowerCase() === nomeAlvo.trim().toLowerCase();
}

export function removerEvento(
  database: Database,
  nome: string,
): { database: Database; removido: boolean } {
  let removido = false;

  const eventos = database.eventos
    .map((ano) => {
      const meses = ano.meses
        .map((mes) => {
          const eventosRestantes = mes.eventos.filter((evento) => {
            const alvo = mesmoNome(evento.nome, nome);

            if (alvo) {
              removido = true;
            }

            return !alvo;
          });

          return { ...mes, eventos: eventosRestantes };
        })
        .filter((mes) => mes.eventos.length > 0);

      return { ...ano, meses };
    })
    .filter((ano) => ano.meses.length > 0);

  const tba = database.tba.filter((evento) => {
    const alvo = mesmoNome(evento.nome, nome);

    if (alvo) {
      removido = true;
    }

    return !alvo;
  });

  return { database: { eventos, tba }, removido };
}

async function main(): Promise<void> {
  const nome = process.env.EVENTO_NOME;

  if (!nome) {
    console.error("Defina a variável de ambiente EVENTO_NOME.");
    process.exitCode = 1;
    return;
  }

  const fileContents = await readFile(DATABASE_PATH, "utf8");
  const database = parseDatabase(JSON.parse(fileContents) as unknown);

  const { database: atualizado, removido } = removerEvento(database, nome);

  if (!removido) {
    console.error(`Nenhum evento encontrado com o nome "${nome}".`);
    process.exitCode = 1;
    return;
  }

  parseDatabase(atualizado);

  await writeFile(
    DATABASE_PATH,
    `${JSON.stringify(atualizado, null, 2)}\n`,
    "utf8",
  );

  console.log("Evento removido com sucesso.");
}

const isCliEntryPoint =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isCliEntryPoint) {
  void main().catch((error: unknown) => {
    console.error("Falha ao remover evento.");
    console.error(error);
    process.exitCode = 1;
  });
}
