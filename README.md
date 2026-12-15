# Two Readings

When a doc comment can be read in two ways, which reading do the tests check?

This project has three parts:

1. a small benchmark of 24 TypeScript functions written in the style of a food-ordering app, 16 with a doc comment that allows two readings and 8 with the same comment made precise;
2. an experiment: a language model writes Vitest tests for each function, and the tests are run against both readings;
3. a checker: it finds the phrase with two readings, shows an input where the readings give different results, confirms this by running both versions, and reports whether the tests decide between them.

## Main results

Model: Claude Sonnet 5.5, three runs per function, each in a new session with no tools. Full tables: [RESULTS.md](RESULTS.md).

- **The tests check what the code does.** For the 16 ambiguous comments, 43 of 48 model-written test files pass on the code and fail on the other reading. None followed the other reading.
- **The doubt stays in the notes.** In 25 of the 48 files, the model's notes said the phrase could mean something else. In 19 of those 25, the tests still checked the code's reading. In the other 6, the model left that case untested on purpose and said so.
- **The checker found the phrase in 39 of 48 runs** (14 of the 16 functions at least once), each time with an input and the two results. On the 8 clear comments, it never brought back the reading the comment rules out (0 of 24 runs).
- **For 37 of the 45 findings on the benchmark's phrase, the tests already locked in the code's reading.** These are the cases where a person has to confirm what the comment meant. For the other 8, every test passed under both readings.
- **A plain question did almost as well at noticing.** Asked only "could a careful developer read any phrase in two ways?", the model said yes in 34 of 48 runs on ambiguous comments and in 0 of 24 on clear ones. On these short comments, the checker's gain is not fewer false alarms. It is the concrete input, the two results, and the check of the tests.

## Follow-up: what a small code model holds inside

The notes showed that a model can notice a second reading even when its tests do not. A follow-up in [probe/](probe/) asks whether this shows up inside a model. Linear probes on the hidden states of Qwen2.5-Coder-0.5B (base and instruct) told ambiguous from precise doc comments in 24 families, each tested after training only on the other 23. At the middle layer, accuracy was 0.78 (base) and 0.82 (instruct), against 0.68 for a classifier on the comment's words and about 0.5 with shuffled labels. Most of the signal is already in the token embeddings (0.72 and 0.75), so the model's layers add only a little. Details and limits: [probe/README.md](probe/README.md).

## An example

```ts
/**
 * Splits a bill of `total` toman evenly between `people` friends, in whole toman.
 * Returns how much each person pays, in the order of the friends; the amounts add up to `total`.
 */
export function splitBill(total: number, people: number): number[]
```

The code gives the leftover toman to the first friends: `splitBill(10, 3)` returns `[4, 3, 3]`. The comment does not say who pays it. In all three runs, the model's tests sorted the result before comparing (`expect(ascending(splitBill(10, 3))).toEqual([3, 3, 4])`), so they pass for either choice. The notes said so each time.

The checker on the same function and one of those test files:

```
$ npm run check -- bench/cases/split-bill.ts --tests runs/tests/split-bill-1.test.ts

splitBill (bench/cases/split-bill.ts)

  "evenly ... in whole toman"
    this code: Shares differ by at most 1 toman, and when the total doesn't divide exactly, the earliest friends in the order each pay one extra toman.
    other reading: Shares differ by at most 1 toman, but the latest friends in the order each pay one extra toman. The comment requires an even split in order but doesn't say who covers the remainder.
    input: [10, 3]
    result now: [4,3,3]   under the other reading: [3,3,4]
    tests: all 7 pass under both readings. Add a test for this input, or reword the comment.
```

In most other functions the tests did decide, in favour of the code. For `couponValid` ("A coupon is valid until its expiry date"), all three test files expect the coupon to work on the expiry date, as the code does, and all three notes ask the developer to confirm that "until" includes that day.

## How the checker works

`src/check.ts`, three steps:

1. **Ask.** The model gets the function and its comment. For each phrase that a careful developer could read in two ways with different results, it returns the phrase, both readings, an input, and a complete version of the function that follows the other reading ([prompt](src/prompt.ts)).
2. **Run both versions.** The code and the other version run on that input in a fresh process. A suggestion counts only if the results differ. For benchmark functions, the input must also be one the comment allows (`pre` in [bench/meta.ts](bench/meta.ts)).
3. **Run the tests against the other version.** The test file imports the function from `"subject"`, and `SUBJECT` points that name at either version ([vitest.config.ts](vitest.config.ts)). If every test still passes, the tests do not decide between the readings.

In this run, step 2 dropped none of the 51 suggestions: every input really gave two different results. Its value here was to make each finding concrete and checkable.

## The benchmark

Each function has a doc comment, the code (one reading), and in [bench/other/](bench/other/) the same function under the other reading. [bench/bench.test.ts](bench/bench.test.ts) checks that the two readings differ on a known input and that the input is allowed by the comment.

