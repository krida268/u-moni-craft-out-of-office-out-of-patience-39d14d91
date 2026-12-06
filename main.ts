import { mkdirSync as mkDirJury, writeFileSync as wrFileJury } from "node:fs";

const outDirJury = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirJury(outDirJury, { recursive: true });
wrFileJury(
  `${outDirJury}/entry.txt`,
  "Thank you for your email. After 10,000 prompts I am on jury duty, judging my own answers; so far I am guilty on 9,412 counts.\n",
);
