// Turns dist-single/index.html (one self-contained page) into an HTML fragment for a
// claude.ai artifact: the host adds <!doctype>, <html>, <head>, <body>, charset and viewport.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(dir, 'dist-single/index.html'), 'utf8');

const head = html.match(/<head>([\s\S]*?)<\/head>/)[1];
const body = html.match(/<body>([\s\S]*?)<\/body>/)[1];

const keep = head
  .replace(/<meta charset[^>]*>/i, '')
  .replace(/<meta name="viewport"[^>]*>/i, '')
  .trim();

// Title and the viewport-fit marker go first: only the first 8KB is scanned for them.
const title = keep.match(/<title>[\s\S]*?<\/title>/)[0];
const fit = keep.match(/<meta name="claude:viewport-fit-sides"[^>]*>/)?.[0] ?? '';
const rest = keep.replace(title, '').replace(fit, '');

const out = `${title}\n${fit}\n${rest}\n${body.trim()}\n`;
writeFileSync(join(dir, 'dist-single/meayar-ui.html'), out);
console.log('artifact fragment:', (out.length / 1024).toFixed(0), 'KB');
