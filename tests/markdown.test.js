import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildMarkdown, readData, githubSlug, mdInline } from '../scripts/build-markdown.js';

const data = readData();
const markdown = readFileSync(new URL('../COMMANDS.md', import.meta.url), 'utf8');

test('COMMANDS.md is up to date (run npm run build)', () => {
  assert.equal(markdown, buildMarkdown(data));
});

test('every contents link points at a heading', () => {
  const anchors = new Set();
  const seen = new Map();
  for (const [, text] of markdown.matchAll(/^#{2,3} (.+)$/gm)) {
    const base = githubSlug(text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    anchors.add(n ? `${base}-${n}` : base);
  }
  const links = [...markdown.matchAll(/\]\(#([^)]+)\)/g)].map((m) => m[1]);
  assert.ok(links.length > data.commands.length);
  for (const link of links) assert.ok(anchors.has(link), `broken anchor #${link}`);
});

test('every command and example appears in the Markdown', () => {
  for (const c of data.commands) {
    assert.ok(markdown.includes(`\n### ${c.name}\n`), c.name);
    for (const e of c.examples) assert.ok(markdown.includes(`\n${e.cmd}\n`), e.cmd);
  }
});

test('githubSlug and mdInline', () => {
  assert.equal(githubSlug('nginx, Apache and PHP'), 'nginx-apache-and-php');
  assert.equal(githubSlug('cat /etc/os-release'), 'cat-etcos-release');
  assert.equal(mdInline('a_b `x_y` <c>'), 'a\\_b `x_y` \\<c\\>');
});
