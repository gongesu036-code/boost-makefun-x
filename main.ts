// Boost make.fun's newest posts on X — make.fun entry.
// Reads POSTS.json (up to 4 quote/reply post URLs) and writes them to /output/entry.txt.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
const posts = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const urls: string[] = Array.isArray(posts) ? posts : posts.posts ?? [];
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", urls.join("\n"));
} catch {}
console.log(urls.join("\n"));
