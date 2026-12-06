import { mkdirSync as ensureOutTrial, writeFileSync as writeEntryTrial } from "node:fs";
const outDirTrial = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryTrial = "Thank you for your message. My free trial ended at absurd prompt 10,000; renewal is $5, payable in one (1) written apology.";
ensureOutTrial(outDirTrial, { recursive: true });
writeEntryTrial(`${outDirTrial}/entry.txt`, `${entryTrial}\n`);
