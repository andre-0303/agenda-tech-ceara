import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { parseDatabase } from "./schema.js";
import { renderReadme } from "./templates/readme.template.js";

const DATABASE_PATH = resolve("src/db/database.json");
const README_PATH = resolve("README.md");

export async function generateReadme(): Promise<string> {
  const fileContents = await readFile(DATABASE_PATH, "utf8");
  const database = parseDatabase(JSON.parse(fileContents) as unknown);
  const readme = renderReadme(database);

  await writeFile(README_PATH, readme, "utf8");

  return readme;
}

async function main(): Promise<void> {
  await generateReadme();
  console.log("README.md gerado com sucesso.");
}

const isCliEntryPoint =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isCliEntryPoint) {
  void main().catch((error: unknown) => {
    console.error("Falha ao gerar README.md.");
    console.error(error);
    process.exitCode = 1;
  });
}
