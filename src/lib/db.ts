import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;
const isRemote =
  typeof connectionString === "string" &&
  !connectionString.includes("localhost") &&
  !connectionString.includes("127.0.0.1");
const rejectUnauthorized = process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false";

const globalForPg = globalThis as unknown as { __pgPool?: Pool };

function createPool(): Pool {
  const instance = new Pool({
    connectionString,
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
    query_timeout: 5000,
    statement_timeout: 5000,
    ...(isRemote
      ? {
          ssl: {
            rejectUnauthorized,
            ...(process.env.DB_SSL_CA ? { ca: process.env.DB_SSL_CA } : {}),
          },
        }
      : {}),
  });

  // Prevent unhandled 'error' events on idle clients from crashing the Node process
  instance.on("error", (err) => {
    console.warn("[db-pool] Idle PostgreSQL client error:", err.name || "PoolError");
  });

  return instance;
}

const pool = globalForPg.__pgPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalForPg.__pgPool = pool;
}

export default pool;
