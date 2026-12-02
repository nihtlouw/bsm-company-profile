import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";

const migrationSql = readFileSync(
  new URL("../migrations/0001_company_profile.sql", import.meta.url),
  "utf8",
);
const polishMigrationSql = readFileSync(
  new URL("../migrations/0002_ui_copy_polish.sql", import.meta.url),
  "utf8",
);
const daftarIsiMigrationSql = readFileSync(
  new URL("../migrations/0003_complete_daftar_isi.sql", import.meta.url),
  "utf8",
);
const detailPolishMigrationSql = readFileSync(
  new URL("../migrations/0004_detail_pages_polish.sql", import.meta.url),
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

    // Apply 0002_ui_copy_polish.sql and 0003_complete_daftar_isi.sql.
    await db.exec("BEGIN");
    await db.exec(polishMigrationSql);
    await db.exec("COMMIT");

    await db.exec("BEGIN");
    await db.exec(daftarIsiMigrationSql);
    await db.exec("COMMIT");

    await db.exec("BEGIN");
    await db.exec(detailPolishMigrationSql);
    await db.exec("COMMIT");

    const legacy = await db.query("SELECT name FROM public.services");
    assert.equal(legacy.rows.length, 1);
    assert.equal(legacy.rows[0].name, "legacy-row");

    const services = await db.query(
      "SELECT slug, pillar_code, eyebrow FROM bsm_profile.services ORDER BY sort_order ASC",
    );
    assert.equal(services.rows.length, 7);
    assert.ok(services.rows.every((r) => typeof r.pillar_code === "string" && r.pillar_code.length > 0));
    assert.ok(services.rows.every((r) => !/Slide \d+/i.test(r.eyebrow)));

    const portfolio = await db.query(
      "SELECT id, date_label, source_ref, result_note FROM bsm_profile.portfolio",
    );
    assert.equal(portfolio.rows.length, 43);
    assert.ok(portfolio.rows.some((r) => r.id === "rig-transmission-ramba"));
    assert.ok(portfolio.rows.every((r) => !/Slide \d+/i.test(r.source_ref)));
    assert.ok(portfolio.rows.every((r) => !r.result_note || !/Slide \d+/i.test(r.result_note)));

    const gallery = await db.query("SELECT id, caption FROM bsm_profile.gallery");
    assert.equal(gallery.rows.length, 25);
    assert.ok(gallery.rows.some((r) => r.id === "gal-25"));
    assert.ok(gallery.rows.every((r) => !/Slide \d+/i.test(r.caption)));
  } finally {
    await db.close();
  }
});
