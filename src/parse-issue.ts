import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { inserirEvento, type NovaEntradaEvento } from "./add-event.js";
import { parseDatabase, type Mes, type TipoEvento } from "./schema.js";

const DATABASE_PATH = resolve("src/db/database.json");

const MES_POR_LABEL: Record<string, Mes["mes"]> = {
  Janeiro: "janeiro",
  Fevereiro: "fevereiro",
  Março: "marco",
  Abril: "abril",
  Maio: "maio",
  Junho: "junho",
  Julho: "julho",
  Agosto: "agosto",
  Setembro: "setembro",
  Outubro: "outubro",
  Novembro: "novembro",
  Dezembro: "dezembro",
};

export interface CamposIssueEvento {
  nome: string;
  url: string;
  cidade?: string;
  "cidade-outra"?: string;
  mes?: string;
  dias?: string;
  ano?: string;
  comunidade?: string;
  "sem-data"?: string[];
}

function textoOuUndefined(valor: string | undefined): string | undefined {
  const texto = valor?.trim();
  return texto ? texto : undefined;
}

export function construirEntradaEvento(
  campos: CamposIssueEvento,
  tipo: TipoEvento,
): NovaEntradaEvento {
  const nome = campos.nome.trim();
  const url = campos.url.trim();
  const comunidade = textoOuUndefined(campos.comunidade);
  const cidade =
    tipo === "online"
      ? undefined
      : (textoOuUndefined(campos["cidade-outra"]) ??
        textoOuUndefined(campos.cidade));

  const semData = tipo === "online" && (campos["sem-data"]?.length ?? 0) > 0;

  if (semData) {
    return {
      tba: true,
      evento: { nome, url, tipo, comunidade },
    };
  }

  const mesLabel = campos.mes;
  if (!mesLabel || !(mesLabel in MES_POR_LABEL)) {
    throw new Error(`Mês inválido ou ausente: "${String(mesLabel)}".`);
  }

  const ano = Number(campos.ano);
  if (!Number.isInteger(ano)) {
    throw new Error(`Ano inválido: "${String(campos.ano)}".`);
  }

  const data = (campos.dias ?? "")
    .split(",")
    .map((dia) => dia.trim())
    .filter((dia) => dia.length > 0);

  return {
    ano,
    mes: MES_POR_LABEL[mesLabel],
    evento: { nome, url, tipo, cidade, comunidade, data },
  };
}

async function main(): Promise<void> {
  const issueJson = process.env.ISSUE_JSON;
  const tipoEvento = process.env.TIPO_EVENTO as TipoEvento | undefined;

  if (!issueJson || !tipoEvento) {
    console.error("Defina as variáveis de ambiente ISSUE_JSON e TIPO_EVENTO.");
    process.exitCode = 1;
    return;
  }

  const campos = JSON.parse(issueJson) as CamposIssueEvento;
  const entrada = construirEntradaEvento(campos, tipoEvento);

  const fileContents = await readFile(DATABASE_PATH, "utf8");
  const database = parseDatabase(JSON.parse(fileContents) as unknown);

  const atualizado = inserirEvento(database, entrada);
  parseDatabase(atualizado);

  await writeFile(
    DATABASE_PATH,
    `${JSON.stringify(atualizado, null, 2)}\n`,
    "utf8",
  );

  console.log(`Evento "${entrada.evento.nome}" inserido a partir da issue.`);
}

const isCliEntryPoint =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isCliEntryPoint) {
  void main().catch((error: unknown) => {
    console.error("Falha ao processar issue.");
    console.error(error);
    process.exitCode = 1;
  });
}
