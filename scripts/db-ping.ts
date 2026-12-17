import { existsSync, readFileSync } from "node:fs";
import { pingDatabase } from "../src/db/ping";

function loadLocalEnv(): void {
  if (process.env.DATABASE_URL || !existsSync(".env.local")) {
    return;
  }

  for (const line of readFileSync(".env.local", "utf8").split("\n")) {
    const trimmed = line.trim();
    if (trimmed.length === 0 || trimmed.startsWith("#")) {
      continue;
    }
    const separator = trimmed.indexOf("=");
    if (separator === -1) {
      continue;
    }
    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim();
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadLocalEnv();

pingDatabase()
  .then(() => {
    console.log("PostgreSQL local respondeu.");
  })
  .catch((error: unknown) => {
    const message =
      error instanceof Error ? error.message : "Falha desconhecida";
    console.error(`PostgreSQL local indisponível: ${message}`);
    process.exitCode = 1;
  });
