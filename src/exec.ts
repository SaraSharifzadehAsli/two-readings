/**
 * Runs two versions of a function on the same arguments, each in a fresh
 * process with a time limit, and reports both results.
 */
import { spawn } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { randomUUID } from "node:crypto";

export type Outcome = { value: string } | { throws: string };

export interface Comparison {
  original: Outcome;
  other: Outcome;
  differ: boolean;
  allowed?: boolean; // only when a benchmark case id is given
  error?: string; // the script itself failed (bad arguments, the other version does not compile)
}

const TMP = resolve("runs/tmp");

export function compare(opts: { fn: string; original: string; other: string; args: string; caseId?: string }): Promise<Comparison> {
  mkdirSync(TMP, { recursive: true });
  const file = join(TMP, `${randomUUID()}.ts`);
  const meta = resolve("bench/meta.ts");
  writeFileSync(
    file,
    `import * as A from ${JSON.stringify(resolve(opts.original))};
import * as B from ${JSON.stringify(resolve(opts.other))};
${opts.caseId ? `import { caseById } from ${JSON.stringify(meta)};` : ""}
const args: unknown[] = (${opts.args});
const run = (f: any) => {
  try { return { value: JSON.stringify(f(...structuredClone(args))) ?? "undefined" }; }
  catch (e: any) { return { throws: String(e?.message ?? e) }; }
};
const original = run((A as any)[${JSON.stringify(opts.fn)}]);
const other = run((B as any)[${JSON.stringify(opts.fn)}]);
${opts.caseId ? `const allowed = caseById(${JSON.stringify(opts.caseId)}).pre(...structuredClone(args));` : "const allowed = undefined;"}
console.log("@@RESULT@@" + JSON.stringify({ original, other, allowed }));
`,
  );
  return new Promise((done) => {
    const child = spawn(resolve("node_modules/.bin/tsx"), [file], { stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    let err = "";
    const timer = setTimeout(() => child.kill("SIGKILL"), 20_000);
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (err += d));
    child.on("close", () => {
      clearTimeout(timer);
      rmSync(file, { force: true });
      const line = out.split("\n").find((l) => l.startsWith("@@RESULT@@"));
      if (!line) {
        const fail: Outcome = { throws: "not run" };
        return done({ original: fail, other: fail, differ: false, error: (err || "timeout").trim().split("\n").slice(0, 3).join(" ") });
      }
      const r = JSON.parse(line.slice("@@RESULT@@".length));
      const same = JSON.stringify(r.original) === JSON.stringify(r.other);
      done({ original: r.original, other: r.other, differ: !same, allowed: r.allowed ?? undefined });
    });
  });
}
