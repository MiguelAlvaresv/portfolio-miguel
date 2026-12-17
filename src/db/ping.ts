import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { getDatabaseUrl } from "../config/env";

export async function pingDatabase(): Promise<void> {
  const client = postgres(getDatabaseUrl(), { max: 1, connect_timeout: 5 });
  try {
    const db = drizzle(client);
    await db.execute(sql`select 1 as ok`);
  } finally {
    await client.end({ timeout: 5 });
  }
}
