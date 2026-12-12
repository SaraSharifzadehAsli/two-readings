/**
 *   npm run exp:plain [-- --only id1,id2] [-- --runs 3]
 *
 * Baseline for the checker: the same question without asking for an input or a
 * second version, and without running anything. Saves runs/plain/<id>-<n>.json.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { ask, DEFAULT_MODEL } from "../src/claude.js";
import { pool, selected } from "./common.js";

const PROMPT = (source: string) => `Below is a TypeScript function and its doc comment. Treat the doc comment as the specification.

\`\`\`ts
${source.trim()}
\`\`\`

Could a careful developer read any phrase in this doc comment in two reasonable ways that lead to different behaviour?

Reply with JSON only, in one \`\`\`json code block: {"ambiguous": true or false, "phrases": ["the words from the comment", ...]}.`;

mkdirSync("runs/plain", { recursive: true });
const { cases, runs } = selected();
await pool(cases.flatMap((c) => runs.map((n) => ({ c, n }))), async ({ c, n }) => {
  const name = `${c.id}-${n}`;
  const out = `runs/plain/${name}.json`;
  if (existsSync(out)) return;
  try {
    const started = new Date().toISOString();
    const reply = await ask(PROMPT(readFileSync(`bench/cases/${c.id}.ts`, "utf8")), DEFAULT_MODEL);
    const block = reply.result.match(/```(?:json)?\s*([\s\S]*?)```/);
    const json = JSON.parse((block ? block[1]! : reply.result).trim());
    writeFileSync(out, JSON.stringify({ started, case: c.id, run: n, model: reply.model, ambiguous: !!json.ambiguous, phrases: json.phrases ?? [], reply: reply.result }, null, 2));
    console.log(`${name.padEnd(28)} ${json.ambiguous}`);
  } catch (e) {
    console.log(`${name.padEnd(28)} FAILED: ${(e as Error).message.slice(0, 200)}`);
  }
});
