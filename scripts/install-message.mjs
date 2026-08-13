import path from "node:path";
import { fileURLToPath } from "node:url";

export function formatInstallSuccess(version) {
  return `
DeepSeek-Harness-Desktop v${version} installed successfully.

Get started:
  cd your-project
  deepseek-harness-desktop

The first launch will guide you through model provider setup.
Run deepseek-harness-desktop --help to see all commands.

`;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const version = process.argv[2];
  if (!version) throw new Error("DeepSeek-Harness-Desktop version is required");
  process.stdout.write(formatInstallSuccess(version));
}
