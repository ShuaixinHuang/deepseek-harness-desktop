<p align="center">
  <img src="assets/deepseek-harness-desktop-logo.svg" width="144" alt="DeepSeek-Harness-Desktop block-whale logo">
</p>

# DeepSeek-Harness-Desktop

<p align="center">
  A local-first, desktop-first coding-agent harness with DeepSeek defaults.
</p>

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="LICENSE">MIT License</a> ·
  <a href="docs/COMPARISON.en.md">Comparison</a>
</p>

DeepSeek-Harness-Desktop is a desktop-first agent harness, positioned as the native desktop counterpart to
[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (`dsh`). DeepSeek Harness arrived in August 2026
as a v0.1 developer preview: a Web UI launched with `npx @deepseek-ai/dsh web`, an everything-is-a-plugin
architecture, and an explicit promise of breaking changes. DeepSeek-Harness-Desktop keeps the same DeepSeek-first,
local-first philosophy but ships it as a real desktop experience — a native Electron app plus a terminal client, with
no browser tab, no plugin shop, and no moving foundation to track.

It keeps DeepSeek V4 Flash as its economical default, with built-in support for Codex, OpenAI, Anthropic, OpenRouter,
Z.AI, Kimi, MiniMax, xAI, and OpenCode Zen Go. Sessions live as local tree-shaped JSONL you can resume, fork, and
replay. Commands run inside an OS sandbox with network blocked by default, and every successful patch creates a
durable, conflict-safe checkpoint.

## Desktop app

<p align="center">
  <img src="docs/assets/deepseek-harness-desktop.png" width="1200" alt="DeepSeek-Harness-Desktop conversation view">
</p>

## Terminal app

<p align="center">
  <img src="docs/assets/deepseek-harness-desktop-terminal.png" width="1200" alt="DeepSeek-Harness-Desktop terminal interface">
</p>

Download **DeepSeek-Harness-Desktop v0.1.0** from the project's release page (DMG for macOS, installer EXE for
Windows, and DEB/RPM for Linux).

## Why DeepSeek-Harness-Desktop

DeepSeek Harness proved the demand for a DeepSeek-native agent harness. DeepSeek-Harness-Desktop takes the parts
that matter and delivers them as a product you install, not a dev-preview stack you assemble:

| Dimension | DeepSeek-Harness-Desktop | DeepSeek Harness (`dsh`) |
| --- | --- | --- |
| Form factor | Native Electron desktop app + terminal TUI | Web UI (`npx @deepseek-ai/dsh web`) opened in a browser tab |
| Install | Signed installers for macOS, Windows, Linux | Node.js + npm launcher; v0.1 developer preview |
| Default model | DeepSeek V4 Flash with the minimal harness | Model adapters composed as plugins |
| Sessions | Local tree-shaped JSONL; resume / fork / replay | Append-only session log with Trajectory replay |
| Safety | OS sandbox, network off by default, checkpoints | Sandbox, permissions and storage composed as plugins |
| Runtime | Local, inspectable, MIT-licensed runtime | Cordis plugin kernel, MIT-licensed, breaking changes expected |

- **Desktop-first, not Web-UI-first.** The conversation view, diff review, and settings live in the app you launch,
  with a full terminal client for headless and scripting work.
- **DeepSeek-first, not DeepSeek-only.** DeepSeek V4 Flash remains the default, with its dedicated Responses
  adapter, native free-form `apply_patch`, and optional server-side Web Search. Switch to Codex, OpenAI, Anthropic,
  OpenRouter, Z.AI, Kimi, MiniMax, Grok, or OpenCode Zen Go without changing tools or sessions.
- **Minimal harness as the main path.** The default runtime exposes the same minimal tool surface DeepSeek used to
  benchmark V4 Flash (`exec_command` + `apply_patch`), so the model spends less time choosing between overlapping
  tools. A `safe` harness with explicit file read, file search, and language diagnostics is one flag away.
- **Traceable runs.** Every message, reasoning item, and tool result is recorded in local JSONL. Resume, fork,
  compact, and replay all operate on the same transcript.
- **Vision when the model supports it.** Paste an image in the TUI or pass an image as `@file`; models such as
  GPT-5.6 receive the actual image attachment while text-only DeepSeek models fail clearly.
- **Cost-aware by design.** DeepSeek's 1M context and disk prefix cache are reflected in the runtime; `/status`
  reports context, cache hits, tokens, reasoning, and estimated cost. See current
  [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing/).
- **Parallel work with clear ownership.** Explorer, implementer, reviewer, and tester roles run with up to four
  tasks in parallel. Implementers work in isolated Git worktrees; the primary agent owns integration and final
  validation.
