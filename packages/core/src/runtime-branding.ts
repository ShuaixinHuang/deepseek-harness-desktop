import path from "node:path";
import {
  hasTrustRequiringProjectResources,
  InteractiveMode,
} from "@earendil-works/pi-coding-agent";
import { Spacer, Text } from "@earendil-works/pi-tui";

const PATCH_MARKER = Symbol.for("deepseek-harness-desktop.runtime-branding");

interface RuntimeInteractiveMode {
  ui: {
    terminal: {
      setTitle(title: string): void;
    };
  };
  sessionManager: {
    getCwd(): string;
    getSessionName(): string | undefined;
  };
  settingsManager: {
    isProjectTrusted(): boolean;
  };
  chatContainer: {
    children: unknown[];
    addChild(child: unknown): void;
  };
}

interface RuntimeInteractivePrototype {
  [PATCH_MARKER]?: boolean;
  updateTerminalTitle(this: RuntimeInteractiveMode): void;
  renderProjectTrustWarningIfNeeded(this: RuntimeInteractiveMode): void;
  showStatus(message: string): void;
  showWarning(message: string): void;
  showError(message: string): void;
}

/** Keep implementation-library names out of the end-user DeepSeek-Harness-Desktop interface. */
export function sanitizeDeepSeekHarnessDesktopRuntimeText(text: string): string {
  return text
    .replace(/\.pi\b/giu, ".deepseek-harness-desktop")
    .replace(/\bpi\b/giu, "DeepSeek-Harness-Desktop")
    .replace(/π/gu, "DeepSeek-Harness-Desktop");
}

export function installDeepSeekHarnessDesktopRuntimeBranding(): void {
  const prototype = InteractiveMode.prototype as unknown as RuntimeInteractivePrototype;
  if (prototype[PATCH_MARKER]) return;
  prototype[PATCH_MARKER] = true;

  prototype.updateTerminalTitle = function (): void {
    const cwd = path.basename(this.sessionManager.getCwd());
    const session = this.sessionManager.getSessionName();
    this.ui.terminal.setTitle(session ? `DeepSeek-Harness-Desktop — ${session} — ${cwd}` : `DeepSeek-Harness-Desktop — ${cwd}`);
  };

  prototype.renderProjectTrustWarningIfNeeded = function (): void {
    const cwd = this.sessionManager.getCwd();
    if (this.settingsManager.isProjectTrusted() || !hasTrustRequiringProjectResources(cwd)) {
      return;
    }
    if (this.chatContainer.children.length > 0) {
      this.chatContainer.addChild(new Spacer(1));
    }
    this.chatContainer.addChild(
      new Text(
        "This project is not trusted. Project-local DeepSeek-Harness-Desktop settings, packages, and extensions are disabled. Use /trust to save a decision, then restart DeepSeek-Harness-Desktop.",
        1,
        0,
      ),
    );
  };

  for (const method of ["showStatus", "showWarning", "showError"] as const) {
    const original = prototype[method];
    prototype[method] = function (message: string): void {
      original.call(this, sanitizeDeepSeekHarnessDesktopRuntimeText(message));
    };
  }
}
