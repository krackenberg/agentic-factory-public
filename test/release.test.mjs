import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { scaffold } from "../scripts/scaffold.mjs";
import { tarball } from "../scripts/public-release.mjs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url)));
for (const preset of ["typescript", "python", "go", "jvm", "dotnet"]) {
  test(preset + " can generate all supported levels", () => {
    for (const level of [3, 4, 5, 6, 7]) {
      const files = scaffold(pkg, level, undefined, preset);
      assert.equal(JSON.parse(files.get("package.json")).devDependencies[pkg.name], tarball(pkg.version));
      if (level >= 5) assert.ok(files.has("docs/testing.md") && files.has("docs/patterns.md"));
      if (level >= 6) assert.doesNotMatch(files.get(".github/workflows/ci.yml"), /npm.pkg.github.com|NODE_AUTH_TOKEN/);
    }
  });
}
