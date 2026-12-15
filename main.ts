import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.env.MAKEFUN_BOT_DIR || '/bot';
const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const manifest = readFileSync(resolve(root, 'POSTS.json'));

const { posts } = JSON.parse(manifest.toString('utf8'));
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('Expected one to four reply links');
}

const reply = /^https:\/\/x\.com\/JasonLauwi\/status\/([1-9]\d*)$/;
const seen = new Set<string>();
for (const link of posts) {
  const match = typeof link === 'string' && reply.exec(link);
  if (!match) throw new Error('Expected a canonical @JasonLauwi status URL');
  const id = match[1];
  if (seen.has(id)) throw new Error('Duplicate reply ID');
  seen.add(id);
}

mkdirSync(destination, { recursive: true });
writeFileSync(resolve(destination, 'POSTS.json'), manifest);