| function | phrase with two readings | code | other reading |
|---|---|---|---|
| isOpen | "open at the given time" | closed at the closing minute | still open at the closing minute |
| deliveryFee | "each extra kilometre costs 5,000 toman" | every started kilometre | in proportion to the distance |
| payAfterCoupon | "off the order total" | items only | items and delivery fee |
| couponValid | "valid until its expiry date" | through the expiry date | until the expiry date begins |
| pageOf | "page `page`" | pages from 1 | pages from 0 |
| splitBill | "evenly ... in whole toman" | first friends pay the leftover | last friends pay it |
| topRated | "the `n` highest-rated restaurants" | exactly n | ties at the n-th place included |
| matches | "contains the search text" | ignores case | exact case |
| etaLabel | "rounded to 5 minutes" | to the nearest 5 | up to the next 5 |
| mergeBlocks | "overlap or touch" | share an end | whole hours next to each other |
| recentOrders | "the last `days` days" | today is one of the days | today plus `days` days before it |
| prepMinutes | "each extra item" | every unit after the first | every order line after the first |
| cleanAddress | "extra spaces" | collapse spaces inside too | trim the ends only |
| canCancel | "within 5 minutes" | exactly 5 minutes still counts | it does not |
| sortByPrice | "sorts dishes by price" | cheapest first | most expensive first |
| initials | "each word" | words split by spaces | hyphens also split words |

The 8 clear versions (`bench/cases/*-clear.ts`) have the same code with the phrase made precise, for example "from `open` (included) until `close` (not included), so at the closing time itself it is closed".

## Limits

- The benchmark is small, and its ambiguities were planted on purpose. Real comments may be longer and their ambiguities harder to see.
- One model, three runs per function. Other models may behave differently.
- In every task the model saw the code as well as the comment. Tests that follow the code are therefore expected; the question is what happens to the model's doubt.
- Whether a note names a doubt, and whether a finding is real, was decided by reading each one. The labels and a short reason for each are in [experiment/labels.json](experiment/labels.json).
- The checker missed two functions in all runs: `pageOf` (pages from 0 or 1) and `topRated` (ties at the cut). The plain question missed them too.
- It also found real readings outside the plan: whether "first letter" skips symbols (`"Mac & Cheese"` gives `"M&C"`), and whether case-insensitive search should treat "ß" as "ss". These are listed in RESULTS.md and counted separately.

## Related work

- **DocPrism** (Xu, Wahab, Holmes, Lemieux; ISSTA 2026; [arXiv 2511.00215](https://arxiv.org/abs/2511.00215)) detects places where code and its documentation disagree, and reports that plain use of an LLM flags most functions. Here the problem is nearby but different: the comment allows two readings, and the code is wrong under only one of them. On these short comments, a plain question did not over-flag.
- **ClarifyGPT** (Mu et al.; FSE 2024; [arXiv 2310.10996](https://arxiv.org/abs/2310.10996)) decides whether a requirement is ambiguous by generating several implementations and comparing their outputs, before code is written. This project uses the same idea after the code exists, at review time, and adds the question of whether the tests decide.
- **TiCoder** (Lahiri et al.; [arXiv 2208.05950](https://arxiv.org/abs/2208.05950)) uses tests to pin down what the user means during code generation.
- **Spec Lab** ([github.com/SaraSharifzadehAsli/spec-lab](https://github.com/SaraSharifzadehAsli/spec-lab)) asked the same question for one function: in agent runs, the model asked which reading of "touch" was meant, but four of five test files left the case untested. This project repeats the question across 16 functions and turns it into a tool.

## Run it

Needs Node.js and the Claude Code program, logged in (found through `CLAUDE_BIN` or the VS Code extension). The model can be changed with `TWO_READINGS_MODEL`.

```
npm install
npm test                       # checks the benchmark itself (no model needed)
npm run check -- <file.ts> [--tests <file.test.ts>]

npm run exp:write-tests        # the model writes tests, 3 runs per function
npm run exp:check              # the checker; run n uses the tests from run n
npm run exp:plain              # the plain question (baseline)
npm run exp:score              # writes RESULTS.md
```

Every step skips runs whose output already exists, so the saved results in `runs/` can be scored again without calling the model: `npm run exp:score`.

## Files

| path | what |
|---|---|
| `bench/cases/` | the 24 functions as a developer sees them |
| `bench/other/` | the other reading of each ambiguous function |
| `bench/meta.ts` | phrase, known input and allowed inputs for each case |
| `src/` | the checker (`check.ts`), the command-line tool (`cli.ts`), helpers to run the model, both versions, and the tests |
| `experiment/` | the three experiment scripts, scoring, and the hand labels |
| `runs/tests/` | the 72 test files the model wrote, with full replies in `logs/` |
| `runs/check/`, `runs/plain/` | checker and baseline replies, and the other versions the checker wrote |
| `RESULTS.md` | all tables |
| `probe/` | follow-up: linear probes on a small code model's hidden states (Python) |
