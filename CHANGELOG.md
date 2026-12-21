# Changelog

All notable changes to this project are documented here.

## 1.0.1 - 2026-12-21

- Fixed the Laravel Redis examples in `redis-cli` and `watch`: they used the bare key `queues:default` and the pattern `laravel_cache:*`, which match nothing in a default Laravel app because every key starts with `REDIS_PREFIX` (`laravel-database-` since Laravel 12, `laravel_database_` before). The queue examples now use `laravel-database-queues:default` and explain the prefix, and the cache scan uses `*cache*`. `COMMANDS.md` rebuilt.
- Security: `npm start` listened on all network interfaces and served every file in the folder, so anyone on the same network could read the repository, `.git` included. It now listens on `127.0.0.1` (`HOST=0.0.0.0` opts in to network access) and never serves paths with a dot segment. New tests cover both.
- `sshd` now shows how to apply a new port on Ubuntu 24.04 and newer, where systemd holds the port through `ssh.socket` and reloading `ssh` leaves the old port open. `last` names the replacements on Debian 13, which no longer ships `last` and `lastb`. `COMMANDS.md` rebuilt.

## 1.0.0 - 2026-12-16

First release.

- 182 Linux commands in 16 categories for web developers on VPS and cPanel servers: files, text, permissions, processes, systemd, nginx/Apache/PHP, networking, SSH and Git, logs, cron, disk, archives, packages, databases, system info and cPanel/WHM.
- Every command has a summary and copyable examples with notes; tips cover RHEL-family differences, and destructive commands carry a warning.
- Searchable page with category filters and live counts, copy buttons, deep links (`#cmd-rsync`), shareable searches (`?q=logs&cat=services`), `/` and `Esc` shortcuts, dark and light themes, and print styles.
- `COMMANDS.md`, a Markdown version built from `data/commands.json`.
- `npm test` suites for the data schema, placeholder domains and IPs, shell syntax of every example, search ranking, Markdown sync and page basics.