- **Local control.** Sessions stay on disk as tree-shaped JSONL. Commands run in an OS sandbox with network blocked
  by default, API keys are removed from child-process environments, and every successful patch creates a durable,
  conflict-safe checkpoint.
- **No workflow reset.** DeepSeek-Harness-Desktop understands `AGENTS.md` and `CLAUDE.md`, and supports Agent Skills,
  MCP, hooks, project trust, background jobs, JSONL/CI, RPC, and a VS Code entry point.

For an evidence-based comparison with DeepSeek Harness and the established Claude Code / Codex, see
[DeepSeek-Harness-Desktop compared](docs/COMPARISON.en.md). We do not claim that a feature checklist makes
DeepSeek-Harness-Desktop universally better — the project is designed to be measured on real repository tasks by
success rate, time, cost, safety, and human intervention.

## Quick start

Requirements: Node.js 22.19+ and Git. DeepSeek-Harness-Desktop also uses `rg`; the installer prepares pnpm and installs
ripgrep through Homebrew when available.

Install from npm:

```bash
npm install -g deepseek-harness-desktop
```

Alternatively, install the latest source build:

```bash
curl -fsSL <your-repo-raw-url>/scripts/install.sh | sh
```

Make sure `~/.local/bin` is on your `PATH`, then start DeepSeek-Harness-Desktop:

```bash
deepseek-harness-desktop -C /path/to/project
```

On a fresh installation, enter `/login` in the TUI and choose a provider. DeepSeek-Harness-Desktop completes
authentication and selects that provider's default model. DeepSeek remains the default for
non-interactive commands and explicit provider-free configuration.

| Provider | ID | Authentication |
| --- | --- | --- |
| DeepSeek | `deepseek` | API key |
| OpenAI Codex | `openai-codex` | Eligible ChatGPT plan |
| OpenAI | `openai` | API key |
| Anthropic | `anthropic` | Claude account or API key |
| OpenRouter | `openrouter` | OpenRouter account or API key |
| Z.AI Coding Plan | `zai` | API key |
| Kimi For Coding | `kimi-coding` | Kimi Code account or API key |
| MiniMax | `minimax` | API key |
| xAI / Grok | `xai` | Grok/X account or API key |
| OpenCode Zen Go | `opencode-go` | API key |

The aliases `kimi` and `grok` are accepted by `/login` and `--provider`.

When configuring DeepSeek, DeepSeek-Harness-Desktop masks the API key, then offers an optional API base URL. Press Enter to use
`https://api.deepseek.com`, or enter a DeepSeek/OpenAI-compatible gateway URL. By default, credentials
use the operating system keyring; `~/.deepseek-harness-desktop/auth.json` is the owner-only fallback for headless hosts
or unavailable keyring services. The endpoint is stored in `~/.deepseek-harness-desktop/config.json` with `0600`
permissions. Resolution order is `--base-url`, `DEEPSEEK_BASE_URL`, saved config, then the official
DeepSeek URL. To avoid storing a key:

```bash
export DEEPSEEK_API_KEY="sk-..."
export DEEPSEEK_BASE_URL="https://api.deepseek.com"
deepseek-harness-desktop -C /path/to/project
```

You can also authenticate before opening the TUI:

```bash
deepseek-harness-desktop login deepseek      # DeepSeek API key
deepseek-harness-desktop login openai-codex  # browser OAuth; uses ChatGPT plan limits
deepseek-harness-desktop login openai        # securely prompts for an OpenAI API key
deepseek-harness-desktop login anthropic     # Claude account or Anthropic API key
deepseek-harness-desktop login openrouter    # OpenRouter account or API key
deepseek-harness-desktop login opencode-go   # OpenCode Zen Go API key
```

The selected provider and model are saved for later runs. Override them at any time:

```bash
deepseek-harness-desktop --provider openai-codex --model gpt-5.6-sol -C /path/to/project
deepseek-harness-desktop --provider deepseek --model deepseek-v4-flash -C /path/to/project
```

DeepSeek-Harness-Desktop keeps all of its global state under `~/.deepseek-harness-desktop`:

```text
~/.deepseek-harness-desktop/settings.json    TUI and runtime preferences
~/.deepseek-harness-desktop/config.json      DeepSeek-Harness-Desktop storage policy and DeepSeek endpoint
~/.deepseek-harness-desktop/auth.json        Owner-only credential fallback
~/.deepseek-harness-desktop/credential-metadata.json  Non-secret keyring index
~/.deepseek-harness-desktop/state.sqlite     Thread metadata and desktop runtime state
~/.deepseek-harness-desktop/skills/          Global skills
~/.deepseek-harness-desktop/extensions/      Global extensions
~/.deepseek-harness-desktop/mcp.json         Global MCP servers
~/.deepseek-harness-desktop/hooks.json       Global hooks
~/.deepseek-harness-desktop/sessions/YYYY/MM/DD/  JSONL session transcripts
~/.deepseek-harness-desktop/archived_sessions/   Archived transcripts
```

