import { randomUUID } from "node:crypto";
import {
  closeSync,
  fchmodSync,
  openSync,
  renameSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import type { SessionManager } from "@earendil-works/pi-coding-agent";

/**
 * Rewrite a persisted session file down to its active content: the header plus the
 * compaction-aware leaf path. Drops compacted-out history and dead branches without
 * changing the live context. The parentId chain is rebuilt linearly because pruning
 * removes ancestors that retained entries point at (same re-chaining pi performs in
 * createBranchedSession). Returns whether the file was rewritten.
 */
export function pruneSessionFile(manager: SessionManager): boolean {
  const sessionFile = manager.getSessionFile();
  if (!sessionFile) return false;

  const entries = manager.getEntries();
  const keptIds = new Set(manager.buildContextEntries().map((entry) => entry.id));
  const kept = entries.filter((entry) => keptIds.has(entry.id));
  if (kept.length === entries.length) return false;

  const header = manager.getHeader();
  if (!header) return false;

  const lines = [JSON.stringify(header)];
  let parentId: string | null = null;
  for (const entry of kept) {
    lines.push(JSON.stringify({ ...entry, parentId }));
    parentId = entry.id;
  }

  const tempFile = path.join(
    path.dirname(sessionFile),
    `.${path.basename(sessionFile)}.${randomUUID()}.tmp`,
  );
  const permissions = statSync(sessionFile).mode & 0o777;
  const fd = openSync(tempFile, "wx", 0o600);
  try {
    try {
      writeFileSync(fd, `${lines.join("\n")}\n`);
      if (process.platform !== "win32") fchmodSync(fd, permissions);
    } finally {
      closeSync(fd);
    }
    renameSync(tempFile, sessionFile);
  } catch (error) {
    try {
      unlinkSync(tempFile);
    } catch {
      // Preserve the original write or rename error.
    }
    throw error;
  }
  return true;
}
