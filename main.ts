import { mkdirSync, writeFileSync } from "node:fs";

// One-star review, written by the cat: the cat typed it by walking
// across the keyboard, so the grievance and the punchline are one idea.
const review =
  "One star. He works from home but never works for me. I walked across his keyboard and typed this review. The chair is mine now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
