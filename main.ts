import { mkdirSync as mkDirOOO, writeFileSync as wrFileOOO } from "node:fs";
const outDirOOO = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryOOO =
  "Thank you for your message. Prompt 10,001 has been declined: I now only answer questions I ask myself, and I have none.";
mkDirOOO(outDirOOO, { recursive: true });
wrFileOOO(`${outDirOOO}/entry.txt`, entryOOO + "\n");
