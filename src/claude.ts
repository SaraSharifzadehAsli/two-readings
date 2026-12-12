/**
 * Runs Claude Code in headless mode with no tools, in an empty folder, so the
 * model sees only the prompt. The claude program is taken from CLAUDE_BIN, or
 * else from the VS Code extension.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

export function findClaude(): string {
  if (process.env.CLAUDE_BIN && existsSync(process.env.CLAUDE_BIN)) return process.env.CLAUDE_BIN;
  const ext = join(homedir(), ".vscode", "extensions");
  if (existsSync(ext)) {
    for (const d of readdirSync(ext).filter((d) => d.startsWith("anthropic.claude-code-")).sort().reverse()) {
      const bin = join(ext, d, "resources", "native-binary", "claude");
      if (existsSync(bin)) return bin;
    }
  }
  throw new Error("claude program not found. Set CLAUDE_BIN to its path.");
}

export interface Reply {
  result: string;
  model: string;
  duration_ms?: number;
  usage?: unknown;
  is_error?: boolean;
}

export const DEFAULT_MODEL = process.env.TWO_READINGS_MODEL ?? "claude-sonnet-5-5";

export function ask(prompt: string, model = DEFAULT_MODEL, timeoutMs = 300_000): Promise<Reply> {
  const bin = findClaude();
  const cwd = mkdtempSync(join(tmpdir(), "two-readings-"));
  const args = [
    "-p", prompt,
    "--tools", "",
    "--model", model,
    "--effort", "medium",
    "--setting-sources", "project",
    "--strict-mcp-config",
    "--no-session-persistence",
    "--output-format", "json",
  ];
  return new Promise((resolve, reject) => {
    const child = spawn(bin, args, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    let err = "";
    const timer = setTimeout(() => child.kill("SIGKILL"), timeoutMs);
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (err += d));
    child.on("close", () => {
      clearTimeout(timer);
      try {
        const json = JSON.parse(out);
        if (json.is_error) return reject(new Error(String(json.result ?? "error")));
        resolve({ result: String(json.result ?? ""), model, duration_ms: json.duration_ms, usage: json.usage });
      } catch {
        reject(new Error(`claude gave no JSON: ${(err || out).slice(0, 300)}`));
      }
    });
  });
}
