import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";

const migrationSql = readFileSync(
  new URL("../migrations/0001_company_profile.sql", import.meta.url),
  "utf8",
);

test("0001_company_profile.sql applies cleanly alongside legacy public.services tables", async () => {
  const db = new PGlite();
  try {
    // Simulate a pre-existing Neon database that already owns incompatible
    // public.* tables (e.g. `services` without `pillar_code`).
    await db.exec(`
      CREATE TABLE public.services (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL
      );
      INSERT INTO public.services (name) VALUES ('legacy-row');
    `);

    await db.exec("BEGIN");
    await db.exec(migrationSql);
    await db.exec("COMMIT");

    // Re-running must also be idempotent via ON CONFLICT DO UPDATE.
    await db.exec("BEGIN");
    await db.exec(migrationSql);
    await db.exec("COMMIT");

    const legacy = await db.query("SELECT name FROM public.services");
    assert.equal(legacy.rows.length, 1);
    assert.equal(legacy.rows[0].name, "legacy-row");

    const services = await db.query(
      "SELECT slug, pillar_code FROM bsm_profile.services ORDER BY sort_order ASC",
    );
    assert.equal(services.rows.length, 7);
    assert.ok(services.rows.every((r) => typeof r.pillar_code === "string" && r.pillar_code.length > 0));

    const portfolio = await db.query("SELECT count(*)::int AS n FROM bsm_profile.portfolio");
    assert.equal(portfolio.rows[0].n, 42);

    const gallery = await db.query("SELECT count(*)::int AS n FROM bsm_profile.gallery");
    assert.equal(gallery.rows[0].n, 24);
  } finally {
    await db.close();
  }
});
