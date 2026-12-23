import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";

const manifests = ["package.json", "packages/core/package.json"];
const repository = "git+https://github.com/ShuaixinHuang/deepseek-harness-desktop.git";
const nonRuntime = /^(?:\.github\/|docs\/|apps\/desktop\/|README(?:\.zh-CN)?\.md$|pnpm-lock\.yaml$|pnpm-workspace\.yaml$)/;

function comparable(manifest, index) {
  const copy = structuredClone(manifest);
  const expected = { type: "git", url: repository };
  if (index === 1) expected.directory = "packages/core";
  // Backfill the canonical repository metadata without releasing an unchanged runtime.
  if (isDeepStrictEqual(copy.repository, expected)) delete copy.repository;
  if (index === 0 && copy.scripts) {
    for (const key of Object.keys(copy.scripts)) {
      if (key.startsWith("desktop:")) delete copy.scripts[key];
    }
    if (copy.scripts.test === "vitest run --exclude=apps/desktop/**") copy.scripts.test = "vitest run";
  }
  return copy;
}

export function needsRelease(before, after, paths, privateAdapter) {
  const [cli, core] = after;
  if (!cli.version || cli.version !== core.version) throw new Error("CLI and Core versions must match.");
  if (before[0].version !== before[1].version) throw new Error("Inconsistent base versions.");
  if (cli.version !== before[0].version) {
    if (after.some(pkg => pkg.repository?.url !== repository)) {
      throw new Error("Check the public packages' repository URLs before publishing.");
    }
    return true;
  }

  const changed = paths.filter(file => !manifests.includes(file) && !nonRuntime.test(file)
    && !(privateAdapter && file.startsWith("packages/http-adapter/")));
  for (const [index, file] of manifests.entries()) {
    const prev = before[index];
    const next = after[index];
    if ((prev.repository && !next.repository) ||
        !isDeepStrictEqual(comparable(prev, index), comparable(next, index))) changed.push(file);
  }
  if (changed.length) throw new Error("Bump CLI and Core versions for changes to: " + changed.join(", "));
  return false;
}

// Mirror desktop.yml path filters on main. A public release always builds all three platforms.
export function needsDesktop(paths, release) {
  return release || paths.some(file =>
    file.startsWith("apps/desktop/") || file.startsWith("packages/core/") ||
    ["pnpm-lock.yaml", "pnpm-workspace.yaml", ".github/workflows/desktop.yml"].includes(file));
}

function main() {
  const base = process.env.BASE_SHA;
  if (!/^[a-f0-9]{40}$/.test(base) || /^0+$/.test(base)) throw new Error("Missing comparison commit.");
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
  const before = manifests.map(file => JSON.parse(git("show", base + ":" + file)));
  const after = manifests.map(file => JSON.parse(readFileSync(file, "utf8")));
  // A move into a private directory must still report the public source deletion.
  const paths = git("diff", "--no-renames", "--name-only", "-z", base, "HEAD")
    .split("\0").filter(Boolean);
  const adapter = JSON.parse(readFileSync("packages/http-adapter/package.json", "utf8"));
  const release = needsRelease(before, after, paths, adapter.private === true);
  console.log("CLI/Core " + after[0].version + (release ? " selected for release" : " unchanged, skipping publication"));
  appendFileSync(process.env.GITHUB_OUTPUT, "release=" + release + "\ndesktop=" + needsDesktop(paths, release) + "\n");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
