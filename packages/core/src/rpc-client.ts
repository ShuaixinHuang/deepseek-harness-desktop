import { fileURLToPath } from "node:url";
import {
  RpcClient,
  type RpcClientOptions,
} from "@earendil-works/pi-coding-agent";
import type { SupportedProviderId } from "./providers.js";

export type DeepSeekHarnessDesktopRpcClientOptions = Omit<RpcClientOptions, "cliPath" | "provider"> & {
  /** Model provider for this session. Defaults to DeepSeek. */
  provider?: SupportedProviderId;
};

/**
 * Create a typed client backed by the bundled DeepSeek-Harness-Desktop RPC worker.
 * The caller owns start/stop and can render all events in a graphical interface.
 */
export function createDeepSeekHarnessDesktopRpcClient(options: DeepSeekHarnessDesktopRpcClientOptions = {}): RpcClient {
  return new RpcClient({
    ...options,
    cliPath: getDeepSeekHarnessDesktopRpcEntryPath(),
    provider: options.provider ?? "deepseek",
  });
}

export function getDeepSeekHarnessDesktopRpcEntryPath(): string {
  return fileURLToPath(new URL("./rpc-entry.js", import.meta.url));
}

export { RpcClient };
export type { RpcClientOptions };
