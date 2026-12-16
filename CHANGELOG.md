# Changelog

All notable changes to this project are documented here.

## 1.0.0 - 2026-12-16

First release.

- 182 Linux commands in 16 categories for web developers on VPS and cPanel
  servers: files, text, permissions, processes, systemd, nginx/Apache/PHP,
  networking, SSH and Git, logs, cron, disk, archives, packages, databases,
  system info and cPanel/WHM.
- Every command has a summary and copyable examples with notes; tips cover
  RHEL-family differences, and destructive commands carry a warning.
- Searchable page with category filters and live counts, copy buttons, deep
  links (`#cmd-rsync`), shareable searches (`?q=logs&cat=services`), `/` and
  `Esc` shortcuts, dark and light themes, and print styles.
- `COMMANDS.md`, a Markdown version built from `data/commands.json`.
- `npm test` suites for the data schema, placeholder domains and IPs, shell
  syntax of every example, search ranking, Markdown sync and page basics.