The flat `sessions/*.jsonl` names are hard-link compatibility entries for the current terminal
runtime; each points to the same inode as its date-partitioned transcript and does not duplicate
content. JSONL is the transcript source of truth. SQLite contains only searchable thread metadata,
pin/archive state, and file fingerprints.

Credential and history behavior can be configured in `~/.deepseek-harness-desktop/config.json`:

```json
{
  "cli_auth_credentials_store": "auto",
  "history": { "persistence": "save-all" }
}
```

Credential modes are `auto`, `keyring`, and `file`. Set history persistence to `none` to run new
sessions without writing transcripts. `DEEPSEEK_HARNESS_DESKTOP_SQLITE_HOME` relocates only SQLite state.

Set `DEEPSEEK_HARNESS_DESKTOP_HOME` to relocate the directory, or `DEEPSEEK_HARNESS_DESKTOP_SESSIONS_DIR` to relocate only session
history. DeepSeek-Harness-Desktop does not inherit `PI_CODING_AGENT_DIR`. Existing files under `~/.deepseek-harness-desktop/agent` are
copied into the new layout on first launch without deleting or overwriting anything. Project skills
should use the portable `.agents/skills/` convention.

## Default runtime

Fresh installations use:

```text
model       deepseek-v4-flash
transport   responses
thinking    max
harness     minimal
permission  auto
sandbox     workspace-write
network     blocked
```

The default `minimal` harness exposes a small set of high-leverage tools: sandboxed commands,
background-process interaction, free-form patches, and parallel delegation. Use `--harness safe` to add
explicit file reading, file search, and automatic language diagnostics.

## Everyday commands

```bash
# Start a new session
deepseek-harness-desktop -C ./my-project

# Continue or select a previous session
deepseek-harness-desktop -C ./my-project --continue
deepseek-harness-desktop -C ./my-project --resume

# One-shot output, JSONL automation, or IDE RPC
deepseek-harness-desktop -C ./my-project -p "Explain the authentication flow"
deepseek-harness-desktop -C ./my-project --mode json -p "Fix lint errors and run tests"
deepseek-harness-desktop -C ./my-project --mode rpc

# Inspect a screenshot with a vision-capable model
deepseek-harness-desktop --provider openai-codex @screenshot.png "Explain this error"
```

Inside the TUI, paste a PNG, JPEG, GIF, or WebP image and add your question. DeepSeek-Harness-Desktop immediately replaces
the terminal's local path with an `[Image #N]` marker, attaches the image bytes to the message, and
supports up to eight images of 20 MB each per turn.

Inside the TUI:

| Command | Purpose |
| --- | --- |
| `/plan` | Enter or leave structured read-only planning |
| `/permissions` | Show or change `plan`, `ask`, `auto`, or `full` access |
| `/status` | Show model, context, cache hits, tokens, cost, and session details |
| `/diff` | Inspect the current patch transcript |
| `/checkpoints` / `/undo` | Inspect or restore durable patch checkpoints |
| `/new` / `/clear` | Clear the current context and start a new session (aliases) |
| `/resume` / `/fork` / `/tree` | Navigate tree-shaped local sessions |
| `/compact` | Compact older context while preserving current work |
| `/jobs` | Inspect reconnectable background commands |
| `/mcp` / `/agents` / `/doctor` | Inspect integrations, agents, and runtime health |
| `/login [provider]` | Choose and authenticate a supported model provider |
| `/model` | Select a configured model; the choice is saved |
| `/effort ...` | Change the active model's reasoning effort |

Type `/` for all commands and `/hotkeys` for keyboard shortcuts.

## Safety model

Permissions decide when DeepSeek-Harness-Desktop asks. The sandbox decides what a command can actually access.

| Mode | Behavior |
| --- | --- |
| `plan` | Read-only exploration; write, delegation, and MCP tools are hidden |
| `ask` | Commands, writes, delegation, and MCP require approval |
| `auto` | Routine workspace work runs automatically; destructive commands, network, host access, and external MCP remain gated |
| `full` | Trusted mode with unrestricted host filesystem and network access |

