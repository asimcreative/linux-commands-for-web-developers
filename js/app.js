import { createIndex, search, tokenize, countByCategory, highlight, formatInline, escapeHtml } from './search.js';

const $ = (selector) => document.querySelector(selector);
const input = $('#search');
const results = $('#results');
const chips = $('#chips');
const status = $('#status');

const state = { query: '', category: null };
let data;
let index;

function readUrl() {
  const params = new URLSearchParams(location.search);
  state.query = params.get('q') ?? '';
  const cat = params.get('cat');
  state.category = data.categories.some((c) => c.id === cat) ? cat : null;
  input.value = state.query;
}

function writeUrl() {
  const params = new URLSearchParams();
  if (state.query.trim()) params.set('q', state.query.trim());
  if (state.category) params.set('cat', state.category);
  const qs = params.toString();
  history.replaceState(null, '', (qs ? `?${qs}` : location.pathname) + location.hash);
}

function renderChips(counts, total) {
  const chip = (id, label, count) => {
    const pressed = state.category === id;
    return `<button type="button" class="chip" data-cat="${id ?? ''}" aria-pressed="${pressed}"${count === 0 && !pressed ? ' disabled' : ''}>
      ${escapeHtml(label)} <span class="chip-count">${count}</span></button>`;
  };
  chips.innerHTML = chip(null, 'All', total) + data.categories.map((c) => chip(c.id, c.name, counts[c.id] ?? 0)).join('');
}

function renderCommand(c, terms) {
  const aka = c.aliases?.length ? `<span class="aka">also ${c.aliases.map((a) => `<code>${highlight(a, terms)}</code>`).join(' ')}</span>` : '';
  const root = c.root ? '<span class="badge" title="Usually needs sudo">root</span>' : '';
  const danger = c.danger ? `<p class="danger"><strong>Careful:</strong> ${formatInline(c.danger, terms)}</p>` : '';
  const examples = c.examples
    .map((e) => `<li class="example">
        <div class="cmd"><pre><code>${highlight(e.cmd, terms)}</code></pre>
          <button type="button" class="copy" data-copy="${escapeHtml(e.cmd)}" aria-label="Copy command: ${escapeHtml(e.cmd)}">Copy</button></div>
        <p class="note">${formatInline(e.note, terms)}</p>
      </li>`)
    .join('');
  const tips = c.tips?.length ? `<ul class="tips">${c.tips.map((t) => `<li>${formatInline(t, terms)}</li>`).join('')}</ul>` : '';
  return `<article class="card" id="cmd-${c.id}" aria-labelledby="t-${c.id}">
    <div class="card-head">
      <h3 class="card-title" id="t-${c.id}"><a href="#cmd-${c.id}">${highlight(c.name, terms)}</a></h3>${root}${aka}
    </div>
    <p class="summary">${formatInline(c.summary, terms)}</p>
    ${danger}
    <ul class="examples">${examples}</ul>
    ${tips}
  </article>`;
}

function render() {
  const all = search(index, state.query);
  const counts = countByCategory(all);
  renderChips(counts, all.length);

  const shown = state.category ? all.filter((r) => r.entry.category === state.category) : all;
  const terms = tokenize(state.query);
  const total = data.commands.length;

  if (!shown.length) {
    results.innerHTML = `<p class="empty">No command matches <strong>${escapeHtml(state.query)}</strong>. Try a shorter word, or a task such as <em>logs</em> or <em>backup</em>.</p>`;
    status.textContent = 'No matches.';
    return;
  }

  // Without a query keep the data order grouped by category; with a query
  // show the best hits first, still grouped so each heading stays useful.
  const order = terms.length
    ? [...new Set(shown.map((r) => r.entry.category))]
    : data.categories.map((c) => c.id).filter((id) => shown.some((r) => r.entry.category === id));

  results.innerHTML = order
    .map((id) => {
      const cat = data.categories.find((c) => c.id === id);
      const items = shown.filter((r) => r.entry.category === id).map((r) => renderCommand(r.entry, terms)).join('');
      return `<section class="group" aria-labelledby="g-${id}">
        <h2 class="group-title" id="g-${id}">${escapeHtml(cat.name)}</h2>
        <p class="group-blurb">${formatInline(cat.blurb)}</p>
        ${items}
      </section>`;
    })
    .join('');

  status.textContent = terms.length || state.category
    ? `${shown.length} of ${total} commands`
    : `${total} commands in ${data.categories.length} categories`;
}

async function copy(button) {
  const text = button.dataset.copy;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  button.textContent = 'Copied';
  button.classList.add('copied');
  setTimeout(() => {
    button.textContent = 'Copy';
    button.classList.remove('copied');
  }, 1400);
}

function setupTheme() {
  const button = $('#theme-toggle');
  const sync = () => {
    const theme = document.documentElement.dataset.theme;
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  };
  button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('lcwd-theme', next);
    } catch {}
    sync();
  });
  sync();
}

function setupEvents() {
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.query = input.value;
      writeUrl();
      render();
    }, 80);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      input.value = '';
      state.query = '';
      writeUrl();
      render();
    } else if (event.key === 'Enter') {
      const first = results.querySelector('.card');
      if (first) {
        first.scrollIntoView({ block: 'start' });
        first.querySelector('.card-title a').focus({ preventScroll: true });
      }
    }
  });

  chips.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip || chip.disabled) return;
    const id = chip.dataset.cat || null;
    state.category = state.category === id ? null : id;
    writeUrl();
    render();
  });

  results.addEventListener('click', (event) => {
    const button = event.target.closest('.copy');
    if (button) copy(button);
  });

  document.addEventListener('keydown', (event) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? '');
    if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      input.focus();
      input.select();
    }
  });
}

async function start() {
  setupTheme();
  try {
    const response = await fetch('data/commands.json');
    data = await response.json();
  } catch {
    results.innerHTML = '<p class="notice">Could not load the command list. Open the page through a web server (for example <code>npm start</code>), not as a file.</p>';
    return;
  }
  index = createIndex(data.commands);
  $('#conventions').innerHTML = data.conventions.map((c) => `<li>${formatInline(c)}</li>`).join('');
  readUrl();
  setupEvents();
  render();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

start();
