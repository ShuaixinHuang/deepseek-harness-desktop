import assert from "node:assert/strict";
import { test } from "node:test";
import { needsDesktop, needsRelease } from "./release-plan.mjs";

const before = [{ version: "0.3.6", scripts: { test: "vitest run" } }, { version: "0.3.6" }];
const repository = { type: "git", url: "git+https://github.com/ShuaixinHuang/deepseek-harness-desktop.git" };
const current = [{ ...before[0], repository }, { ...before[1], repository: { ...repository, directory: "packages/core" } }];
const adapter = "packages/http-adapter/src/session-pruner.ts";
const plan = (paths, after = current, privateAdapter = true) => needsRelease(before, after, paths, privateAdapter);

test("a private fix, Desktop packaging and repository metadata leave npm untouched", () => {
  assert.equal(plan([adapter, "apps/desktop/package.json", "package.json", "packages/core/package.json",
    ".github/workflows/ci.yml", "docs/RELEASING.md"]), false);
  assert.equal(plan(["README.md"]), false);
});

test("the private exemption never hides a public change", () => {
  for (const path of ["src/cli.ts", "packages/core/src/rpc.ts", "packages/http-adapter-extra/index.ts"]) {
    assert.throws(() => plan([adapter, path]), /Bump/);
  }
  assert.throws(() => plan([adapter], current, false), /Bump/);
  for (const i of [0, 1]) {
    const changed = structuredClone(current);
    changed[i].dependencies = { runtime: "1.2.3" };
    assert.throws(() => plan([], changed), /Bump/);
  }
});

test("only synchronized versions with matching repository metadata can release", () => {
  const next = current.map(pkg => ({ ...pkg, version: "0.3.7" }));
  assert.throws(() => plan([], [next[0], current[1]]), /must match/);
  assert.equal(plan([adapter, "src/cli.ts"], next), true);
  assert.equal(needsRelease(next, next, [adapter], true), false);
  assert.throws(() => plan([], [next[0], { ...next[1], repository: undefined }]), /repository URLs/);
});

test("only a release or Desktop inputs need the cross-platform builds", () => {
  assert.equal(needsDesktop([adapter, "docs/RELEASING.md"], false), false);
  assert.equal(needsDesktop(["package.json"], true), true);
  for (const file of ["apps/desktop/package.json", "packages/core/package.json",
    "pnpm-lock.yaml", "pnpm-workspace.yaml", ".github/workflows/desktop.yml"]) {
    assert.equal(needsDesktop([file], false), true);
  }
});
