/**
 *   npm run check -- <file.ts> [--fn name] [--tests file.test.ts]
 *
 * Prints the phrases in the function's doc comment that allow two readings with
 * different results, an input that shows the difference, and whether the tests
 * decide between the readings. The test file must import the function from "subject".
 */
import { readFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { check } from "./check.js";

const argv = process.argv.slice(2);
const file = argv.find((a) => !a.startsWith("--") && !["--fn", "--tests"].includes(argv[argv.indexOf(a) - 1] ?? ""));
const opt = (name: string) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : undefined);
if (!file) {
  console.error("usage: npm run check -- <file.ts> [--fn name] [--tests file.test.ts]");
  process.exit(1);
}
const source = readFileSync(file, "utf8");
const fn = opt("--fn") ?? source.match(/export\s+function\s+(\w+)/)?.[1];
if (!fn) {
  console.error("no exported function found; pass --fn");
  process.exit(1);
}
const tests = opt("--tests");
const show = (o: any) => ("value" in o ? o.value : `throws "${o.throws}"`);

const res = await check({ file: resolve(file), source, fn, tests, workDir: resolve("runs/tmp", `cli-${basename(file, ".ts")}`) });
if (!res.parsed) {
  console.log("The model's reply could not be read:\n" + res.raw);
  process.exit(2);
}
const real = res.findings.filter((f) => ["confirmed", "undecided", "decided-by-tests"].includes(f.status));
console.log(`${fn} (${file})`);
if (real.length === 0) console.log("  No phrase with two readings that give different results was confirmed.");
for (const f of real) {
  console.log(`\n  "${f.phrase}"`);
  console.log(`    this code: ${f.code_reading}`);
  console.log(`    other reading: ${f.other_reading}`);
  console.log(`    input: ${f.args}`);
  console.log(`    result now: ${show(f.original)}   under the other reading: ${show(f.other)}`);
  if (f.status === "undecided") console.log(`    tests: all ${f.tests!.total} pass under both readings. Add a test for this input, or reword the comment.`);
  if (f.status === "decided-by-tests")
    console.log(`    tests: ${f.tests!.failed} of ${f.tests!.total} fail under the other reading, so they lock in the code's reading. Check that this is what the comment meant.`);
}
const dropped = res.findings.length - real.length;
if (dropped) console.log(`\n  (${dropped} other suggestion(s) dropped: the readings gave the same result, the input was not allowed, or the code did not run.)`);
console.log(`\n  model: ${res.model}; other versions written to ${join("runs/tmp", `cli-${basename(file, ".ts")}`)}`);
