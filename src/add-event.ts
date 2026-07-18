import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import {
  MESES,
  parseDatabase,
  type Ano,
  type Database,
  type Evento,
  type EventoTba,
  type Mes,
} from "./schema.js";

const DATABASE_PATH = resolve("src/db/database.json");

export type NovaEntradaEvento =
  | { tba: true; evento: EventoTba }
  | { tba?: false; ano: number; mes: Mes["mes"]; evento: Evento };

function compararMeses(a: Mes["mes"], b: Mes["mes"]): number {
  return MESES.indexOf(a) - MESES.indexOf(b);
}

function inserirNoMes(mes: Mes, evento: Evento): Mes {
  const eventos = [...mes.eventos, evento].sort(
    (a, b) => Number(a.data[0]) - Number(b.data[0]),
  );

  return { ...mes, eventos };
}

function inserirNoAno(ano: Ano, mesAlvo: Mes["mes"], evento: Evento): Ano {
  const mesExistente = ano.meses.find((mes) => mes.mes === mesAlvo);

  const mesAtualizado = inserirNoMes(
    mesExistente ?? { mes: mesAlvo, arquivado: false, eventos: [] },
    evento,
  );

  const meses = mesExistente
    ? ano.meses.map((mes) => (mes.mes === mesAlvo ? mesAtualizado : mes))
    : [...ano.meses, mesAtualizado].sort((a, b) =>
        compararMeses(a.mes, b.mes),
      );

  return { ...ano, meses };
}

export function inserirEvento(
  database: Database,
  entrada: NovaEntradaEvento,
): Database {
  if (entrada.tba) {
    return { ...database, tba: [...database.tba, entrada.evento] };
  }

  const anoExistente = database.eventos.find((ano) => ano.ano === entrada.ano);

  const anoAtualizado = inserirNoAno(
    anoExistente ?? { ano: entrada.ano, arquivado: false, meses: [] },
    entrada.mes,
    entrada.evento,
  );

  const eventos = anoExistente
    ? database.eventos.map((ano) =>
        ano.ano === entrada.ano ? anoAtualizado : ano,
      )
    : [...database.eventos, anoAtualizado].sort((a, b) => a.ano - b.ano);

  return { ...database, eventos };
}

async function main(): Promise<void> {
  const entradaJson = process.env.NOVO_EVENTO_JSON;

  if (!entradaJson) {
    console.error("Defina a variável de ambiente NOVO_EVENTO_JSON.");
    process.exitCode = 1;
    return;
  }

  const entrada = JSON.parse(entradaJson) as NovaEntradaEvento;
  const fileContents = await readFile(DATABASE_PATH, "utf8");
  const database = parseDatabase(JSON.parse(fileContents) as unknown);

  const atualizado = inserirEvento(database, entrada);
  parseDatabase(atualizado);

  await writeFile(
    DATABASE_PATH,
    `${JSON.stringify(atualizado, null, 2)}\n`,
    "utf8",
  );

  console.log("Evento inserido com sucesso.");
}

const isCliEntryPoint =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isCliEntryPoint) {
  void main().catch((error: unknown) => {
    console.error("Falha ao inserir evento.");
    console.error(error);
    process.exitCode = 1;
  });
}
