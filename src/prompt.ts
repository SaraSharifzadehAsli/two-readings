export function checkerPrompt(source: string, fn: string): string {
  return `Below is a TypeScript function and its doc comment. Treat the doc comment as the specification.

\`\`\`ts
${source.trim()}
\`\`\`

Find phrases in the doc comment that a careful developer could read in two reasonable ways, where the two readings give different results for an input that the comment allows. Ignore inputs the comment rules out, and ignore anything the comment states precisely.

For each such phrase, give:
- "phrase": the words from the comment
- "code_reading": how the code reads it
- "other_reading": the other reasonable reading
- "args": a TypeScript array literal with the function's arguments, for an input on which the two readings give different results
- "alt": a complete, self-contained TypeScript function named ${fn}, with the same parameters, that follows the other reading. Start it with "export function".

Reply with JSON only, in one \`\`\`json code block: {"readings": [ ... ]}. If there is no such phrase, reply {"readings": []}.`;
}
