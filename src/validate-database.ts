import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { DatabaseSchema } from "./schema.js";

const DATABASE_PATH = resolve("src/db/database.json");

async function main(): Promise<void> {
  const fileContents = await readFile(DATABASE_PATH, "utf8");
  const database = JSON.parse(fileContents) as unknown;
  const validation = DatabaseSchema.safeParse(database);

  if (!validation.success) {
    console.error("database.json invalido.");
    console.error(JSON.stringify(validation.error.format(), null, 2));
    process.exitCode = 1;
    return;
  }

  console.log("database.json valido.");
}

const isCliEntryPoint =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isCliEntryPoint) {
  void main().catch((error: unknown) => {
    console.error("Falha ao validar o database.json.");
    console.error(error);
    process.exitCode = 1;
  });
}
