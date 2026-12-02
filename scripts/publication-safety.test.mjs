import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const present = (path) => existsSync(new URL(path, root));
const data = read("src/lib/site-data.ts");
const migration = read("migrations/0001_company_profile.sql");

test("public contacts use only verified WhatsApp, Palembang phone, and official emails", () => {
  assert.match(data, /waNumber: "6281212659303"/);
  assert.match(data, /phoneNumber: "6282183965979"/);
  assert.match(data, /emailHq: "ptbsm\.inc@gmail\.com"/);
  assert.match(data, /emailBranch: "ptbsmjakarta\.inc@gmail\.com"/);
  assert.match(data, /phone: null/); // conflicting branch phone number stays unpublished
  // Anti-hallucination: never invent unverified corporate domains
  assert.doesNotMatch(data, /@berjayasuksesmakmur\./i);
  assert.doesNotMatch(migration, /@berjayasuksesmakmur\./i);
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

test("all enhanced documentary photos exist, are under 500 KB, and omit raw NPWP/NIK scans", () => {
  const paths = [
    ...data.matchAll(/(?:image|fallbackImage): "(\/images\/enhanced\/[^"]+)"/g),
  ].map((m) => m[1]);
  assert.ok(paths.length >= 48, `expected >= 48 enhanced asset refs, got ${paths.length}`);
  for (const path of paths) {
    assert.ok(present(`public${path}`), `missing ${path}`);
    const size = statSync(new URL(`public${path}`, root)).size;
    assert.ok(size > 5_000 && size <= 500 * 1024, `${path} out of size budget: ${size}`);
  }
  const enhancedFiles = readdirSync(new URL("public/images/enhanced/", root));
  assert.equal(enhancedFiles.filter((f) => f.endsWith(".webp")).length, 25);
  assert.equal(enhancedFiles.filter((f) => f.endsWith(".jpg")).length, 25);

  // Privacy guard: raw NPWP and personal SKTTK scans stay out of public source & SQL
  assert.doesNotMatch(data, /71\.939\.785\.3-301\.000/);
  assert.doesNotMatch(migration, /71\.939\.785\.3-301\.000/);
  assert.ok(!enhancedFiles.some((f) => /npwp|skttk|echsems-scan/i.test(f)));
});

test("brief forms cannot submit as native GET before the client handler hydrates", () => {
  for (const source of [
    "src/components/site/contact-page.tsx",
    "src/components/site/campaign-page.tsx",
  ]) {
    const code = read(source);
    assert.match(code, /e\.preventDefault\(\)/, source);
    assert.match(code, /setReady\(true\)/, source);
    assert.match(code, /disabled={!ready}/, source);
  }
});

test("SEO sitemap contains all 23 public marketing URLs, excluding internal /erp or old /rspad", () => {
  const sitemap = read("public/sitemap.xml");
  const paths = Array.from(
    sitemap.matchAll(/<loc>https:\/\/berjaya-company-profile\.vercel\.app([^<]*)<\/loc>/g),
    (m) => m[1],
  );
  assert.equal(paths.length, 23);
  for (const required of [
    "/",
    "/profil-perusahaan",
    "/layanan",
    "/portofolio",
    "/galeri",
    "/kontak",
    "/kampanye-instalasi-listrik",
    "/layanan/instalasi",
    "/layanan/fabrikasi-karoseri",
    "/proyek/pendopo-13kv-substation",
    "/proyek/hospital-electrical",
    "/proyek/rig-transmission-ramba",
  ]) {
    assert.ok(paths.includes(required), `missing ${required} in sitemap.xml`);
  }
  assert.ok(!paths.some((p) => p.includes("/erp") || p.includes("/rspad")));
  assert.match(read("public/robots.txt"), /Disallow: \/erp/);
  assert.ok(present("docs/PRD-company-profile-bsm-2026.md"));
});

test("UI/CSS tokens, skip-link accessibility, z-index scale, and executive copywriting stay clean", () => {
  const css = read("src/styles.css");
  assert.match(css, /--color-hero-accent:/);
  assert.match(css, /--color-wa-hover:/);
  assert.match(css, /--color-ok:/);
  assert.match(css, /--shadow-lift:/);
  assert.match(css, /\.skip-link\s*\{[\s\S]*clip:\s*rect\(0,\s*0,\s*0,\s*0\)/);
  assert.match(css, /\.z-nav\s*\{\s*z-index:\s*40;/);
  assert.match(css, /\.z-cta\s*\{\s*z-index:\s*45;/);
  assert.match(css, /\.z-modal\s*\{\s*z-index:\s*100;/);

  for (const uiFile of [
    "src/components/site/home-page.tsx",
    "src/components/site/profile-page.tsx",
    "src/components/site/services-page.tsx",
    "src/components/site/portfolio-page.tsx",
    "src/components/site/gallery-page.tsx",
    "src/components/site/experience-table.tsx",
    "src/components/site/campaign-page.tsx",
    "src/routes/layanan.$slug.tsx",
    "src/routes/proyek.$id.tsx",
  ]) {
    const content = read(uiFile);
    assert.doesNotMatch(content, /Slide \d+/i, `${uiFile} should not expose raw Slide numbers`);
    assert.doesNotMatch(content, /status perlu verifikasi/i, uiFile);
  }
});

