import { describe, expect, it, vi } from "vitest";
import { InteractiveMode } from "@earendil-works/pi-coding-agent";
import {
  installDeepSeekHarnessDesktopRuntimeBranding,
  sanitizeDeepSeekHarnessDesktopRuntimeText,
} from "../packages/core/src/runtime-branding.js";

describe("DeepSeek-Harness-Desktop runtime branding", () => {
  it("removes implementation branding from user-facing messages", () => {
    expect(
      sanitizeDeepSeekHarnessDesktopRuntimeText(
        "Project .pi resources are ignored. Restart pi. π - workspace",
      ),
    ).toBe("Project .deepseek-harness-desktop resources are ignored. Restart DeepSeek-Harness-Desktop. DeepSeek-Harness-Desktop - workspace");
  });

  it("owns the terminal title", () => {
    installDeepSeekHarnessDesktopRuntimeBranding();
    const setTitle = vi.fn();
    const runtime = {
      ui: { terminal: { setTitle } },
      sessionManager: {
        getCwd: () => "/work/my-project",
        getSessionName: () => "refactor",
      },
    };

    const updateTitle = (
      InteractiveMode.prototype as unknown as {
        updateTerminalTitle(this: typeof runtime): void;
      }
    ).updateTerminalTitle;
    updateTitle.call(runtime);

    expect(setTitle).toHaveBeenCalledWith("DeepSeek-Harness-Desktop — refactor — my-project");
  });
});
