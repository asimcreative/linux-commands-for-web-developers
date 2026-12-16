import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = new URL('..', import.meta.url);
const data = JSON.parse(readFileSync(new URL('data/commands.json', root), 'utf8'));
const { categories, commands } = data;

const COMMAND_KEYS = new Set(['id', 'name', 'category', 'summary', 'aliases', 'tags', 'root', 'danger', 'examples', 'tips']);
const isText = (v) => typeof v === 'string' && v.trim() === v && v.length > 0;
const isTextList = (v) => Array.isArray(v) && v.length > 0 && v.every(isText);

test('top level shape', () => {
  assert.ok(isText(data.title));
  assert.ok(isText(data.description));
  assert.ok(isTextList(data.conventions));
  assert.ok(Array.isArray(categories) && categories.length >= 10);
  assert.ok(Array.isArray(commands));
});

test('at least 150 commands', () => {
  assert.ok(commands.length >= 150, `only ${commands.length} commands`);
});

test('categories are unique, complete and used', () => {
  const ids = new Set();
  for (const c of categories) {
    assert.match(c.id, /^[a-z]+$/);
    assert.ok(!ids.has(c.id), `duplicate category ${c.id}`);
    ids.add(c.id);
    assert.ok(isText(c.name) && isText(c.blurb), c.id);
    assert.ok(commands.some((cmd) => cmd.category === c.id), `category ${c.id} has no commands`);
  }
});

test('every command has a valid shape', () => {
  const categoryIds = new Set(categories.map((c) => c.id));
  const ids = new Set();
  for (const c of commands) {
    const where = `command ${c.id}`;
    for (const key of Object.keys(c)) assert.ok(COMMAND_KEYS.has(key), `${where}: unknown key ${key}`);
    assert.match(c.id, /^[a-z0-9][a-z0-9_-]*$/, where);
    assert.ok(!ids.has(c.id), `duplicate id ${c.id}`);
    ids.add(c.id);
    assert.ok(isText(c.name), where);
    assert.ok(categoryIds.has(c.category), `${where}: unknown category ${c.category}`);
    assert.ok(isText(c.summary) && /[.)]$/.test(c.summary), `${where}: summary should be a sentence`);
    assert.ok(Array.isArray(c.examples) && c.examples.length > 0, `${where}: no examples`);
    for (const e of c.examples) {
      assert.deepEqual(Object.keys(e).sort(), ['cmd', 'note'], `${where}: example keys`);
      assert.ok(isText(e.cmd) && isText(e.note), `${where}: empty example`);
      assert.ok(!e.cmd.includes('\n'), `${where}: one line per example`);
    }
    for (const key of ['aliases', 'tags', 'tips']) {
      if (key in c) assert.ok(isTextList(c[key]), `${where}: ${key}`);
    }
    if ('root' in c) assert.equal(c.root, true, `${where}: root is only set when true`);
    if ('danger' in c) assert.ok(isText(c.danger), `${where}: danger`);
  }
});

test('the first example uses the command itself', () => {
  for (const c of commands) {
    const names = [c.name, ...(c.aliases ?? [])];
    assert.ok(names.some((n) => c.examples[0].cmd.includes(n)), `${c.id}: "${c.examples[0].cmd}"`);
  }
});

test('ids, names and examples are not repeated', () => {
  const names = new Set();
  const cmds = new Set();
  for (const c of commands) {
    assert.ok(!names.has(c.name), `duplicate name ${c.name}`);
    names.add(c.name);
    for (const e of c.examples) {
      assert.ok(!cmds.has(e.cmd), `duplicate example ${e.cmd}`);
      cmds.add(e.cmd);
    }
  }
});

test('inline code markers are balanced', () => {
  const texts = [data.description, ...data.conventions];
  for (const c of commands) texts.push(c.summary, c.danger ?? '', ...(c.tips ?? []), ...c.examples.map((e) => e.note));
  for (const t of texts) assert.equal((t.match(/`/g) ?? []).length % 2, 0, `unbalanced backticks: ${t}`);
});

test('examples only use placeholder domains, emails and documentation IPs', () => {
  const allowedHosts = /(^|\.)example\.(com|test)$|^(localhost|db\.internal|wordpress\.org)$/;
  const allowedIps = /^(127\.0\.0\.1|0\.0\.0\.0|1\.1\.1\.1|8\.8\.8\.8|10\.\d+\.\d+\.\d+|192\.0\.2\.\d+|198\.51\.100\.\d+|203\.0\.113\.\d+)$/;
  for (const c of commands) {
    for (const { cmd } of c.examples) {
      for (const ip of cmd.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) ?? []) {
        assert.match(ip, allowedIps, `${c.id}: ${ip}`);
      }
      for (const email of cmd.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g) ?? []) {
        const host = email.split('@')[1];
        if (/^\d/.test(host)) continue; // user@203.0.113.10, checked above
        assert.match(host, allowedHosts, `${c.id}: ${email}`);
      }
      for (const url of cmd.match(/https?:\/\/[^\s/'"#]+/g) ?? []) {
        const host = url.replace(/^https?:\/\//, '').replace(/:\d+$/, '');
        if (allowedIps.test(host)) continue;
        assert.match(host, allowedHosts, `${c.id}: ${url}`);
      }
    }
  }
});

const bash = spawnSync('bash', ['--version'], { encoding: 'utf8' });

test('every example is valid shell syntax', { skip: bash.status !== 0 && 'bash not available' }, () => {
  const all = commands.flatMap((c) => c.examples.map((e) => ({ id: c.id, cmd: e.cmd })));
  const dir = mkdtempSync(join(tmpdir(), 'lcwd-'));
  try {
    // One check for the whole set; only on failure check one by one to name the culprit.
    const file = join(dir, 'all.sh');
    writeFileSync(file, all.map((e) => e.cmd).join('\n') + '\n');
    if (spawnSync('bash', ['-n', file]).status === 0) return;
    const broken = all.filter((e, i) => {
      const one = join(dir, `${i}.sh`);
      writeFileSync(one, e.cmd + '\n');
      return spawnSync('bash', ['-n', one]).status !== 0;
    });
    assert.deepEqual(broken, [], 'examples with shell syntax errors');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('search finds the obvious command for common questions', async () => {
  const { createIndex, search } = await import('../js/search.js');
  const index = createIndex(commands);
  const top = (q) => search(index, q).slice(0, 3).map((r) => r.entry.id);
  assert.ok(top('disk full').includes('df'), 'disk full');
  assert.ok(top('open ports').includes('ss'), 'open ports');
  assert.ok(top('permission denied').includes('chmod'), 'permission denied');
  assert.ok(top('ssl').includes('certbot'), 'ssl');
  assert.ok(top('queue workers').includes('supervisorctl'), 'queue workers');
  assert.equal(search(index, 'tar')[0].entry.id, 'tar');
  assert.equal(search(index, 'nginx')[0].entry.id, 'nginx');
});
