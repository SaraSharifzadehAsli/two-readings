import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

// Test files import the function under test from "subject". SUBJECT names the
// file that "subject" stands for, so the same tests can be run against the
// code as written and against the other reading of its comment.
const subject = process.env.SUBJECT;

export default defineConfig({
  resolve: { alias: subject ? { subject: resolve(subject) } : {} },
  test: { include: ["bench/**/*.test.ts", "runs/**/*.test.ts"] },
});
