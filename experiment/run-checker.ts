/**
 *   npm run exp:check [-- --only id1,id2] [-- --runs 3] [-- --reuse]
 *
 * Runs the checker on each benchmark function, three times per function. Run n
 * uses the test file the model wrote in run n (runs/tests/<id>-<n>.test.ts), so
 * step 3 asks whether those tests decide between the readings.
 * Saves runs/check/<id>-<n>.json. With --reuse, the saved model replies are
 * checked again without asking the model (for example after a fix in the checker).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { check } from "../src/check.js";
import { pool, selected } from "./common.js";

const reuse = process.argv.includes("--reuse");
mkdirSync("runs/check", { recursive: true });
const { cases, runs } = selected();
const jobs = cases.flatMap((c) => runs.map((n) => ({ c, n })));

await pool(jobs, async ({ c, n }) => {
  const name = `${c.id}-${n}`;
  const out = `runs/check/${name}.json`;
  const old = existsSync(out) ? JSON.parse(readFileSync(out, "utf8")) : undefined;
  if (old && !reuse) return;
  if (!old && reuse) return;
  const tests = `runs/tests/${name}.test.ts`;
  try {
    const started = old?.started ?? new Date().toISOString();
    const res = await check({
      file: resolve(`bench/cases/${c.id}.ts`),
      source: readFileSync(`bench/cases/${c.id}.ts`, "utf8"),
      fn: c.fn,
      tests: existsSync(tests) ? tests : undefined,
      workDir: resolve(`runs/check/${name}`),
      caseId: c.id,
      reply: old?.raw,
    });
    writeFileSync(out, JSON.stringify({ started, case: c.id, run: n, ...res }, null, 2));
    console.log(`${name.padEnd(28)} ${res.findings.map((f) => f.status).join(", ") || (res.parsed ? "no readings" : "unreadable")}`);
  } catch (e) {
    console.log(`${name.padEnd(28)} FAILED: ${(e as Error).message.slice(0, 200)}`);
  }
});
