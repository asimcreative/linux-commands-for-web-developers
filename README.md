# Linux Commands for Web Developers: VPS and cPanel cheat sheet

Linux Commands for Web Developers is a free, open-source, searchable Linux commands cheat sheet for web developers who run Laravel, WordPress or plain PHP sites on a VPS or a cPanel server. It covers 182 commands in 16 categories (files, permissions, processes, systemd, nginx, Apache, PHP-FPM, cron, SSH, logs, disk, databases and cPanel/WHM), each with real, copyable examples and the gotchas that bite in production. Built by [Muhammad Asim Saleem](https://www.asimsaleem.dev).

**Live demo: https://asimcreative.github.io/linux-commands-for-web-developers/** · Run it locally: `git clone https://github.com/asimcreative/linux-commands-for-web-developers.git && cd linux-commands-for-web-developers && npm start`

[![CI](https://github.com/asimcreative/linux-commands-for-web-developers/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/linux-commands-for-web-developers/actions/workflows/ci.yml) [![Live demo](https://img.shields.io/badge/demo-live-f7b32b)](https://asimcreative.github.io/linux-commands-for-web-developers/) [![Commands](https://img.shields.io/badge/commands-182-0d1117)](COMMANDS.md) [![Code: MIT](https://img.shields.io/badge/code-MIT-blue)](LICENSE) [![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey)](LICENSE-CONTENT)

![Linux Commands for Web Developers: search box, category filters and command cards with copyable examples](docs/screenshot.png)

Prefer plain text? Every command and example is also in [COMMANDS.md](COMMANDS.md).

## Features

- **Written for web work, not for sysadmin exams.** Examples use real paths and tasks: `storage/logs/laravel.log`, `/etc/nginx/sites-available`, PHP-FPM sockets, `wp-content/uploads`, `.env` files and queue workers.
- **Search by problem.** Type `disk full`, `502`, `permission denied`, `open ports`, `ssl` or `queue workers` and the right commands come up, not only exact names.
- **cPanel and shared hosting included.** EasyApache `ea-php` binaries, `uapi`, `whmapi1`, `/scripts/restartsrv_*`, `pkgacct`, CageFS, quotas, and cron lines that work on cPanel.
- **Safe by default.** Destructive commands carry a warning (`rm -rf`, `rsync --delete`, `crontab -r`, `git reset --hard`, `redis-cli flushall`), and commands that need root are badged.
- **Debian/Ubuntu first, RHEL noted.** Where AlmaLinux, Rocky or CloudLinux differ (service names, `dnf`, `firewall-cmd`, web server user) the tips say so.
- **Copy and go.** One click copies a command; deep links (`#cmd-rsync`) and shareable searches (`?q=logs&cat=services`) work.
- **No build step, no dependencies, no tracking.** Plain HTML, CSS and ES modules. Nothing loads from a CDN.

## What is inside

| Category | Examples |
| --- | --- |
| Files and directories | `ls`, `find`, `ln -sfn`, `cp -a`, `truncate`, `mktemp` |
| Reading and searching text | `tail -f`, `grep -rn`, `sed -i`, `awk` log reports, `jq`, `xargs` |
| Permissions and users | `chmod`, `chown`, `setfacl`, `sudo -u www-data`, `visudo`, `chattr` |
| Processes and resources | `ps`, `top`, `htop`, `lsof +L1`, `kill -USR2`, `tmux`, `free -h` |
| systemd and services | `systemctl`, `journalctl`, `systemd-run`, `timedatectl`, `supervisorctl` |
| nginx, Apache and PHP | `nginx -t`, `apachectl -S`, `php-fpm8.3 -t`, `composer`, `php artisan`, `wp`, `certbot`, `openssl` |
| Networking and DNS | `ss -tulpn`, `dig`, `curl --resolve`, `nc -zv`, `ufw`, `firewall-cmd`, `fail2ban-client` |
| SSH, Git and file transfer | `ssh -L` tunnels, `ssh-keygen`, `rsync`, `scp`, `sshd -t`, `git reset --hard` |
| Logs and auditing | `dmesg` OOM kills, `logrotate -d`, `zgrep`, `last`, `goaccess` |
| Cron and scheduling | `crontab`, systemd timers, `at`, `flock`, `date` |
| Disk and storage | `df -i`, `du`, `ncdu`, swap files, `lsblk`, `quota` |
| Archives and compression | `tar`, `gzip`, `zip`, `unzip`, `xz` |
| Packages and updates | `apt`, `dpkg`, `dnf`, `rpm`, `snap` |
| Databases and caches | `mysql`, `mysqldump --single-transaction`, `mysqlcheck`, `redis-cli`, `psql`, `pg_dump` |
| System info and shell | `uname`, `/etc/os-release`, `env`, `alias`, `ulimit`, `sha256sum` |
| cPanel and WHM | `ea-php`, `uapi`, `whmapi1`, `restartsrv`, `pkgacct`, `upcp`, `cagefsctl` |

### A taste

```bash
# Top 10 client IPs in the nginx access log
awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -rn | head

# Test the new server before you change DNS
curl --resolve example.com:443:203.0.113.10 https://example.com/

# Disk is "full" but du disagrees: deleted files still held open
sudo lsof +L1

# Let both the deploy user and PHP-FPM write to Laravel's folders
sudo setfacl -R -m u:www-data:rwX -m u:deploy:rwX storage bootstrap/cache
```

## Run locally

Requires Node.js 22 or newer. There are no dependencies to install.

```bash
git clone https://github.com/asimcreative/linux-commands-for-web-developers.git
cd linux-commands-for-web-developers
npm start          # http://127.0.0.1:8080
```

Browsers block `fetch()` and ES modules on `file://` URLs, so open the page through `npm start` (or any static server such as `php -S localhost:8080`) instead of double-clicking `index.html`.

| Command | What it does |
| --- | --- |
| `npm start` | Serve the site with a tiny zero-dependency Node server (`PORT` changes the port; it listens on `127.0.0.1` only, `HOST=0.0.0.0` opens it to your network) |
| `npm test` | Check the data schema, placeholder domains and IPs, shell syntax of every example (with `bash -n`), search ranking, Markdown sync and page basics |
| `npm run build` | Rebuild `COMMANDS.md` from `data/commands.json` |

## Project layout

```
index.html              page shell and SEO tags
css/styles.css          dark and light themes
js/app.js               rendering, filters, copy buttons, deep links, shortcuts
js/search.js            search and text helpers (pure, unit tested)
data/commands.json      all content: the single source of truth
COMMANDS.md             Markdown version, built from the JSON
docs/screenshot.png     preview image for the README and social cards
scripts/                local server and Markdown builder
tests/                  node:test suites
```

## FAQ

### Will these commands work on shared cPanel hosting?

The ones that work inside your home directory will (`ls`, `find`, `grep`, `tar`, `mysqldump`, `crontab`, `rsync`, `wp`, `php`...). Anything marked *root* or using `sudo` needs a VPS or a dedicated server. The cPanel section notes which tools run as the account user.

### Why are the examples written for Ubuntu?

Ubuntu and Debian are the most common VPS images. The tips cover the usual differences on AlmaLinux, Rocky Linux and CloudLinux, which most cPanel servers run.

### Are the examples tested?

Every example is checked for valid shell syntax and uses only placeholder domains (`example.com`) and documentation IP ranges (`203.0.113.0/24`). They are not run automatically, because most of them change a server, so if you spot a flag that behaves differently on your distro, please open an issue.

### Can I use this cheat sheet in my own docs or training?

Yes. The content is CC BY 4.0: credit the project with a link. The code is MIT.

### Is it free, and does it track me?

Yes, it is free and open source. The page sets no cookies, has no analytics and loads nothing from a CDN.

## Contributing

1. Edit `data/commands.json`. Each command has `id`, `name`, `category`, `summary` and `examples` (`cmd` plus `note`), and optional `aliases`, `tags`, `tips`, `danger` and `root`.
2. Use placeholders: `example.com`, `/var/www/example.com`, `deploy`, and IPs from `192.0.2.0/24`, `198.51.100.0/24` or `203.0.113.0/24`.
3. Run `npm run build`, then `npm test`.
4. Open a pull request saying what you changed and why.

## License

Code is released under the [MIT License](LICENSE). The cheat sheet content (`data/commands.json` and `COMMANDS.md`) is licensed under [CC BY 4.0](LICENSE-CONTENT).

---

Built by [Asim Saleem](https://www.asimsaleem.dev).
