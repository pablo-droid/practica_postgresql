import { Pool } from "pg";

/**
 * `true` when the database runs on the same machine, where TLS is not used.
 * @type {boolean}
 */
const isLocal = process.env.DB_HOST === '127.0.0.1' || process.env.DB_HOST === 'localhost';

/**
 * Shared PostgreSQL connection pool. Reads its configuration from
 * `DB_USER`, `DB_HOST`, `DB_DATABASE`, `DB_PASSWORD` and `DB_PORT`.
 *
 * TLS is enabled automatically for remote hosts (the usual requirement of
 * managed providers such as Render, Railway, Neon or Supabase) and disabled
 * for `localhost` / `127.0.0.1`. Note that `rejectUnauthorized: false`
 * encrypts the connection but skips certificate validation; provide a CA
 * (`ca` option) if the provider requires strict verification.
 * @type {import("pg").Pool}
 */
export const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    ssl: isLocal ? false : { rejectUnauthorized: false }
});
