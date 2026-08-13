import process from "node:process";
import pc from "picocolors";
import { ensureFirstRunAuth, runAuthCommand } from "./auth.js";
import { installDeepSeekHarnessDesktopCredentialStore } from "./credential-store.js";
import { createDeepSeekHarnessDesktopExtension } from "./deepseek-harness-desktop-extension.js";
import { initializeDeepSeekHarnessDesktopHome } from "./home.js";
import { installPiLoginSecretMask } from "./pi-login-mask.js";
import { installPiMarkdownCodeBlocks } from "./pi-markdown.js";
import { parseSupportedProviderId, type SupportedProviderId } from "./providers.js";
import { parseRuntimeArgs, printDeepSeekHarnessDesktopHelp } from "./runtime-options.js";
import { installDeepSeekHarnessDesktopRuntimeBranding } from "./runtime-branding.js";
import { ensureDeepSeekHarnessDesktopUiDefaults } from "./ui-defaults.js";
import { DEEPSEEK_HARNESS_DESKTOP_VERSION } from "./version.js";
import {
  parseWindowsSandboxLifecycleCommand,
  runWindowsSandboxLifecycle,
} from "./windows-sandbox.js";

/** Run one DeepSeek-Harness-Desktop CLI, JSON, or RPC process using the shared runtime. */
export async function runDeepSeekHarnessDesktop(argv: string[]): Promise<void> {
  const windowsSandboxCommand = parseWindowsSandboxLifecycleCommand(argv);
  if (windowsSandboxCommand) {
    runWindowsSandboxLifecycle(windowsSandboxCommand);
    return;
  }
  const parsed = parseRuntimeArgs(argv);
  if (parsed.help) {
    printDeepSeekHarnessDesktopHelp();
    return;
  }
  if (parsed.version) {
    process.stdout.write(`${DEEPSEEK_HARNESS_DESKTOP_VERSION}\n`);
    return;
  }
  process.chdir(parsed.options.cwd);
  const agentDirectory = await initializeDeepSeekHarnessDesktopHome();
  process.env.PI_TELEMETRY ??= "0";
  process.env.PI_SKIP_VERSION_CHECK ??= "1";
  await ensureDeepSeekHarnessDesktopUiDefaults(agentDirectory);

  const authCommand = parseAuthCommand(argv);
  if (authCommand) {
    await runAuthCommand(authCommand.command, {
      ...parsed.options,
      providerId: authCommand.providerId ?? parsed.options.providerId,
    });
    return;
  }
  await ensureFirstRunAuth({
    providerId: parsed.options.providerId,
    piArgs: parsed.piArgs,
  });
  installPiLoginSecretMask();
  installPiMarkdownCodeBlocks();
  installDeepSeekHarnessDesktopRuntimeBranding();
  await installDeepSeekHarnessDesktopCredentialStore();

  const { main } = await import("@earendil-works/pi-coding-agent");
  await main(parsed.piArgs, {
    extensionFactories: [createDeepSeekHarnessDesktopExtension(parsed.options)],
  });
}

/** Process-oriented wrapper used by the terminal and bundled RPC entry points. */
export async function runDeepSeekHarnessDesktopProcess(argv: string[]): Promise<void> {
  try {
    await runDeepSeekHarnessDesktop(argv);
  } catch (error) {
    process.stderr.write(`${pc.red("error:")} ${formatDeepSeekHarnessDesktopError(error)}\n`);
    process.exitCode = 1;
  }
}

export function formatDeepSeekHarnessDesktopError(error: unknown): string {
  if (error instanceof Error) {
    if (error.name === "ZodError") return error.message;
    return error.message;
  }
  return String(error);
}

interface AuthCommand {
  command: "login" | "logout" | "status";
  providerId?: SupportedProviderId;
}

function parseAuthCommand(argv: string[]): AuthCommand | undefined {
  const command = argv[0];
  if (command === "login" || command === "logout") {
    return {
      command,
      ...(argv[1] ? { providerId: parseSupportedProviderId(argv[1]) } : {}),
    };
  }
  if (command === "auth" && argv[1] === "status") {
    return {
      command: "status",
      ...(argv[2] ? { providerId: parseSupportedProviderId(argv[2]) } : {}),
    };
  }
  return undefined;
}
