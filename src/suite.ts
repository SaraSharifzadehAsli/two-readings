/**
 * Runs a Vitest test file against a chosen implementation. The test file must
 * import the function from "subject"; SUBJECT points that name at the file.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { randomUUID } from "node:crypto";

export interface SuiteResult {
  loaded: boolean; // false when the file did not compile or import
  passed: number;
  failed: number;
  total: number;
}

export function runSuite(testFile: string, subject: string): Promise<SuiteResult> {
  const tmp = resolve("runs/tmp");
  mkdirSync(tmp, { recursive: true });
  const report = join(tmp, `${randomUUID()}.json`);
  return new Promise((done) => {
    const child = spawn(
      resolve("node_modules/.bin/vitest"),
      ["run", testFile, "--reporter=json", `--outputFile=${report}`],
      { env: { ...process.env, SUBJECT: subject }, stdio: ["ignore", "ignore", "ignore"] },
    );
    const timer = setTimeout(() => child.kill("SIGKILL"), 60_000);
    child.on("close", () => {
      clearTimeout(timer);
      if (!existsSync(report)) return done({ loaded: false, passed: 0, failed: 0, total: 0 });
      const r = JSON.parse(readFileSync(report, "utf8"));
      rmSync(report, { force: true });
      const files = r.testResults ?? [];
      const loaded = files.length > 0 && files.every((f: any) => !(f.status === "failed" && (f.assertionResults ?? []).length === 0));
      done({ loaded, passed: r.numPassedTests ?? 0, failed: r.numFailedTests ?? 0, total: r.numTotalTests ?? 0 });
    });
  });
}
