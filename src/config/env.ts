import { z } from "zod";

const databaseUrl = z
  .string()
  .regex(/^postgres(ql)?:\/\//, "DATABASE_URL precisa ser uma URL PostgreSQL.");

const envSchema = z.object({
  DATABASE_URL: databaseUrl,
});

export function getDatabaseUrl(): string {
  const parsed = envSchema.safeParse({
    DATABASE_URL: process.env.DATABASE_URL,
  });

  if (!parsed.success) {
    throw new Error(
      "DATABASE_URL ausente ou inválida. Copie .env.example para .env.local antes de conectar ao PostgreSQL.",
    );
  }

  return parsed.data.DATABASE_URL;
}
