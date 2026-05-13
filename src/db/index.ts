import "dotenv/config";

import { drizzle } from "drizzle-orm/node-postgres";

import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;

export const hasDatabaseUrl = Boolean(databaseUrl);

const missingDatabaseProxy = new Proxy(
  {},
  {
    get() {
      throw new Error(
        "DATABASE_URL nao configurada. Preencha o arquivo .env.local antes de usar o banco.",
      );
    },
  },
) as ReturnType<typeof drizzle>;

export const db = hasDatabaseUrl
  ? drizzle(databaseUrl!, {
      schema,
    })
  : missingDatabaseProxy;
