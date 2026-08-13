import { describe, expect, it } from "vitest";
import {
  EDITOR_PLACEHOLDER,
  formatThinkingLabel,
  HIDDEN_THINKING_LABEL,
} from "../packages/core/src/tui-experience.js";

describe("DeepSeek-Harness-Desktop runtime UI language", () => {
  it("uses English for the primary editor and thinking labels", () => {
    expect(EDITOR_PLACEHOLDER).toBe("Ask DeepSeek-Harness-Desktop to change, explain, or test code");
    expect(HIDDEN_THINKING_LABEL).toBe("DeepSeek-Harness-Desktop is thinking");
    expect(formatThinkingLabel("DeepSeek V4 Flash")).toBe("DeepSeek V4 Flash is thinking");
    expect(formatThinkingLabel("GPT-5.6 Sol")).toBe("GPT-5.6 Sol is thinking");
  });
});
