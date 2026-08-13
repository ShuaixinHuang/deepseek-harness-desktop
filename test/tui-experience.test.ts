import type { Theme } from "@earendil-works/pi-coding-agent";
import { CURSOR_MARKER, visibleWidth } from "@earendil-works/pi-tui";
import { describe, expect, it } from "vitest";
import {
  highlightImageMarkers,
  minimalStatusParts,
  panelLine,
  renderEditorPlaceholder,
  renderMinimalStatus,
  stripFakeCursorHighlight,
} from "../packages/core/src/tui-experience.js";

const theme = {
  fg: (color: string, text: string) =>
    color === "accent" ? `<accent>${text}</accent>` : text,
  inverse: (text: string) => `<inverse>${text}</inverse>`,
  getBgAnsi: () => "\x1b[48;5;254m",
  getColorMode: () => "256color",
} as unknown as Theme;

describe("DeepSeek-Harness-Desktop Codex-style input presentation", () => {
  it("places the native blinking cursor on the first placeholder character", () => {
    const rendered = renderEditorPlaceholder(theme, true);
    expect(rendered).toBe(`${CURSOR_MARKER}Ask DeepSeek-Harness-Desktop to change, explain, or test code`);
    expect(rendered.slice(CURSOR_MARKER.length)).toMatch(/^Ask/);
  });

  it("removes Pi's steady fake cursor when the native cursor is active", () => {
    expect(stripFakeCursorHighlight(`before${CURSOR_MARKER}\x1b[7mW\x1b[0mrite`)).toBe(
      `before${CURSOR_MARKER}Write`,
    );
  });

  it("keeps the default status compact", () => {
    const details = {
      model: "deepseek-v4-flash",
      effort: "max",
      permission: "auto" as const,
      sandbox: "workspace-write" as const,
      network: false,
      cwd: "/work/deepseek-harness-desktop",
      contextPercent: 4.9,
    };
    const parts = minimalStatusParts(details);
    expect(parts).toEqual(["deepseek-v4-flash  max", "/work/deepseek-harness-desktop"]);
    expect(renderMinimalStatus(52, details, theme)).not.toContain("4.9");
    expect(renderMinimalStatus(52, details, theme)).not.toContain("auto");
  });

  it("only surfaces safety and context exceptions", () => {
    expect(
      minimalStatusParts({
        model: "deepseek-v4-flash",
        effort: "max",
        permission: "plan",
        sandbox: "danger-full-access",
        network: false,
        cwd: "/work/deepseek-harness-desktop",
        contextPercent: 91.2,
      }),
    ).toEqual([
      "deepseek-v4-flash  max",
      "plan",
      "ctx 91%",
      "/work/deepseek-harness-desktop",
    ]);
    expect(
      minimalStatusParts({
        model: "deepseek-v4-flash",
        effort: "max",
        permission: "full",
        sandbox: "danger-full-access",
        network: true,
        cwd: "/work/deepseek-harness-desktop",
        contextPercent: 12,
      }),
    ).toContain("danger full access");
  });

  it("fills a panel row without bringing back a border", () => {
    const rendered = panelLine("> hello", 28, theme);
    expect(visibleWidth(rendered)).toBe(28);
    expect(rendered).toContain("\x1b[48;5;254m");
    expect(rendered).not.toContain("─");
  });

  it("renders pasted image markers as compact accent tokens", () => {
    expect(
      highlightImageMarkers("> [Image #1] explain", [{ index: 1, path: "/tmp/image.png" }], theme),
    ).toBe("> <accent>[Image #1]</accent> explain");
  });

  it("truncates the compact status safely", () => {
    const rendered = renderMinimalStatus(
      18,
      {
        model: "deepseek-v4-flash",
        effort: "max",
        permission: "auto",
        sandbox: "workspace-write",
        network: false,
        cwd: "/a/very/long/workspace",
        contextPercent: 2,
      },
      theme,
    );
    expect(visibleWidth(rendered)).toBeLessThanOrEqual(18);
  });
});
