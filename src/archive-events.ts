import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { parseDatabase, type Ano, type Database } from "./schema.js";
import { renderArquivoAno } from "./templates/arquivo.template.js";

const DATABASE_PATH = resolve("src/db/database.json");
const ARQUIVO_DIR = resolve("docs/arquivo");

export function arquivarEventosAntigos(
  database: Database,
  anoAtual: number,
): { database: Database; arquivados: Ano[] } {
  const arquivados: Ano[] = [];

  const eventos = database.eventos.map((ano) => {
    if (ano.ano >= anoAtual || ano.arquivado) {
      return ano;
    }

    const anoArquivado: Ano = {
      ...ano,
      arquivado: true,
      meses: ano.meses.map((mes) => ({ ...mes, arquivado: true })),
    };

    arquivados.push(anoArquivado);

    return anoArquivado;
  });

  return { database: { ...database, eventos }, arquivados };
}

async function main(): Promise<void> {
  const anoAtual = process.env.ARCHIVE_ANO_ATUAL
    ? Number(process.env.ARCHIVE_ANO_ATUAL)
    : new Date().getFullYear();

  const fileContents = await readFile(DATABASE_PATH, "utf8");
  const database = parseDatabase(JSON.parse(fileContents) as unknown);

  const { database: atualizado, arquivados } = arquivarEventosAntigos(
    database,
    anoAtual,
  );

  if (arquivados.length === 0) {
    console.log("Nenhum ano para arquivar.");
    return;
  }

  parseDatabase(atualizado);

  await mkdir(ARQUIVO_DIR, { recursive: true });

  await Promise.all(
    arquivados.map((ano) =>
      writeFile(
        resolve(ARQUIVO_DIR, `${String(ano.ano)}.md`),
        renderArquivoAno(ano),
        "utf8",
      ),
    ),
  );

  await writeFile(
    DATABASE_PATH,
    `${JSON.stringify(atualizado, null, 2)}\n`,
    "utf8",
  );

  console.log(
    `${String(arquivados.length)} ano(s) arquivado(s): ${arquivados.map((a) => String(a.ano)).join(", ")}.`,
  );
}

const isCliEntryPoint =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isCliEntryPoint) {
  void main().catch((error: unknown) => {
    console.error("Falha ao arquivar eventos.");
    console.error(error);
    process.exitCode = 1;
  });
}
