/**
 * The checker. For one function with a doc comment:
 *   1. the model lists phrases with two readings, each with an input where the
 *      readings differ and a version of the function that follows the other reading;
 *   2. both versions are run on that input; a reading counts only if the results
 *      really differ (and, for benchmark cases, the input is one the comment allows);
 *   3. if a test file is given, it is run against the other version: if every test
 *      still passes, the tests do not decide between the two readings.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { ask, DEFAULT_MODEL } from "./claude.js";
import { compare, type Outcome } from "./exec.js";
import { checkerPrompt } from "./prompt.js";
import { runSuite, type SuiteResult } from "./suite.js";

export interface Reading {
  phrase: string;
  code_reading: string;
  other_reading: string;
  args: string;
  alt: string;
}

export type Status =
  | "broken" // the other version did not run, or the arguments were not valid code
  | "not-allowed" // the input is outside what the comment allows (benchmark cases only)
  | "same-result" // both versions give the same result: the second reading changes nothing here
  | "confirmed" // results differ (no test file given)
  | "decided-by-tests" // results differ and at least one test fails on the other version
  | "undecided"; // results differ and every test passes on both versions

export interface Finding extends Reading {
  status: Status;
  original?: Outcome;
  other?: Outcome;
  tests?: SuiteResult;
  error?: string;
  altFile: string;
}

export interface CheckResult {
  model: string;
  raw: string;
  parsed: boolean;
  findings: Finding[];
}

export function parseReadings(text: string): Reading[] | undefined {
  const block = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const body = (block ? block[1]! : text).trim();
  try {
    const json = JSON.parse(body);
    if (!Array.isArray(json.readings)) return undefined;
    return json.readings.map((r: any) => ({
      phrase: String(r.phrase ?? ""),
      code_reading: String(r.code_reading ?? ""),
      other_reading: String(r.other_reading ?? ""),
      args: typeof r.args === "string" ? r.args : JSON.stringify(r.args ?? []),
      alt: String(r.alt ?? ""),
    }));
  } catch {
    return undefined;
  }
}

export async function check(opts: {
  file: string; // the function's source file
  source: string; // its text (what the model sees)
  fn: string;
  tests?: string;
  workDir: string; // where the other versions are written
  caseId?: string;
  model?: string;
  reply?: string; // reuse an earlier model reply instead of asking again
}): Promise<CheckResult> {
  const model = opts.model ?? DEFAULT_MODEL;
  const raw = opts.reply ?? (await ask(checkerPrompt(opts.source, opts.fn), model)).result;
  const readings = parseReadings(raw);
  if (!readings) return { model, raw, parsed: false, findings: [] };

  mkdirSync(opts.workDir, { recursive: true });
  const findings: Finding[] = [];
  for (const [i, r] of readings.entries()) {
    const altFile = join(opts.workDir, `other-${i + 1}.ts`);
    const code = /\bexport\s+function\b/.test(r.alt) ? r.alt : r.alt.replace(/\bfunction\b/, "export function");
    writeFileSync(altFile, code + "\n");
    const cmp = await compare({ fn: opts.fn, original: opts.file, other: altFile, args: r.args, caseId: opts.caseId });
    const f: Finding = { ...r, altFile: relative(process.cwd(), altFile), original: cmp.original, other: cmp.other, status: "confirmed" };
    if (cmp.error || "throws" in cmp.other && /is not a function|Cannot find|SyntaxError|Transform failed/.test(cmp.other.throws)) {
      f.status = "broken";
      f.error = cmp.error ?? ("throws" in cmp.other ? cmp.other.throws : undefined);
    } else if (cmp.allowed === false) f.status = "not-allowed";
    else if (!cmp.differ) f.status = "same-result";
    else if (opts.tests) {
      f.tests = await runSuite(opts.tests, resolve(altFile));
      f.status = f.tests.loaded && f.tests.failed === 0 && f.tests.total > 0 ? "undecided" : "decided-by-tests";
      if (!f.tests.loaded) f.status = "broken";
    }
    findings.push(f);
  }
  return { model, raw, parsed: true, findings };
}
