import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL("../", import.meta.url));
const readJson = (rel) => JSON.parse(readFileSync(new URL(`../${rel}`, import.meta.url), "utf8"));

test("exports/berjaya-company-profile shim exists and is not gitignored", () => {
  const files = [
    "exports/berjaya-company-profile/package.json",
    "exports/berjaya-company-profile/vercel.json",
    "exports/berjaya-company-profile/vercel-build.sh",
    "exports/berjaya-company-profile/README.md",
  ];
  for (const rel of files) {
    assert.ok(existsSync(new URL(`../${rel}`, import.meta.url)), `missing ${rel}`);
  }

  // `git check-ignore` exits 1 when none of the paths are ignored.
  let ignored = "";
  try {
    ignored = execFileSync("git", ["check-ignore", ...files], {
      cwd: rootDir,
      encoding: "utf8",
    });
  } catch (err) {
    assert.equal(err.status, 1, `unexpected git check-ignore failure: ${err.message}`);
  }
  assert.equal(ignored.trim(), "");
});

test("shim vercel.json and package.json align with root Node 22 and Build Output API v3", () => {
  const rootPkg = readJson("package.json");
  const shimPkg = readJson("exports/berjaya-company-profile/package.json");
  const rootVercel = readJson("vercel.json");
  const shimVercel = readJson("exports/berjaya-company-profile/vercel.json");

  assert.equal(shimPkg.engines.node, rootPkg.engines.node);
  assert.equal(shimVercel.framework, null);
  assert.equal(rootVercel.framework, null);
  assert.equal(shimPkg.scripts.build, shimVercel.buildCommand);
});