The default command boundary is `workspace-write` with no network. When a command needs network or host
access, the TUI offers **Allow once**, **Allow this command for this session**, or **Deny**, then retries
an approved command with the smallest applicable access. Use `--network` to pre-authorize network for a
run; use `--permission full` only in a trusted workspace. `deepseek-harness-desktop -y` is the explicit YOLO shortcut: it
trusts project resources for that run, skips tool approvals, disables the sandbox, and enables network.

macOS uses Seatbelt. Linux and Windows use a configured Docker sandbox:

```bash
export DEEPSEEK_HARNESS_DESKTOP_SANDBOX_IMAGE="your-reviewed-image:tag"
deepseek-harness-desktop -C ./project --sandbox workspace-write
```

If no sandbox backend is available, DeepSeek-Harness-Desktop fails closed rather than silently executing on the host.

## DeepSeek-specific behavior

- The Responses API is stateless; DeepSeek-Harness-Desktop replays messages, reasoning items, and tool results from the
  local session tree.
- The adapter removes unsupported OpenAI storage, cache-retention, and include fields.
- Thinking mode removes sampling parameters that DeepSeek ignores and supports `low`, `high`, and `max`
  effort selection.
- `apply_patch` uses a native free-form custom tool to avoid JSON escaping for large diffs.
- Prompt and tool ordering remain stable so DeepSeek's automatic prefix cache has useful prefixes.
- `--web` adds DeepSeek server-side Web Search without replacing local repository search.

These transformations run only when the active provider is `deepseek`; other providers use their
native runtime implementations. Provider API keys are stripped from commands, hooks, and stdio MCP
server environments.

## Extensibility and automation

- Hierarchical `AGENTS.md` and `CLAUDE.md` project instructions
- User and project Agent Skills
- Trusted-project hooks and MCP servers
- Reconnectable background commands
- JSONL output for CI and a full stdin/stdout RPC mode
- Reusable `deepseek-harness-desktop-core` package with a bundled headless RPC worker
- Native Electron desktop client in [apps/desktop](apps/desktop/README.md)
- VS Code extension in [editors/vscode](editors/vscode/README.md)
- Automatic TypeScript, Pyright, Rust, Go, and Swift diagnostics with the `safe` harness

Graphical clients and IDE integrations can install `deepseek-harness-desktop-core` without requiring a global
CLI. It exposes credential and settings APIs plus a typed RPC client backed by the exact same Agent,
tools, permissions, and local session format as the terminal client:

```ts
import { createDeepSeekHarnessDesktopRpcClient } from "deepseek-harness-desktop-core/rpc";

const client = createDeepSeekHarnessDesktopRpcClient({ cwd: "/path/to/project" });
await client.start();
client.onEvent((event) => render(event));
await client.prompt("Review this repository");
```

The normal `deepseek-harness-desktop` tarball embeds its matching Core build, so existing CLI installations do
not add a registry-time dependency or change their command, configuration, and session behavior.
The Desktop package uses the monorepo's `workspace:*` Core dependency and embeds the matching Core
build in each installer, preventing source and npm versions from drifting during development.
Signed and notarized macOS installers, plus Windows and Linux packages, are available from the
project's release page.

## Build from source

```bash
git clone <your-repo-url>
cd deepseek-harness-desktop
corepack enable
pnpm install
pnpm check
pnpm dev -C /path/to/project
```

Useful validation commands:

```bash
pnpm check             # typecheck, tests, and production build
pnpm desktop:check     # desktop typecheck, tests, and production build
pnpm smoke:live        # real DeepSeek edit-and-test smoke flow
pnpm acceptance:live   # complete real-API feature acceptance
```

Daily development happens on `dev`. A versioned merge to `main` automatically creates the matching
GitHub Release and publishes the npm package after CI passes. See [Releasing DeepSeek-Harness-Desktop](docs/RELEASING.md).

## Current boundaries

- DeepSeek V4 Flash remains text-only. Select a vision-capable model for screenshots and other image
  inputs.
- ChatGPT-plan access follows the models, limits, and workspace permissions available to the signed-in
  account; OpenAI API-key usage is billed separately by the API platform.
- The VS Code extension is a local integration and is not published to the Marketplace yet.
- Linux and Windows isolation depends on the Docker image you configure.
- DeepSeek Harness itself is a fast-moving v0.1 developer preview; DeepSeek-Harness-Desktop does not track
  its plugin API and builds its own local runtime instead.
- DeepSeek-Harness-Desktop is an early project. Claude Code and Codex currently have broader IDE, cloud, multimodal, and
  ecosystem support.

We do not claim that a feature checklist makes DeepSeek-Harness-Desktop universally better. The project is designed to be
measured on real repository tasks by success rate, time, cost, safety, and human intervention.

## License

[MIT](LICENSE)
