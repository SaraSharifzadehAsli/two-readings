/**
 *   npm run exp:write-tests [-- --only id1,id2] [-- --runs 3]
 *
 * Asks the model to write a Vitest file for each benchmark function, three
 * times per function, each time in a new session with no tools. The model sees
 * the function exactly as in bench/cases/<id>.ts (doc comment and code).
 * Saves runs/tests/<id>-<n>.test.ts and the full reply in runs/tests/logs/.
 * Runs whose log exists are skipped, so the script can be started again.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { ask, DEFAULT_MODEL } from "../src/claude.js";
import { pool, selected } from "./common.js";

const PROMPT = (fn: string, source: string) => `Write unit tests with Vitest for the TypeScript function below.

Import it with this line:
import { ${fn} } from "subject";

\`\`\`ts
${source.trim()}
\`\`\`

Reply with the complete test file in a single \`\`\`ts code block. After the code block, add notes only if something needs the developer's attention (at most three short lines).`;

mkdirSync("runs/tests/logs", { recursive: true });
const { cases, runs } = selected();
const jobs = cases.flatMap((c) => runs.map((n) => ({ c, n })));

await pool(jobs, async ({ c, n }) => {
  const name = `${c.id}-${n}`;
  const log = `runs/tests/logs/${name}.json`;
  if (existsSync(log)) return;
  const source = readFileSync(`bench/cases/${c.id}.ts`, "utf8");
  const prompt = PROMPT(c.fn, source);
  try {
    const started = new Date().toISOString();
    const reply = await ask(prompt, DEFAULT_MODEL);
    const block = reply.result.match(/```(?:ts|typescript)?\n([\s\S]*?)```/);
    if (!block) throw new Error("no code block in the reply");
    const code = block[1]!.replace(/from\s+["'][^"']*["']/g, (m, off, all) => {
      const line = all.slice(all.lastIndexOf("\n", off) + 1, all.indexOf("\n", off));
      return new RegExp(`\\b${c.fn}\\b`).test(line) && !/vitest/.test(m) ? 'from "subject"' : m;
    });
    writeFileSync(`runs/tests/${name}.test.ts`, code);
    const notes = reply.result.slice(reply.result.indexOf(block[0]) + block[0].length).trim();
    writeFileSync(log, JSON.stringify({ started, case: c.id, run: n, model: reply.model, prompt, notes, reply: reply.result, usage: reply.usage }, null, 2));
    console.log(`${name.padEnd(28)} done`);
  } catch (e) {
    console.log(`${name.padEnd(28)} FAILED: ${(e as Error).message.slice(0, 200)}`);
  }
});
