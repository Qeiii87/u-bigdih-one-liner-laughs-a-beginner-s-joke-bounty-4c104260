// One-Liner Laughs entry: a single light joke, written for the judge.
// The cat commits the crime; gravity takes the blame. That is the twist.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "My cat knocked my mug off the table, then glared at gravity like it owed her an apology.";

// The grader mounts a writable output directory and names it in
// MAKEFUN_OUTPUT_DIR; fall back to /output when the variable is absent.
// Never resolve the destination from the working directory: the grader
// runs this file with cwd /, far from the repository.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

// One sentence, one trailing newline, nothing else for the judge to read.
writeFileSync(join(outputDir, "entry.txt"), line + "\n", {
  encoding: "utf8",
  mode: 0o644,
});

// The grader reads the output as a different user, so make it world-readable
// explicitly; the create mode above is still masked by the umask.
chmodSync(join(outputDir, "entry.txt"), 0o644);

console.log(line);
