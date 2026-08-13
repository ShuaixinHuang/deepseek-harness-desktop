import path from "node:path";
import { z } from "zod";
import {
  DEFAULT_DEEPSEEK_BASE_URL,
  getStoredDeepSeekBaseUrl,
  normalizeDeepSeekBaseUrl,
} from "./settings.js";

export const effortSchema = z.enum(["low", "high", "max"]);
export type Effort = z.infer<typeof effortSchema>;
export const transportSchema = z.enum(["responses", "chat"]);
export type ModelTransport = z.infer<typeof transportSchema>;
export const harnessSchema = z.enum(["minimal", "safe"]);
export type HarnessMode = z.infer<typeof harnessSchema>;
export const permissionSchema = z.enum(["plan", "ask", "auto", "full"]);
export type PermissionMode = z.infer<typeof permissionSchema>;

export interface AppConfig {
  workspace: string;
  apiKey: string;
  baseUrl: string;
  modelId: string;
  effort: Effort;
  transport: ModelTransport;
  harness: HarnessMode;
  permission: PermissionMode;
  webSearch: boolean;
  resume: boolean;
  verbose: boolean;
}

export interface CliOptions {
  cwd?: string;
  baseUrl?: string;
  model?: string;
  effort?: string;
  transport?: string;
  harness?: string;
  permission?: string;
  web?: boolean;
  yes?: boolean;
  resume?: boolean;
  verbose?: boolean;
}

export function loadConfig(options: CliOptions): AppConfig {
  const workspace = path.resolve(options.cwd ?? process.cwd());
  const apiKey = process.env.DEEPSEEK_API_KEY?.trim() ?? "";
  const effort = effortSchema.parse(options.effort ?? process.env.DEEPSEEK_HARNESS_DESKTOP_EFFORT ?? "max");
  const transport = transportSchema.parse(
    options.transport ?? process.env.DEEPSEEK_HARNESS_DESKTOP_TRANSPORT ?? "responses",
  );
  const harness = harnessSchema.parse(options.harness ?? process.env.DEEPSEEK_HARNESS_DESKTOP_HARNESS ?? "minimal");
  const permission = options.yes
    ? "full"
    : permissionSchema.parse(options.permission ?? process.env.DEEPSEEK_HARNESS_DESKTOP_PERMISSION ?? "auto");

  return {
    workspace,
    apiKey,
    baseUrl: normalizeDeepSeekBaseUrl(
      options.baseUrl ??
        process.env.DEEPSEEK_BASE_URL ??
        getStoredDeepSeekBaseUrl() ??
        DEFAULT_DEEPSEEK_BASE_URL,
    ),
    modelId: options.model ?? process.env.DEEPSEEK_HARNESS_DESKTOP_MODEL ?? "deepseek-v4-flash",
    effort,
    transport,
    harness,
    permission,
    webSearch: options.web ?? false,
    resume: options.resume ?? true,
    verbose: options.verbose ?? false,
  };
}
