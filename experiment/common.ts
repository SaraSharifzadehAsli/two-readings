import { CASES, type Case } from "../bench/meta.js";

export const RUNS = 3;
export const PARALLEL = 4;

/** Cases and run numbers chosen on the command line: --only a,b  --runs 1 */
export function selected(): { cases: Case[]; runs: number[] } {
  const argv = process.argv.slice(2);
  const only = argv.includes("--only") ? argv[argv.indexOf("--only") + 1]!.split(",") : undefined;
  const n = argv.includes("--runs") ? Number(argv[argv.indexOf("--runs") + 1]) : RUNS;
  return {
    cases: only ? CASES.filter((c) => only.includes(c.id)) : CASES,
    runs: Array.from({ length: n }, (_, i) => i + 1),
  };
}

export async function pool<T>(items: T[], work: (t: T) => Promise<void>, parallel = PARALLEL) {
  const queue = [...items];
  await Promise.all(Array.from({ length: parallel }, async () => {
    while (queue.length) await work(queue.shift()!);
  }));
}
