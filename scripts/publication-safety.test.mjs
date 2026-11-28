import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const present = (path) => existsSync(new URL(path, root));
const data = read("src/lib/site-data.ts");
const manifest = JSON.parse(read("scripts/photo-candidates-2026.json"));

test("public contacts separate user-confirmed WhatsApp and sourced office telephone", () => {
  assert.match(data, /waNumber: "6281212659303"/);
  assert.match(data, /phoneNumber: "6282183965979"/);
  assert.doesNotMatch(data, /email: "[^"]+"/);
  assert.match(data, /phone: null/); // conflicting branch number stays unpublished
  for (const source of [
    "src/components/site/home-page.tsx",
    "src/components/site/chrome.tsx",
    "src/components/site/profile-page.tsx",
    "src/lib/seo.ts",
  ]) {
    assert.doesNotMatch(read(source), /mailto:/, source);
    assert.doesNotMatch(read(source), /COMPANY\.email|office\.email/, source);
  }
});

test("profile download and previews point to files generated for this edition", () => {
  const [, url] = data.match(/PROFILE_PDF = "(\/[^"]+\.pdf)"/) ?? [];
  assert.equal(url, "/company-profile-public-2026.pdf");
  const pdf = readFileSync(new URL(`public${url}`, root));
  assert.equal(pdf.subarray(0, 4).toString(), "%PDF");
  assert.ok(pdf.length > 20_000);
  assert.match(data, /PROFILE_FILENAME = "BSM_Profil_Publik_2026\.pdf"/);
  for (let n = 1; n <= 5; n++) assert.ok(present(`public/images/profile/p${n}.jpg`));
  for (let n = 6; n <= 8; n++) assert.ok(!present(`public/images/profile/p${n}.jpg`));
  assert.equal(
    readFileSync(new URL("public/company-profile-public-safe-2025.pdf", root))
      .subarray(0, 4)
      .toString(),
    "%PDF",
  );
});

test("all illustrations referenced by site-data exist; unlicensed legacy photos are absent", () => {
  const paths = [
    ...data.matchAll(/(?:image|fallbackImage): "(\/images\/documented-work\/[^"]+)"/g),
  ].map((m) => m[1]);
  assert.ok(paths.length >= 8);
  for (const path of paths) {
    assert.match(path, /\.svg$/);
    assert.ok(present(`public${path}`), `missing ${path}`);
  }
  const documentDir = new URL("public/images/documented-work/", root);
  assert.deepEqual(
    readdirSync(documentDir).filter((p) => /\.(?:jpg|jpeg|png|webp)$/i.test(p)),
    [],
  );
  const imageDir = new URL("public/images/", root);
  assert.deepEqual(
    readdirSync(imageDir).filter((p) => /^gallery-|^project-rspad/.test(p)),
    [],
  );
});

test("photo processing is gated by evidence and never publishes pending candidates", () => {
  assert.equal(manifest.candidates.length, 4);
  for (const item of manifest.candidates) {
    assert.equal(item.approved_for_web, false);
    assert.equal(item.permission_ref, "");
    assert.equal(item.location_verified, false);
    assert.equal(item.visual_review_passed, false);
  }
  assert.ok(!present("public/images/approved-work/"));
});

test("brief forms cannot submit as native GET before the WhatsApp handler hydrates", () => {
  for (const source of [
    "src/components/site/home-page.tsx",
    "src/components/site/campaign-page.tsx",
  ]) {
    const code = read(source);
    assert.match(code, /e\.preventDefault\(\)/, source);
    assert.match(code, /setReady\(true\)/, source);
    assert.match(code, /<Button type="submit" size="block"[^>]*disabled={!ready}>/, source);
  }
});

test("SEO sitemap contains only the existing marketing URLs, not demo ERP or old RSPAD", () => {
  const sitemap = read("public/sitemap.xml");
  const paths = Array.from(
    sitemap.matchAll(/<loc>https:\/\/berjaya-company-profile\.vercel\.app([^<]*)<\/loc>/g),
    (m) => m[1],
  );
  assert.equal(paths.length, 11);
  assert.ok(paths.includes("/proyek/hospital-electrical"));
  assert.ok(!paths.some((p) => p.includes("/erp") || p.includes("/rspad")));
  assert.match(read("public/robots.txt"), /Disallow: \/erp/);
});
