export {
  formatDeepSeekHarnessDesktopError,
  runDeepSeekHarnessDesktop,
  runDeepSeekHarnessDesktopProcess,
} from "./cli-runtime.js";
export { createDeepSeekHarnessDesktopExtension } from "./deepseek-harness-desktop-extension.js";
export {
  createDeepSeekHarnessDesktopRpcClient,
  getDeepSeekHarnessDesktopRpcEntryPath,
  RpcClient,
  type DeepSeekHarnessDesktopRpcClientOptions,
  type RpcClientOptions,
} from "./rpc-client.js";
export {
  authenticateProvider,
  getDeepSeekHarnessDesktopAgentDir,
  getDeepSeekHarnessDesktopAuthPath,
  hasDeepSeekEnvironmentKey,
  hasStoredDeepSeekKey,
  hasStoredProviderCredential,
  removeStoredDeepSeekKey,
  removeStoredProviderCredential,
  runAuthCommand,
  saveDeepSeekKey,
  saveProviderApiKey,
  validateDeepSeekKey,
  type ApiKeyProviderId,
  type KeyValidation,
  type ProviderLoginResult,
} from "./auth.js";
export type { AuthEvent, AuthInteraction, AuthPrompt } from "@earendil-works/pi-ai";
export {
  createDeepSeekHarnessDesktopCredentialStore,
  FileCredentialStore,
  installDeepSeekHarnessDesktopCredentialStore,
  KeyringCredentialStore,
  type CreateCredentialStoreOptions,
  type DeepSeekHarnessDesktopKeyringFactory,
} from "./credential-store.js";
export {
  getDeepSeekHarnessDesktopArchivedSessionsDir,
  getDeepSeekHarnessDesktopHome,
  getDeepSeekHarnessDesktopSessionsDir,
  initializeDeepSeekHarnessDesktopHome,
  migrateLegacyDeepSeekHarnessDesktopHome,
  partitionExistingSessions,
  partitionSessionFile,
  type PartitionedSessionPath,
} from "./home.js";
export {
  DeepSeekHarnessDesktopStateStore,
  getDeepSeekHarnessDesktopStatePath,
  indexDeepSeekHarnessDesktopSession,
  listDeepSeekHarnessDesktopThreads,
  type DeepSeekHarnessDesktopThread,
  type ListThreadOptions,
} from "./state.js";
export {
  DEFAULT_DEEPSEEK_BASE_URL,
  getDeepSeekHarnessDesktopStorageSettings,
  getDeepSeekHarnessDesktopSettingsPath,
  getStoredDeepSeekBaseUrl,
  normalizeDeepSeekBaseUrl,
  saveDeepSeekBaseUrl,
  type CredentialStoreMode,
  type DeepSeekHarnessDesktopStorageSettings,
  type HistoryPersistence,
} from "./settings.js";
export {
  MODEL_CREDENTIAL_ENV_KEYS,
  SUPPORTED_PROVIDER_IDS,
  defaultEffortForProvider,
  defaultModelForProvider,
  getStoredModelSelection,
  isSupportedProviderId,
  parseSupportedProviderId,
  providerDisplayName,
  providerEnvironmentKey,
  stripModelCredentialEnvironment,
  type StoredModelSelection,
  type SupportedProviderId,
} from "./providers.js";
export {
  parseRuntimeArgs,
  printDeepSeekHarnessDesktopHelp,
  sandboxModeSchema,
  type DeepSeekHarnessDesktopRuntimeOptions,
  type ParsedRuntimeArgs,
  type SandboxMode,
} from "./runtime-options.js";
export {
  PERSONALIZATION_TONE_IDS,
  buildPersonalizationPrompt,
  composePersonalizedSystemPrompt,
  loadPersonalizationPrompt,
  type PersonalizationPreferences,
  type PersonalizationTone,
} from "./personalization.js";
export { DEEPSEEK_HARNESS_DESKTOP_VERSION } from "./version.js";
