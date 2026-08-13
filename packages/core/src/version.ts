import fs from "node:fs";

interface PackageMetadata {
  version?: unknown;
}

const metadata = JSON.parse(
  fs.readFileSync(new URL("../package.json", import.meta.url), "utf8"),
) as PackageMetadata;

if (typeof metadata.version !== "string" || metadata.version.length === 0) {
  throw new Error("DeepSeek-Harness-Desktop package version is missing");
}

export const DEEPSEEK_HARNESS_DESKTOP_VERSION = metadata.version;
