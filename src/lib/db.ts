import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;
const isRemote =
  typeof connectionString === "string" &&
  !connectionString.includes("localhost") &&
  !connectionString.includes("127.0.0.1");

const rejectUnauthorized = process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false";

const pool = new Pool({
  connectionString,
  max: 10,
  idleTimeoutMillis: 30000,
  ...(isRemote
    ? {
        ssl: {
          rejectUnauthorized,
          ...(process.env.DB_SSL_CA ? { ca: process.env.DB_SSL_CA } : {}),
        },
      }
    : {}),
});

export default pool;
