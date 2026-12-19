// Usage: npm run new -- "Article title" 2027-01-26
import { writeFileSync } from "node:fs";
const [title, date = new Date().toISOString().slice(0, 10)] = process.argv.slice(2);
const slug = (title || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
if (!slug || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  console.error('Usage: npm run new -- "Article title" YYYY-MM-DD');
  process.exit(1);
}
const file = `src/articles/${slug}.md`;
writeFileSync(file, `---
title: ${JSON.stringify(title)}
description: "One sentence saying what the reader will learn."
date: ${date}
draft: true
---
Start writing here.
`, { flag: "wx" });
console.log(`Created ${file}`);
