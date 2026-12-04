// Creates a superadmin, or resets the password of an existing one.
// Usage: node scripts/create-admin.mjs [<username> <password> [name]]
// With no arguments it uses SUPERADMIN_EMAIL and SUPERADMIN_PASSWORD from .env.
import bcrypt from "bcryptjs";
import pg from "pg";
import { loadEnv } from "./env.mjs";

const env = loadEnv();
const [username = env.SUPERADMIN_EMAIL, password = env.SUPERADMIN_PASSWORD, name = "Super Admin"] = process.argv.slice(2);
if (!username || !password || password.length < 8) {
  console.error("Usage: node scripts/create-admin.mjs <username> <password (min 8 chars)> [name]");
  process.exit(1);
}
const client = new pg.Client({ connectionString: env.Direct_connection_str, ssl: { rejectUnauthorized: false } });
await client.connect();
const hash = await bcrypt.hash(password, 10);
await client.query(
  `insert into admins (username, name, password_hash) values ($1, $2, $3)
   on conflict (username) do update set password_hash = excluded.password_hash, is_active = true`,
  [username.toLowerCase(), name, hash],
);
console.log(`Superadmin "${username.toLowerCase()}" is ready.`);
await client.end();
