import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createIndex, search, tokenize, normalize, termScore, highlight, formatInline, escapeHtml, countByCategory,
} from '../js/search.js';

const sample = [
  { id: 'ls', name: 'ls', category: 'files', summary: 'List directory contents.', tags: ['list'], examples: [{ cmd: 'ls -lah', note: 'Long list with hidden files' }] },
  { id: 'tail', name: 'tail', category: 'text', summary: 'Show the end of a file.', tags: ['logs'], examples: [{ cmd: 'tail -f /var/log/nginx/error.log', note: 'Follow the nginx error log' }] },
  { id: 'chmod', name: 'chmod', category: 'permissions', summary: 'Change file mode bits.', aliases: ['permissions'], examples: [{ cmd: 'chmod -R 775 storage', note: 'Make Laravel storage writable' }] },
  { id: 'journalctl', name: 'journalctl', category: 'services', summary: 'Read the systemd journal.', tags: ['logs'], examples: [{ cmd: 'journalctl -u nginx -f', note: 'Follow a unit' }] },
];
const index = createIndex(sample);
const ids = (query, opts) => search(index, query, opts).map((r) => r.entry.id);

test('normalize lowercases and strips accents', () => {
  assert.equal(normalize('CAFÉ Ls'), 'cafe ls');
});

test('tokenize keeps quoted phrases and punctuation', () => {
  assert.deepEqual(tokenize('tail "error log" -f'), ['tail', 'error log', '-f']);
  assert.deepEqual(tokenize('  2>&1  2>&1 '), ['2>&1']);
  assert.deepEqual(tokenize(''), []);
});

test('termScore prefers exact, then prefix, then word boundary', () => {
  assert.ok(termScore('ls', 'ls') > termScore('lsof', 'ls'));
  assert.ok(termScore('lsof', 'ls') > termScore('/var/log', 'log'));
  assert.ok(termScore('/var/log', 'log') > termScore('blog', 'log'));
  assert.equal(termScore('chmod', 'xyz'), 0);
});

test('empty query returns everything in data order', () => {
  assert.deepEqual(ids(''), ['ls', 'tail', 'chmod', 'journalctl']);
});

test('exact command name ranks first', () => {
  assert.equal(ids('tail')[0], 'tail');
  assert.equal(ids('chmod')[0], 'chmod');
});

test('finds commands by summary, tags, aliases and examples', () => {
  assert.deepEqual(ids('logs').sort(), ['journalctl', 'tail']);
  assert.deepEqual(ids('permissions'), ['chmod']);
  assert.deepEqual(ids('laravel storage'), ['chmod']);
  assert.deepEqual(ids('/var/log/nginx'), ['tail']);
});

test('all terms must match', () => {
  assert.deepEqual(ids('nginx follow'), ['tail', 'journalctl']);
  assert.deepEqual(ids('nginx chmod'), []);
});

test('category filter narrows results', () => {
  assert.deepEqual(ids('logs', { category: 'services' }), ['journalctl']);
  assert.deepEqual(ids('', { category: 'files' }), ['ls']);
});

test('countByCategory counts results', () => {
  assert.deepEqual(countByCategory(search(index, 'logs')), { text: 1, services: 1 });
});

test('highlight escapes HTML and marks terms', () => {
  assert.equal(highlight('a <b> & c', []), 'a &lt;b&gt; &amp; c');
  assert.equal(highlight('tail -f error.log', ['log']), 'tail -f error.<mark>log</mark>');
  assert.equal(highlight('lslsls', ['ls', 'sl']), '<mark>lslsls</mark>');
  assert.equal(highlight('2>&1', ['>&']), '2<mark>&gt;&amp;</mark>1');
});

test('formatInline turns backticks into code and stays safe', () => {
  assert.equal(formatInline('Run `ls -l` now'), 'Run <code>ls -l</code> now');
  assert.equal(formatInline('<script>'), '&lt;script&gt;');
  assert.equal(formatInline('use `sudo`', ['sudo']), 'use <code><mark>sudo</mark></code>');
});

test('escapeHtml handles null and quotes', () => {
  assert.equal(escapeHtml(null), '');
  assert.equal(escapeHtml(`"'`), '&quot;&#39;');
});
