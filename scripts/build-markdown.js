// Build COMMANDS.md from data/commands.json so the whole cheat sheet reads
// well on GitHub and works without JavaScript.
//
//   npm run build
//
// The tests fail when COMMANDS.md is out of date.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
export const SITE_URL = 'https://asimcreative.github.io/linux-commands-for-web-developers/';

// Heading anchors the way GitHub creates them.
export function githubSlug(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

// Escape Markdown outside `code spans`.
export function mdInline(text) {
  return String(text)
    .split(/(`[^`]+`)/g)
    .map((part) => (part.length > 2 && part.startsWith('`') && part.endsWith('`')
      ? part
      : part.replace(/([\\*_[\]<>|])/g, '\\$1')))
    .join('');
}

export function buildMarkdown(data) {
  const out = [];
  const total = data.commands.length;
  out.push(`# ${data.title}`, '');
  out.push(`${data.description} ${total} commands in ${data.categories.length} categories.`, '');
  out.push(`Searchable version with copy buttons: ${SITE_URL}`, '');
  out.push('**Before you copy:**', '');
  for (const c of data.conventions) out.push(`- ${mdInline(c)}`);
  out.push('', '## Contents', '');

  for (const cat of data.categories) {
    const cmds = data.commands.filter((c) => c.category === cat.id);
    const links = cmds.map((c) => `[${c.name}](#${githubSlug(c.name)})`).join(', ');
    out.push(`- **[${cat.name}](#${githubSlug(cat.name)})**: ${links}`);
  }

  for (const cat of data.categories) {
    out.push('', `## ${cat.name}`, '', mdInline(cat.blurb));
    for (const c of data.commands.filter((cmd) => cmd.category === cat.id)) {
      out.push('', `### ${c.name}`, '');
      let line = mdInline(c.summary);
      if (c.aliases?.length) line += ` Also: ${c.aliases.map((a) => `\`${a}\``).join(', ')}.`;
      if (c.root) line += ' Usually needs `sudo`.';
      out.push(line);
      if (c.danger) out.push('', `> **Careful:** ${mdInline(c.danger)}`);
      out.push('', '```bash');
      c.examples.forEach((e, i) => {
        if (i > 0) out.push('');
        out.push(`# ${e.note.replace(/`/g, '')}`, e.cmd);
      });
      out.push('```');
      if (c.tips?.length) {
        out.push('');
        for (const tip of c.tips) out.push(`- ${mdInline(tip)}`);
      }
    }
  }

  out.push('', '---', '', 'Built by [Asim Saleem](https://www.asimsaleem.dev). Content licensed under CC BY 4.0.', '');
  return out.join('\n');
}

export function readData() {
  return JSON.parse(readFileSync(new URL('data/commands.json', root), 'utf8'));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL('COMMANDS.md', root), buildMarkdown(readData()));
  console.log('COMMANDS.md updated');
}
