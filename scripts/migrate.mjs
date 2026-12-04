// Applies migrations/*.sql in order, once each. Usage: node scripts/migrate.mjs
import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { loadEnv } from "./env.mjs";

const env = loadEnv();
const client = new pg.Client({ connectionString: env.Direct_connection_str, ssl: { rejectUnauthorized: false } });
await client.connect();
await client.query("create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())");
const done = new Set((await client.query("select name from _migrations")).rows.map((r) => r.name));

for (const file of fs.readdirSync("migrations").filter((f) => f.endsWith(".sql")).sort()) {
  if (done.has(file)) continue;
  const sql = fs.readFileSync(path.join("migrations", file), "utf8");
  try {
    await client.query("begin");
    await client.query(sql);
    await client.query("insert into _migrations (name) values ($1)", [file]);
    await client.query("commit");
    console.log("applied", file);
  } catch (e) {
    await client.query("rollback");
    console.error("failed", file, e.message);
    process.exitCode = 1;
    break;
  }
}
await client.query("alter table _migrations enable row level security");
await client.end();
