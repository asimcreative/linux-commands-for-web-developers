// Search and text helpers. Pure functions with no DOM access, so the same
// module runs in the browser and in the Node test runner.

const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}

export function normalize(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

// Split a query into terms. "Quoted text" stays one term. Punctuation is
// kept on purpose, because "-rf", "2>&1" and "/var/log" are real searches.
export function tokenize(query) {
  const terms = [];
  const pattern = /"([^"]+)"|(\S+)/g;
  const text = normalize(query);
  let match;
  while ((match = pattern.exec(text)) !== null) {
    const term = (match[1] ?? match[2]).trim();
    if (term && !terms.includes(term)) terms.push(term);
  }
  return terms;
}

const isWordChar = (ch) => ch !== undefined && /[\p{L}\p{N}_]/u.test(ch);

// How well a single term matches a single field. 0 means no match.
export function termScore(text, term) {
  if (!text || !term) return 0;
  if (text === term) return 8;
  let at = text.indexOf(term);
  if (at === -1) return 0;
  if (at === 0) return 5;
  while (at !== -1) {
    // A hit at a word boundary ("log" in "/var/log") beats a mid-word one.
    if (!isWordChar(text[at - 1]) || !isWordChar(term[0])) return 3;
    at = text.indexOf(term, at + 1);
  }
  return 1;
}

// The fields a command is searched by, strongest first.
export const COMMAND_FIELDS = [
  { name: 'name', weight: 6, get: (c) => c.name },
  { name: 'aliases', weight: 4, get: (c) => c.aliases ?? [] },
  { name: 'summary', weight: 2.5, get: (c) => c.summary },
  { name: 'tags', weight: 2.5, get: (c) => c.tags ?? [] },
  { name: 'examples', weight: 1.5, get: (c) => c.examples.map((e) => `${e.cmd} ${e.note}`) },
  { name: 'tips', weight: 1, get: (c) => c.tips ?? [] },
];

export function createIndex(entries, fields = COMMAND_FIELDS) {
  return entries.map((entry, order) => ({
    entry,
    order,
    fields: fields.map((field) => {
      const raw = field.get(entry);
      return { weight: field.weight, text: normalize(Array.isArray(raw) ? raw.join(' • ') : raw) };
    }),
  }));
}

/**
 * Search the index. Every term has to match some field (AND search).
 * Returns [{ entry, score }] best first; ties keep the data file order.
 * An empty query returns every entry (in the chosen category) in order.
 */
export function search(index, query, { category = null } = {}) {
  const terms = tokenize(query);
  const phrase = normalize(query).trim();
  const results = [];

  for (const item of index) {
    if (category && item.entry.category !== category) continue;
    if (terms.length === 0) {
      results.push({ entry: item.entry, score: 0, order: item.order });
      continue;
    }
    let total = 0;
    let all = true;
    for (const term of terms) {
      let best = 0;
      for (const field of item.fields) best = Math.max(best, termScore(field.text, term) * field.weight);
      if (best === 0) {
        all = false;
        break;
      }
      total += best;
    }
    if (!all) continue;
    if (terms.length > 1 && item.fields.some((f) => f.text.includes(phrase))) total += 6;
    results.push({ entry: item.entry, score: total, order: item.order });
  }

  results.sort((a, b) => b.score - a.score || a.order - b.order);
  return results.map(({ entry, score }) => ({ entry, score }));
}

export function countByCategory(results) {
  const counts = {};
  for (const { entry } of results) counts[entry.category] = (counts[entry.category] ?? 0) + 1;
  return counts;
}

// Escape text and wrap every case-insensitive occurrence of the terms in <mark>.
export function highlight(raw, terms = []) {
  const text = String(raw ?? '');
  const lower = text.toLowerCase();
  if (!terms.length || lower.length !== text.length) return escapeHtml(text);

  const ranges = [];
  for (const term of terms) {
    for (let at = lower.indexOf(term); at !== -1; at = lower.indexOf(term, at + term.length)) {
      ranges.push([at, at + term.length]);
    }
  }
  if (!ranges.length) return escapeHtml(text);
  ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const merged = [ranges[0]];
  for (const [start, end] of ranges.slice(1)) {
    const last = merged[merged.length - 1];
    if (start <= last[1]) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
  }

  let html = '';
  let cursor = 0;
  for (const [start, end] of merged) {
    html += escapeHtml(text.slice(cursor, start)) + '<mark>' + escapeHtml(text.slice(start, end)) + '</mark>';
    cursor = end;
  }
  return html + escapeHtml(text.slice(cursor));
}

// Escape text, turn `backticks` into <code> and mark search terms.
export function formatInline(text, terms = []) {
  return String(text ?? '')
    .split(/(`[^`]+`)/g)
    .map((part) =>
      part.length > 2 && part.startsWith('`') && part.endsWith('`')
        ? `<code>${highlight(part.slice(1, -1), terms)}</code>`
        : highlight(part, terms),
    )
    .join('');
}
