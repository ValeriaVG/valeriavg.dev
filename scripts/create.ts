import { randomUUID } from 'crypto';
import { mkdir, writeFile } from 'fs/promises';
const slugify = (str: string): string => {
  return str
    .toLowerCase()
    .replace(/[^\w\s]/gi, "")
    .replace(/\s+/g, "-");
};

const articleTemplate = ({ title }: { title: string }) =>
  `---
title: "${title}"
date: ${new Date().toISOString()}
tags: []
draft: true
summary: |
  Description here
id: "${randomUUID()}"
---

Content here
`;

const [title] = process.argv.slice(2).join(' ');
if (!title) throw new Error("Please provide title");
const slug = slugify(title);
await mkdir(`./content/${slug}`)
await writeFile(
  `./content/${slug}/index.md`,
  new TextEncoder().encode(articleTemplate({ title }))
);
