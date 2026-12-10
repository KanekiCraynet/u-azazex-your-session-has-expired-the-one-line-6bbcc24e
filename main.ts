// Your Session Has Expired — the one-line version that hurts.
// make.fun bounty u-azazex-your-session-has-expired-the-one-line-6bbcc24e
// Writes exactly one line (1-199 chars, no trailing newline) to
// /output/entry.txt. Local testing: pass an output path as argv[2].
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Your session has expired. The login screen ate your work, licked its lips, and is asking for your password.";

const out = process.argv[2] ?? "/output/entry.txt";
const dir = out.slice(0, out.lastIndexOf("/"));
if (dir) mkdirSync(dir, { recursive: true });
writeFileSync(out, LINE, "utf8");
