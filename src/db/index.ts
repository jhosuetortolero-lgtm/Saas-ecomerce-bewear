import "dotenv/config";

import { drizzle } from "drizzle-orm/node-postgres";

import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;

export const hasDatabaseUrl = Boolean(databaseUrl);

const connect = (url: string) => drizzle(url, { schema });

// Sem DATABASE_URL o app ainda sobe: o erro so aparece quando o banco e realmente
// usado, e com uma mensagem clara em vez de um "connection refused" cru.
const missingDatabase = new Proxy({} as ReturnType<typeof connect>, {
  get() {
    throw new Error(
      "DATABASE_URL nao configurada. Preencha o arquivo .env antes de usar o banco.",
    );
  },
});

export const db: ReturnType<typeof connect> = databaseUrl
  ? connect(databaseUrl)
  : missingDatabase;
