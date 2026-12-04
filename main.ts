import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copy POSTS.json byte-for-byte into the output directory.
// The output directory itself is never removed (it may be a mounted volume).
const here: string = dirname(fileURLToPath(import.meta.url));
const source: string = join(here, "POSTS.json");
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");

mkdirSync(outDir, { recursive: true });

const data: Buffer = readFileSync(source);
writeFileSync(join(outDir, "POSTS.json"), data);

const posts: { posts: string[] } = JSON.parse(data.toString("utf-8"));
console.log(`Posts: ${posts.posts.length}`);
