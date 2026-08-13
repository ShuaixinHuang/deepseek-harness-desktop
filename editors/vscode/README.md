# DeepSeek-Harness-Desktop for VS Code

This thin local extension opens the real DeepSeek-Harness-Desktop TUI inside an integrated terminal and can send:

- the current selection (or a small cursor neighborhood);
- VS Code language diagnostics for the current file.

Install DeepSeek-Harness-Desktop globally first, then package this directory:

```bash
pnpm link --global
cd editors/vscode
npx @vscode/vsce package --no-dependencies
code --install-extension deepseek-harness-desktop-vscode-0.3.0.vsix
```

Make sure VS Code inherits `DEEPSEEK_API_KEY`, or configure your shell so the integrated terminal can
read it. Set `deepseek-harness-desktop.executable` if the binary is not on VS Code's `PATH`.

Commands:

- `DeepSeek-Harness-Desktop: Open Coding Agent`
- `DeepSeek-Harness-Desktop: Ask About Selection` (`Cmd/Ctrl+Shift+D`)
- `DeepSeek-Harness-Desktop: Fix File Diagnostics`

For richer custom IDE clients, start `deepseek-harness-desktop --mode rpc`; it exposes Pi's full JSONL RPC protocol,
including streaming events, session operations, commands, tool state, and extension approval dialogs.
