# Linux Commands for Web Developers

The Linux commands web developers actually use on VPS and cPanel servers, with real examples for Laravel, WordPress, nginx, Apache and PHP-FPM. 182 commands in 16 categories.

Searchable version with copy buttons: https://asimcreative.github.io/linux-commands-for-web-developers/

**Before you copy:**

- Examples target Ubuntu/Debian. Where AlmaLinux, Rocky or CloudLinux (the usual cPanel base) differ, the tips say so.
- `example.com`, `/var/www/example.com`, `deploy` and `example` (a cPanel account) are placeholders. Replace them with your own.
- Commands that change system files or services need `sudo`. On shared cPanel hosting you usually cannot use `sudo`, so stick to your home directory.

## Contents

- **[Files and directories](#files-and-directories)**: [pwd](#pwd), [ls](#ls), [cd](#cd), [tree](#tree), [mkdir](#mkdir), [touch](#touch), [cp](#cp), [mv](#mv), [rm](#rm), [rmdir](#rmdir), [ln](#ln), [find](#find), [locate](#locate), [stat](#stat), [file](#file), [realpath](#realpath), [basename](#basename), [mktemp](#mktemp), [truncate](#truncate)
- **[Reading and searching text](#reading-and-searching-text)**: [cat](#cat), [less](#less), [head](#head), [tail](#tail), [wc](#wc), [grep](#grep), [sed](#sed), [awk](#awk), [cut](#cut), [sort](#sort), [uniq](#uniq), [tr](#tr), [diff](#diff), [tee](#tee), [xargs](#xargs), [column](#column), [jq](#jq), [nl](#nl), [strings](#strings)
- **[Permissions and users](#permissions-and-users)**: [chmod](#chmod), [chown](#chown), [chgrp](#chgrp), [umask](#umask), [id](#id), [whoami](#whoami), [useradd](#useradd), [usermod](#usermod), [userdel](#userdel), [passwd](#passwd), [sudo](#sudo), [su](#su), [visudo](#visudo), [setfacl](#setfacl), [chattr](#chattr)
- **[Processes and resources](#processes-and-resources)**: [ps](#ps), [top](#top), [htop](#htop), [kill](#kill), [pkill](#pkill), [killall](#killall), [jobs](#jobs), [nohup](#nohup), [nice](#nice), [lsof](#lsof), [fuser](#fuser), [watch](#watch), [timeout](#timeout), [tmux](#tmux), [screen](#screen), [uptime](#uptime), [free](#free), [vmstat](#vmstat)
- **[systemd and services](#systemd-and-services)**: [systemctl](#systemctl), [journalctl](#journalctl), [service](#service), [systemd-analyze](#systemd-analyze), [systemd-run](#systemd-run), [hostnamectl](#hostnamectl), [timedatectl](#timedatectl), [shutdown](#shutdown), [supervisorctl](#supervisorctl)
- **[nginx, Apache and PHP](#nginx-apache-and-php)**: [nginx](#nginx), [apachectl](#apachectl), [a2ensite](#a2ensite), [php](#php), [php-fpm](#php-fpm), [update-alternatives](#update-alternatives), [composer](#composer), [php artisan](#php-artisan), [wp](#wp), [certbot](#certbot), [openssl](#openssl), [htpasswd](#htpasswd), [ab](#ab)
- **[Networking and DNS](#networking-and-dns)**: [ip](#ip), [ss](#ss), [netstat](#netstat), [ping](#ping), [traceroute](#traceroute), [dig](#dig), [nslookup](#nslookup), [curl](#curl), [wget](#wget), [nc](#nc), [ufw](#ufw), [firewall-cmd](#firewall-cmd), [iptables](#iptables), [fail2ban-client](#fail2ban-client), [tcpdump](#tcpdump), [whois](#whois), [hostname](#hostname), [nmap](#nmap)
- **[SSH, Git and file transfer](#ssh-git-and-file-transfer)**: [ssh](#ssh), [ssh-keygen](#ssh-keygen), [ssh-copy-id](#ssh-copy-id), [ssh-agent](#ssh-agent), [sshd](#sshd), [scp](#scp), [rsync](#rsync), [sftp](#sftp), [git](#git)
- **[Logs and auditing](#logs-and-auditing)**: [dmesg](#dmesg), [logrotate](#logrotate), [zgrep](#zgrep), [last](#last), [w](#w), [logger](#logger), [goaccess](#goaccess)
- **[Cron and scheduling](#cron-and-scheduling)**: [crontab](#crontab), [systemctl list-timers](#systemctl-list-timers), [at](#at), [flock](#flock), [run-parts](#run-parts), [date](#date)
- **[Disk and storage](#disk-and-storage)**: [df](#df), [du](#du), [ncdu](#ncdu), [lsblk](#lsblk), [mount](#mount), [findmnt](#findmnt), [blkid](#blkid), [fdisk](#fdisk), [mkfs](#mkfs), [swapon](#swapon), [iostat](#iostat), [quota](#quota)
- **[Archives and compression](#archives-and-compression)**: [tar](#tar), [gzip](#gzip), [zip](#zip), [unzip](#unzip), [xz](#xz)
- **[Packages and updates](#packages-and-updates)**: [apt](#apt), [dpkg](#dpkg), [dnf](#dnf), [rpm](#rpm), [snap](#snap)
- **[Databases and caches](#databases-and-caches)**: [mysql](#mysql), [mysqldump](#mysqldump), [mysqladmin](#mysqladmin), [mysqlcheck](#mysqlcheck), [redis-cli](#redis-cli), [psql](#psql), [pg_dump](#pg_dump)
- **[System info and shell](#system-info-and-shell)**: [uname](#uname), [cat /etc/os-release](#cat-etcos-release), [nproc](#nproc), [env](#env), [export](#export), [which](#which), [history](#history), [alias](#alias), [source](#source), [ulimit](#ulimit), [sysctl](#sysctl), [sha256sum](#sha256sum), [base64](#base64)
- **[cPanel and WHM](#cpanel-and-whm)**: [ea-php](#ea-php), [uapi](#uapi), [whmapi1](#whmapi1), [restartsrv](#restartsrv), [pkgacct](#pkgacct), [upcp](#upcp), [cagefsctl](#cagefsctl)

## Files and directories

Move around, copy, link, find and inspect files in your web root.

### pwd

Print the full path of the current directory.

```bash
# Show where you are, e.g. /home/example/public_html
pwd

# Resolve symlinks, useful when current points at a release folder
pwd -P
```

### ls

List directory contents, with sizes, owners and permissions.

```bash
# Long listing, human sizes, include dotfiles such as .env and .htaccess
ls -lah

# Newest log files first
ls -lt storage/logs | head

# Biggest files first
ls -lS /var/www/example.com/public/uploads | head

# Show the directories themselves, not their contents (check owner and mode)
ls -ld storage bootstrap/cache
```

- The first column (`drwxr-xr-x`) is type plus owner/group/other permissions; columns 3 and 4 are owner and group.

### cd

Change the current directory.

```bash
# Go to the site root
cd /var/www/example.com

# cPanel account web root
cd ~/public_html

# Jump back to the previous directory
cd -

# Up one level
cd ..
```

### tree

Show a directory as an indented tree.

```bash
# Two levels deep, skipping dependency folders
tree -L 2 -I 'vendor|node_modules'

# Directories only
tree -d -L 3 app

# Include human readable sizes and folder totals
tree -h --du storage
```

- Not installed by default: `sudo apt install tree`.

### mkdir

Create directories.

```bash
# Create nested folders in one go (brace expansion)
mkdir -p storage/framework/{cache,sessions,views}

# Timestamped release folder for zero-downtime deploys
mkdir -p /var/www/example.com/releases/$(date +%Y%m%d%H%M%S)

# Create with a specific mode
mkdir -m 750 ~/backups
```

### touch

Create an empty file or update a file's timestamps.

```bash
# Create the log file before fixing its owner
touch storage/logs/laravel.log

# Set a past modification time (handy for testing cleanup scripts)
touch -d '2 days ago' test.txt
```

### cp

Copy files and directories.

```bash
# Start a new environment file
cp .env.example .env

# Copy a folder recursively, keeping owners, modes and timestamps
cp -a public_html public_html.bak

# Quick backup of a config before editing it
cp /etc/nginx/sites-available/example.com{,.bak}

# Never overwrite existing files
cp -n uploads/* /var/www/shared/uploads/
```

### mv

Move or rename files and directories.

```bash
# Rename a file
mv old-name.php new-name.php

# Ask before overwriting
mv -i *.zip ~/archives/

# Swap a new build into place
mv public_html public_html.old && mv build public_html
```

### rm

Delete files and directories. There is no recycle bin.

> **Careful:** Deleted files are gone. Run the same path with `ls` first, and never run `rm -rf` with a variable that might be empty.

```bash
# Delete matching files
rm storage/logs/laravel-2026-01-*.log

# Delete a folder and everything in it
rm -rf node_modules

# Ask before each deletion
rm -ri old-theme/

# Delete a file whose name starts with a dash
rm -- -strange-name.txt
```

- In scripts use `rm -rf "${DIR:?}/cache"`: `${DIR:?}` aborts if the variable is empty instead of deleting `/cache`.

### rmdir

Remove empty directories only, which makes it a safe cleanup tool.

```bash
# Fails if the folder still has files
rmdir old-folder

# Related: remove every empty folder under uploads
find uploads -type d -empty -delete
```

### ln

Create hard or symbolic links.

```bash
# Enable an nginx site
ln -s /etc/nginx/sites-available/example.com /etc/nginx/sites-enabled/

# Atomically point current at a new release
ln -sfn /var/www/example.com/releases/20260101120000 /var/www/example.com/current

# What php artisan storage:link does, when artisan cannot
ln -s ../storage/app/public public/storage
```

- `-n` treats an existing symlink to a directory as a file, so `-sfn` replaces the link instead of creating a link inside it.

### find

Search for files by name, type, size, age or permissions, and act on them.

```bash
# PHP files changed in the last 24 hours (great for spotting injected files)
find . -name '*.php' -mtime -1

# Files bigger than 100 MB
find /var/www/example.com -type f -size +100M

# Delete logs older than 14 days
find storage/logs -name '*.log' -mtime +14 -delete

# Standard folder 755 / file 644 permissions
find . -type d -exec chmod 755 {} + && find . -type f -exec chmod 644 {} +

# PHP files in uploads are almost always malware
find wp-content/uploads -name '*.php'

# World writable files
find . -type f -perm -o+w

# Files owned by root that PHP will not be able to write
find . -user root -path './storage/*'
```

- Test with `-print` first, then add `-delete` as the last expression.

### locate

Find files by name instantly from a prebuilt index. Also: `updatedb`.

```bash
# Every php.ini on the server
locate php.ini

# Refresh the index (runs daily from cron)
sudo updatedb
```

- Install with `sudo apt install plocate`. Results can be up to a day old; use `find` for fresh files.

### stat

Show detailed file metadata: size, mode, owner and timestamps.

```bash
# Full details, including last change time
stat .env

# Octal mode, owner and name for each item
stat -c '%a %U:%G %n' storage/*
```

### file

Detect a file's real type from its content, not its extension.

```bash
# Is this really a JPEG, or a PHP script with a .jpg name?
file uploads/avatar.jpg

# Show MIME type and charset (spot UTF-16 or Windows-1252 exports)
file -i export.csv
```

### realpath

Print the absolute path of a file with symlinks resolved.

```bash
# Which release is live?
realpath current

# Turn a relative path into an absolute one
realpath ../shared/.env
```

### basename

Strip the directory (and optionally a suffix) from a path. Also: `dirname`.

```bash
# Prints site-2026-01-01
basename /var/backups/site-2026-01-01.sql.gz .sql.gz

# Prints /var/www/example.com/public
dirname /var/www/example.com/public/index.php

# In a script: move to the script's own folder
cd "$(dirname "$0")"
```

### mktemp

Create a unique temporary file or directory, safely.

```bash
# Temporary working directory for a script
tmp=$(mktemp -d) && echo "$tmp"

# Clean it up automatically when the script exits
trap 'rm -rf "$tmp"' EXIT
```

### truncate

Shrink or extend a file to a given size.

```bash
# Empty a huge log in place without breaking the process writing to it
truncate -s 0 storage/logs/laravel.log

# Shell-only alternative to empty a file
: > /var/log/nginx/example.com.error.log
```

- Deleting an open log does not free space until the writer restarts; truncating does.

## Reading and searching text

View, filter and transform text: configs, logs, CSV exports and command output.

### cat

Print files, or join several files together.

```bash
# Print a small file
cat .env

# Show hidden characters such as Windows line endings (^M) or tabs
cat -A config.php | head

# Join files
cat part1.sql part2.sql > full.sql
```

### less

Page through large files without loading them all.

```bash
# Open at the end of the file
less +G /var/log/nginx/error.log

# Follow like tail -f; press Ctrl+C to stop and scroll
less +F storage/logs/laravel.log

# Do not wrap long lines
less -S access.log
```

- Inside less: `/text` searches forward, `n` next match, `G` end, `g` start, `q` quit.

### head

Show the first lines of a file or of command output.

```bash
# First 20 lines of a dump (check the header and charset)
head -n 20 database.sql

# First 200 bytes
head -c 200 response.json
```

### tail

Show the last lines of a file, or follow it live.

```bash
# Watch the Laravel log while you reproduce a bug
tail -f storage/logs/laravel.log

# Last 100 lines
tail -n 100 /var/log/nginx/error.log

# Keep following even after logrotate replaces the file
tail -F /var/log/nginx/access.log

# Only live requests that returned 500
tail -f /var/log/nginx/access.log | grep --line-buffered ' 500 '
```

### wc

Count lines, words and bytes.

```bash
# Number of requests in the log
wc -l /var/log/nginx/access.log

# Total lines of PHP in app
find app -name '*.php' | xargs wc -l | tail -1
```

### grep

Search text for lines that match a pattern.

```bash
# Recursive search with line numbers, PHP files only
grep -rn 'DB_HOST' --include='*.php' .

# Case insensitive, last matches
grep -i 'error' storage/logs/laravel.log | tail

# Count 404 responses
grep -c ' 404 ' /var/log/nginx/access.log

# Show a config file without comments and blank lines
grep -v '^#' /etc/php/8.3/fpm/pool.d/www.conf | grep -v '^;' | grep -v '^$'

# Extended regex: WordPress brute force attempts
grep -E 'wp-login|xmlrpc' /var/log/nginx/access.log

# Show context lines around matches
grep -A 5 -B 2 'Stack trace' storage/logs/laravel.log

# List files containing common obfuscated malware patterns
grep -rlE 'eval\(base64_decode|gzinflate\(' public_html
```

### sed

Stream editor: find and replace or print ranges in files.

```bash
# Edit a file in place
sed -i 's/APP_DEBUG=true/APP_DEBUG=false/' .env

# Replace URLs, keeping dump.sql.bak (a different delimiter avoids escaping slashes)
sed -i.bak 's#http://example.com#https://example.com#g' dump.sql

# Print lines 120 to 160
sed -n '120,160p' storage/logs/laravel.log

# Strip Windows line endings that break shell scripts
sed -i 's/\r$//' deploy.sh
```

- Never run search and replace on serialized PHP data (WordPress options) with sed: string lengths change. Use `wp search-replace`.

### awk

Process text column by column, perfect for log analysis.

```bash
# Top 10 client IPs
awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -rn | head

# Requests with a 5xx status (combined log format)
awk '$9 >= 500' /var/log/nginx/access.log

# Most requested URLs
awk '{print $7}' /var/log/nginx/access.log | sort | uniq -c | sort -rn | head -20

# Use : as the separator to list users
awk -F: '{print $1}' /etc/passwd

# Total bytes sent
awk '{sum += $10} END {print sum/1024/1024 " MB"}' /var/log/nginx/access.log
```

### cut

Cut out columns by delimiter or character position.

```bash
# Columns 1 and 3 of a CSV (no quoted commas)
cut -d, -f1,3 users.csv

# Unique visitor IPs
cut -d' ' -f1 /var/log/nginx/access.log | sort -u | wc -l
```

### sort

Sort lines alphabetically, numerically or by size.

```bash
# Numbers, largest first
sort -rn counts.txt

# Sort human sizes such as 4K, 20M, 1G
du -sh * | sort -h

# Sort a CSV by its third column
sort -t, -k3 -n export.csv

# Sort and drop duplicates
sort -u emails.txt
```

### uniq

Collapse or count repeated adjacent lines (sort first).

```bash
# Count how often each line appears
sort ips.txt | uniq -c | sort -rn

# Only lines that are duplicated
sort emails.txt | uniq -d
```

### tr

Translate or delete characters.

```bash
# Remove carriage returns
tr -d '\r' < windows.csv > unix.csv

# Lowercase text
echo 'Hello World' | tr '[:upper:]' '[:lower:]'

# Random 32 character password
tr -dc 'A-Za-z0-9' < /dev/urandom | head -c 32; echo
```

### diff

Compare files or folders line by line.

```bash
# Unified diff of your config change
diff -u nginx.conf.bak nginx.conf

# Which files differ between two folders
diff -rq public_html staging_html

# Compare command output with process substitution
diff <(sort a.txt) <(sort b.txt)
```

### tee

Write output to a file and the screen at the same time.

```bash
# Keep a log of a long command while watching it
composer install 2>&1 | tee install.log

# Write a root-owned file (sudo echo > file does not work)
echo 'vm.swappiness=10' | sudo tee /etc/sysctl.d/99-swappiness.conf

# Append instead of overwrite
echo '127.0.0.1 example.test' | sudo tee -a /etc/hosts
```

### xargs

Build and run commands from input lines.

```bash
# Delete files safely even with spaces in names
find . -name '*.log' -print0 | xargs -0 rm

# Check many URLs, 4 at a time
cat domains.txt | xargs -n1 -P4 curl -s -o /dev/null -w '%{http_code} %{url}\n'

# Lint changed PHP files
git diff --name-only | xargs php -l
```

### column

Format text into aligned columns.

```bash
# Read a CSV as a table
column -t -s, export.csv | less -S

# Tidy messy output
mount | column -t
```

### jq

Query, filter and pretty print JSON.

```bash
# First item of an API response
curl -s https://api.example.com/users | jq '.data[0]'

# List required Composer packages
jq -r '.require | keys[]' composer.json

# Read a single value
jq '.version' package.json

# Filter JSON log lines
jq -c 'select(.level_name == "ERROR")' storage/logs/json.log
```

- Install with `sudo apt install jq`.

### nl

Number lines of a file.

```bash
# Lines 40 to 60 with line numbers, to match an error message
nl -ba config/app.php | sed -n '40,60p'
```

### strings

Print readable text inside binary files.

```bash
# Look for PHP code hidden inside an uploaded image
strings suspicious.jpg | grep -i php
```

## Permissions and users

Owners, modes, ACLs and sudo, the usual cause of 403s and "permission denied".

### chmod

Change file and directory permissions (mode bits).

```bash
# Owner read/write, everyone else read
chmod 644 .htaccess

# Only the owner can read secrets
chmod 600 .env

# Make a script executable
chmod +x deploy.sh

# Laravel writable folders; capital X adds execute to directories only
chmod -R ug+rwX storage bootstrap/cache

# setgid: new files inherit the folder's group
chmod 2775 /var/www/example.com
```

- Numbers are owner/group/other, each the sum of read 4, write 2, execute 1. `755` = rwxr-xr-x, `644` = rw-r--r--.
- Never use `777`. If PHP cannot write, fix the owner or group instead.

### chown

Change the owner and group of files.

```bash
# Deploy user owns the code, web server group can read it
sudo chown -R deploy:www-data /var/www/example.com

# Let PHP-FPM write cache and logs
sudo chown -R www-data:www-data storage bootstrap/cache

# Change the symlink itself, not its target
sudo chown -h deploy:deploy current
```

- The web server user is `www-data` on Debian/Ubuntu, `nginx` or `apache` on RHEL-family systems, and the account user itself on cPanel.

### chgrp

Change only the group of files.

```bash
# Give the web server group access
sudo chgrp -R www-data storage
```

### umask

Show or set the default permissions for new files.

```bash
# Usually 0022: new files 644, new folders 755
umask

# Group writable by default (664/775) for shared deploy groups
umask 002
```

### id

Show a user's UID, GID and groups. Also: `groups`.

```bash
# Who am I and which groups am I in
id

# Groups of the web server user
id www-data

# Just the group names
groups deploy
```

### whoami

Print the current user name.

```bash
# Check before running deploy steps as the wrong user
whoami

# Prints www-data
sudo -u www-data whoami
```

### useradd

Create a user account (low level). Debian also has the friendlier `adduser`. Also: `adduser`. Usually needs `sudo`.

```bash
# Interactive: creates home folder and asks for a password (Debian/Ubuntu)
sudo adduser deploy

# Create with home, bash shell and extra group
sudo useradd -m -s /bin/bash -G www-data deploy

# System user that cannot log in
sudo useradd -r -s /usr/sbin/nologin worker
```

### usermod

Change an existing user: groups, shell, lock state. Usually needs `sudo`.

```bash
# Add to a group (log out and in to apply). Forgetting -a replaces all groups
sudo usermod -aG www-data deploy

# Give sudo rights (Ubuntu). On RHEL the group is wheel
sudo usermod -aG sudo deploy

# Lock the password
sudo usermod -L olduser
```

### userdel

Delete a user account. Usually needs `sudo`.

> **Careful:** `-r` also deletes the home folder and its files.

```bash
# Remove a former developer and their home folder
sudo userdel -r olddev
```

### passwd

Change a password or lock an account.

```bash
# Change your own password
passwd

# Set another user's password
sudo passwd deploy

# Lock root's password login
sudo passwd -l root
```

### sudo

Run a command as root or as another user.

```bash
# Edit a root-owned file with your own editor settings (same as sudoedit)
sudo -e /etc/nginx/nginx.conf

# Run artisan as the web user so cache files get the right owner
sudo -u www-data php artisan cache:clear

# Root login shell (use sparingly)
sudo -i

# List what you are allowed to run
sudo -l

# Repeat the last command with sudo
sudo !!
```

### su

Switch to another user account.

```bash
# Become deploy with its full login environment
su - deploy

# Shell as a user whose shell is nologin, for debugging
sudo su -s /bin/bash www-data
```

### visudo

Safely edit sudo rules; syntax is checked before saving. Usually needs `sudo`.

```bash
# Add a rule in its own file
sudo visudo -f /etc/sudoers.d/deploy

# Let a deploy script reload PHP-FPM without a password
echo 'deploy ALL=(root) NOPASSWD: /usr/bin/systemctl reload php8.3-fpm' | sudo EDITOR='tee' visudo -f /etc/sudoers.d/deploy

# Check all sudoers files for errors
sudo visudo -c
```

- A broken sudoers file can lock you out of sudo. Always use visudo, never a plain editor.

### setfacl

Grant extra users or groups access with ACLs, without changing the owner. Also: `getfacl`.

```bash
# Both the web server and the deploy user can write
sudo setfacl -R -m u:www-data:rwX -m u:deploy:rwX storage bootstrap/cache

# Default ACL so new files get the same rights
sudo setfacl -dR -m u:www-data:rwX -m u:deploy:rwX storage bootstrap/cache

# Show the ACL entries
getfacl storage
```

- The Symfony and Laravel docs recommend this pattern when deploy user and web user differ. Install with `sudo apt install acl`.

### chattr

Set file attributes such as immutable, which even root cannot change. Also: `lsattr`. Usually needs `sudo`.

```bash
# Make a file immutable so malware cannot rewrite it
sudo chattr +i wp-config.php

# Undo before you edit it yourself
sudo chattr -i wp-config.php

# Show attributes (an i means immutable)
lsattr wp-config.php
```

- If `rm` or `chmod` says "Operation not permitted" as root, check `lsattr`.

## Processes and resources

See what is running, what is eating CPU or RAM, and stop it safely.

### ps

List running processes.

```bash
# PHP-FPM processes (the brackets stop grep matching itself)
ps aux | grep '[p]hp-fpm'

# Top memory users
ps aux --sort=-%mem | head

# Top CPU users
ps aux --sort=-%cpu | head

# Process tree, shows which master started which worker
ps -ef --forest

# How long each PHP CLI process has been running (stuck queue workers?)
ps -o pid,etime,cmd -C php
```

### top

Live view of CPU, memory and the busiest processes.

```bash
# Press M to sort by memory, P by CPU, 1 for per-core, q to quit
top

# Only the web server user's processes
top -u www-data

# One snapshot, good for scripts and support tickets
top -b -n 1 | head -20
```

- A high `wa` (I/O wait) value means the disk, not the CPU, is the bottleneck.

### htop

Friendlier interactive process viewer with a tree view and mouse support.

```bash
# F5 tree view, F6 sort, F9 kill, F4 filter
htop

# Filter by user
htop -u deploy
```

- Install with `sudo apt install htop`.

### kill

Send a signal to a process by PID.

```bash
# Ask the process to stop (SIGTERM)
kill 12345

# Force stop (SIGKILL). Last resort: no cleanup runs
kill -9 12345

# Gracefully reload the PHP-FPM master
kill -USR2 $(cat /run/php/php8.3-fpm.pid)

# List signal names
kill -l
```

### pkill

Signal processes by name or pattern. Also: `pgrep`.

> **Careful:** Check the match with `pgrep -af` first: `-f` matches anywhere in the command line.

```bash
# Find queue workers with their full command line
pgrep -af 'artisan queue:work'

# Stop them (Supervisor or systemd will restart them)
pkill -f 'artisan queue:work'

# Stop every process of a user
pkill -u olduser
```

### killall

Signal every process with an exact name.

```bash
# Stop every php CLI process quietly
killall -q php
```

### jobs

Manage background jobs in your shell: `jobs`, `bg`, `fg`, `&`, Ctrl+Z. Also: `bg`, `fg`, `disown`.

```bash
# List jobs started from this shell
jobs -l

# Resume job 1 in the background after Ctrl+Z
bg %1

# Bring it back to the foreground
fg %1

# Keep it running after you log out
disown -h %1
```

### nohup

Keep a command running after you disconnect.

```bash
# Long import that survives closing SSH
nohup php artisan import:products > import.log 2>&1 &
```

- For anything that must keep running, use systemd or Supervisor instead, or run it inside tmux.

### nice

Start a command with lower (or higher) CPU priority. Also: `renice`, `ionice`.

```bash
# Backup without slowing the website
nice -n 19 tar -czf backup.tar.gz public_html

# Low CPU and idle-only disk priority
ionice -c3 nice -n 19 mysqldump example_db > example_db.sql

# Lower the priority of a running process
sudo renice -n 10 -p 12345
```

### lsof

List open files, sockets and which process holds them.

```bash
# Which process listens on port 80
sudo lsof -i :80

# Deleted files still held open (disk full but du disagrees)
sudo lsof +L1

# Open files of a user (hitting the open files limit?)
sudo lsof -u www-data | wc -l

# Who is writing this file
lsof storage/logs/laravel.log
```

### fuser

Show or kill the processes using a file, folder or port.

```bash
# Who uses the MySQL port
sudo fuser -v 3306/tcp

# Kill a stuck php artisan serve
sudo fuser -k 8000/tcp

# Why the disk will not unmount
sudo fuser -vm /mnt/backup
```

### watch

Run a command every few seconds and show the output full screen.

```bash
# Socket summary every 2 seconds
watch -n 2 'ss -s'

# Highlight what changed
watch -d 'ls -l storage/logs'

# Watch a Laravel Redis queue drain (the key starts with the app's REDIS_PREFIX, see redis-cli)
watch -n 5 'redis-cli llen laravel-database-queues:default'
```

### timeout

Run a command with a time limit.

```bash
# Kill it if it runs longer than 30 seconds
timeout 30 php artisan schedule:run

# Send SIGTERM after 5 minutes, SIGKILL 10 seconds later
timeout -k 10 5m ./backup.sh
```

### tmux

Terminal multiplexer: sessions that survive a dropped SSH connection.

```bash
# Start a named session
tmux new -s deploy

# Reconnect to it later
tmux attach -t deploy

# List sessions
tmux ls
```

- Ctrl+B then D detaches. Ctrl+B then % or " splits the window.

### screen

Older terminal multiplexer, often preinstalled on servers.

```bash
# Start a named session
screen -S migration

# Reattach
screen -r migration

# List sessions
screen -ls
```

- Ctrl+A then D detaches.

### uptime

Time since boot and the 1, 5 and 15 minute load averages.

```bash
# Load above the number of CPU cores means work is queuing
uptime

# When the server last booted
uptime -s
```

### free

Show RAM and swap usage.

```bash
# Human readable. Look at the available column, not free
free -h

# Refresh every 5 seconds in MB
free -m -s 5
```

### vmstat

Report memory, swap, I/O and CPU activity over time.

```bash
# Five one-second samples. Non-zero si/so means the server is swapping
vmstat 1 5
```

## systemd and services

Start, stop, reload and debug nginx, PHP-FPM, MySQL, Redis and queue workers.

### systemctl

Control systemd services: start, stop, reload, enable at boot and check status.

```bash
# Is it running, since when, and the last log lines
sudo systemctl status nginx

# Apply config changes without dropping connections
sudo systemctl reload nginx

# Restart PHP-FPM (clears OPcache)
sudo systemctl restart php8.3-fpm

# Start now and on every boot
sudo systemctl enable --now redis-server

# Services that failed to start
systemctl --failed

# Everything that is running
systemctl list-units --type=service --state=running

# Create an override file (e.g. raise LimitNOFILE) instead of editing the vendor unit
sudo systemctl edit nginx

# Reload unit files after you add or change one
sudo systemctl daemon-reload
```

- Service names differ: `php8.3-fpm`, `mysql` or `mariadb`, `redis-server` on Ubuntu; `php-fpm`, `mysqld` or `mariadb`, `redis` on RHEL-family systems.

### journalctl

Read logs collected by systemd for any service.

```bash
# Follow one service
sudo journalctl -u nginx -f

# Recent PHP-FPM messages (pool warnings, crashes)
sudo journalctl -u php8.3-fpm --since '1 hour ago'

# Errors since the last boot
sudo journalctl -p err -b

# Last 200 lines of a custom unit
sudo journalctl -u laravel-worker -n 200 --no-pager

# How much space the journal uses
journalctl --disk-usage

# Delete journal entries older than 14 days
sudo journalctl --vacuum-time=14d
```

### service

Older, distro-neutral wrapper to control services. Still works on systemd systems.

```bash
# Same as systemctl reload nginx
sudo service nginx reload

# Quick list of init scripts and their state
service --status-all
```

### systemd-analyze

Analyse boot time and verify unit files.

```bash
# Slowest services at boot
systemd-analyze blame | head

# Check a unit file you wrote
systemd-analyze verify /etc/systemd/system/laravel-worker.service

# Test a timer schedule expression
systemd-analyze calendar 'Mon..Fri 02:00'
```

### systemd-run

Run a one-off command as a transient service, with limits and logs.

```bash
# Long task with a memory cap; read output with journalctl -u reindex
sudo systemd-run --unit=reindex -p MemoryMax=1G php /var/www/example.com/artisan scout:import

# Schedule a one-off command in 30 minutes
sudo systemd-run --on-active=30m systemctl restart php8.3-fpm
```

### hostnamectl

Show or set the server hostname and OS details.

```bash
# Hostname, OS, kernel and virtualisation type
hostnamectl

# Set the hostname (also update /etc/hosts)
sudo hostnamectl set-hostname web1.example.com
```

### timedatectl

Show or set the time zone and NTP time sync.

```bash
# Current time, time zone and whether NTP sync is active
timedatectl

# Pakistan Standard Time (UTC+5)
sudo timedatectl set-timezone Asia/Karachi

# Find a zone name
timedatectl list-timezones | grep Asia
```

- Many teams keep servers on UTC and set the app time zone in config instead (`APP_TIMEZONE` or `config/app.php` in Laravel). Cron uses the system zone.

### shutdown

Reboot or power off the server, now or later. Also: `reboot`. Usually needs `sudo`.

```bash
# Reboot in 5 minutes and warn logged in users
sudo shutdown -r +5 'Kernel update, back in 2 minutes'

# Cancel a scheduled shutdown
sudo shutdown -c

# Reboot now
sudo reboot
```

- On Ubuntu, `/var/run/reboot-required` exists when an update needs a reboot.

### supervisorctl

Control programs managed by Supervisor, such as Laravel queue workers.

```bash
# State of every program
sudo supervisorctl status

# Load new or changed program configs
sudo supervisorctl reread && sudo supervisorctl update

# Restart all processes in a group
sudo supervisorctl restart 'laravel-worker:*'

# Follow one worker's output
sudo supervisorctl tail -f laravel-worker:laravel-worker_00
```

- After a deploy, `php artisan queue:restart` lets workers finish their current job and exit, and Supervisor starts fresh ones.

## nginx, Apache and PHP

Test configs, reload without downtime, switch PHP versions and manage TLS certificates.

### nginx

Test, inspect and signal the nginx web server.

```bash
# Test the configuration. Always run before a reload
sudo nginx -t

# Reload only if the test passes
sudo nginx -t && sudo systemctl reload nginx

# Dump the full merged config and find every server name
sudo nginx -T | grep -n 'server_name'

# Compiled-in modules
nginx -V 2>&1 | tr ' ' '\n' | grep module
```

- Site configs live in `/etc/nginx/sites-available/` (Debian) or `/etc/nginx/conf.d/` (RHEL). A 502 usually means PHP-FPM is down or the socket path in `fastcgi_pass` is wrong.

### apachectl

Test and control Apache httpd. Also: `apache2ctl`, `httpd`.

```bash
# Syntax check (prints Syntax OK)
sudo apachectl configtest

# Which virtual host answers which domain
sudo apachectl -S

# Is mod_rewrite loaded
sudo apachectl -M | grep -E 'rewrite|headers|ssl'

# Reload without dropping connections
sudo apachectl graceful
```

### a2ensite

Enable or disable Apache sites and modules on Debian/Ubuntu. Also: `a2dissite`, `a2enmod`, `a2dismod`. Usually needs `sudo`.

```bash
# Enable a site
sudo a2ensite example.com.conf && sudo systemctl reload apache2

# Disable the default site
sudo a2dissite 000-default.conf

# Enable modules Laravel and WordPress need
sudo a2enmod rewrite headers ssl
```

### php

The PHP command line: versions, modules, ini files, linting and one-liners.

```bash
# CLI version (can differ from the PHP-FPM version serving the site)
php -v

# Check required extensions
php -m | grep -iE 'intl|gd|redis|zip'

# Which php.ini and extra .ini files are loaded
php --ini

# Effective values for the CLI
php -i | grep -E 'memory_limit|upload_max_filesize|post_max_size'

# Syntax check a file
php -l app/Http/Controllers/HomeController.php

# Built-in development server
php -S 127.0.0.1:8000 -t public

# Run a quick snippet
php -r 'echo password_hash("secret", PASSWORD_DEFAULT), PHP_EOL;'
```

- CLI and FPM read different ini files: `/etc/php/8.3/cli/php.ini` and `/etc/php/8.3/fpm/php.ini` on Ubuntu.

### php-fpm

Test and inspect the PHP FastCGI Process Manager that serves PHP behind nginx.

```bash
# Test pool configs (Ubuntu binary name; plain php-fpm -t on RHEL)
sudo php-fpm8.3 -t

# Find the socket path to use in nginx fastcgi_pass
ls /run/php/

# Current process manager settings
sudo grep -E '^pm' /etc/php/8.3/fpm/pool.d/www.conf

# "server reached pm.max_children" warnings mean you need more workers or faster requests
sudo grep 'max_children' /var/log/php8.3-fpm.log
```

- Rough sizing: `pm.max_children` = RAM you can give PHP divided by the average worker size (check with `ps -o rss -C php-fpm8.3`).

### update-alternatives

Switch the default `php` (or other) binary when several versions are installed. Usually needs `sudo`.

```bash
# Pick the CLI PHP version interactively
sudo update-alternatives --config php

# Set it in a script
sudo update-alternatives --set php /usr/bin/php8.3
```

- This changes the CLI only. The site's version is whichever PHP-FPM socket nginx points at.

### composer

PHP dependency manager, as you run it on servers.

```bash
# Production install from composer.lock
composer install --no-dev --optimize-autoloader --no-interaction

# Does this server have the PHP version and extensions the lock file needs
composer check-platform-reqs

# Update one package without hitting the memory limit
COMPOSER_MEMORY_LIMIT=-1 composer update vendor/package

# Network, auth and config problems
composer diagnose
```

- Run `composer update` on your machine and commit the lock file. Servers should only run `composer install`.

### php artisan

Laravel's console, the commands you run during deploys and incidents. Also: `artisan`.

```bash
# Maintenance mode; visit /let-me-in to bypass it yourself
php artisan down --retry=60 --secret=let-me-in

# Run migrations in production (no confirmation prompt)
php artisan migrate --force

# Cache config, routes, events and views
php artisan optimize

# Clear every cache when config changes are ignored
php artisan optimize:clear

# Tell workers to reload new code after a deploy
php artisan queue:restart

# Scheduled tasks and when they run next
php artisan schedule:list

# Leave maintenance mode
php artisan up
```

### wp

WP-CLI: manage WordPress from the shell, much faster than wp-admin. Also: `wp-cli`.

```bash
# WordPress version and plugins with updates
wp core version && wp plugin list --update=available

# Safe URL change after a migration (handles serialized data); drop --dry-run to apply
wp search-replace 'http://staging.example.com' 'https://example.com' --all-tables --dry-run

# Rule out plugins when the site white-screens
wp plugin deactivate --all

# Add a user
wp user create editor2 editor@example.com --role=editor

# Clear object cache and transients
wp cache flush && wp transient delete --all

# Detect modified core files after a hack
wp core verify-checksums
```

- Run it as the site owner, not root: `sudo -u www-data wp ...` or add `--allow-root` only when you must.

### certbot

Get and renew free Let's Encrypt TLS certificates. Usually needs `sudo`.

```bash
# Get a certificate and update the nginx config
sudo certbot --nginx -d example.com -d www.example.com

# Installed certificates and expiry dates
sudo certbot certificates

# Test that automatic renewal will work
sudo certbot renew --dry-run

# Certificate only, without touching the server config
sudo certbot certonly --webroot -w /var/www/example.com/public -d example.com
```

### openssl

Inspect certificates, test TLS connections and make random secrets.

```bash
# Live certificate dates, subject and issuer
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -dates -subject -issuer

# Expiry date of a certificate file
openssl x509 -in /etc/letsencrypt/live/example.com/fullchain.pem -noout -enddate

# Private key and CSR for a paid certificate
openssl req -new -newkey rsa:2048 -nodes -keyout example.com.key -out example.com.csr

# Random secret for an API token or app key
openssl rand -base64 32
```

### htpasswd

Create users for HTTP basic auth (password protect a staging site).

```bash
# Create the file with the first user (-c overwrites)
sudo htpasswd -c /etc/nginx/.htpasswd client

# Add another user
sudo htpasswd /etc/nginx/.htpasswd developer
```

- Comes with `apache2-utils` (Debian) or `httpd-tools` (RHEL). In nginx: `auth_basic "Staging"; auth_basic_user_file /etc/nginx/.htpasswd;`.

### ab

ApacheBench: quick load test of a URL.

> **Careful:** Only load test servers you own, and prefer staging.

```bash
# 500 requests, 20 at a time. Look at requests per second and failed requests
ab -n 500 -c 20 https://staging.example.com/

# With a header
ab -n 200 -c 10 -H 'Accept-Encoding: gzip' https://staging.example.com/api/products
```

## Networking and DNS

Ports, DNS records, HTTP checks and firewalls.

### ip

Show IP addresses, interfaces and routes (replaces `ifconfig`). Also: `ifconfig`.

```bash
# Brief list of interfaces and their addresses
ip -br a

# IPv4 address of one interface
ip -4 addr show eth0

# Routing table and default gateway
ip route
```

### ss

List sockets: which ports are open and who is connected (replaces `netstat`).

```bash
# Listening TCP and UDP ports with the owning process
sudo ss -tulpn

# Is MySQL listening, and on which address (127.0.0.1 or 0.0.0.0)
sudo ss -tlpn 'sport = :3306'

# Socket totals
ss -s

# Rough count of current HTTPS connections
ss -tn state established '( sport = :443 )' | wc -l
```

### netstat

Older socket tool from net-tools, still common in tutorials.

```bash
# Listening ports with process names
sudo netstat -tulpn

# Connections on port 80
netstat -an | grep ':80 ' | wc -l
```

- Not installed on new servers; `ss` takes the same main flags.

### ping

Check that a host is reachable and measure round-trip time.

```bash
# Four packets, then stop
ping -c 4 example.com

# Force IPv4
ping -4 -c 3 db.internal
```

- Many hosts and firewalls block ping. No reply does not mean the web server is down; test with `curl`.

### traceroute

Show each network hop to a host. Also: `mtr`.

```bash
# Where along the route packets slow down or stop
traceroute example.com

# Continuous traceroute summarised as a report with packet loss per hop
mtr -rwc 50 example.com
```

### dig

Query DNS records: the tool for "why is my domain not pointing to the server".

```bash
# IPv4 address the domain points to
dig +short example.com A

# Mail servers
dig +short example.com MX

# SPF, DKIM and verification records
dig +short example.com TXT

# Ask a specific resolver (compare with @8.8.8.8 during propagation)
dig @1.1.1.1 example.com

# Which nameservers are authoritative
dig +short NS example.com

# Follow the delegation from the root servers down
dig +trace example.com

# Reverse DNS (PTR), important for mail servers
dig +short -x 203.0.113.10
```

- Install with `sudo apt install dnsutils` (Debian) or `bind-utils` (RHEL).

### nslookup

Simple DNS lookup that also exists on Windows. Also: `host`.

```bash
# Look up through Google's resolver
nslookup example.com 8.8.8.8

# host gives short, readable answers
host -t mx example.com
```

### curl

Make HTTP requests: headers, redirects, APIs, timings and testing before DNS changes.

```bash
# Response headers only (status, cache, redirects)
curl -I https://example.com

# Final status, total time and URL after redirects
curl -sSL -o /dev/null -w '%{http_code} %{time_total}s %{url_effective}\n' http://example.com

# Test the new server before changing DNS
curl --resolve example.com:443:203.0.113.10 https://example.com/

# Hit a specific virtual host on the server itself
curl -H 'Host: example.com' http://127.0.0.1/

# POST JSON to an API
curl -X POST https://api.example.com/orders -H 'Content-Type: application/json' -H 'Authorization: Bearer TOKEN' -d '{"sku":"A1","qty":2}'

# TLS handshake and headers in both directions
curl -v https://example.com 2>&1 | grep -E '^[<>*]'

# Is compression on
curl -sI -H 'Accept-Encoding: gzip, br' https://example.com | grep -i content-encoding
```

### wget

Download files, resume broken downloads and mirror sites.

```bash
# Download a file to the current folder
wget https://wordpress.org/latest.tar.gz

# Resume a partial download
wget -c https://example.com/backups/site.tar.gz

# Print the body to stdout
wget -qO- https://example.com/health

# Crawl two levels without saving, to find broken links in the log
wget --spider -r -l 2 -o links.log https://example.com
```

### nc

Netcat: test whether a TCP port is reachable. Also: `netcat`.

```bash
# Can this server reach the database port
nc -zv db.example.com 3306

# Is outbound SMTP blocked by the host
nc -zv smtp.example.com 587

# With a 3 second timeout
nc -zv -w 3 203.0.113.10 22
```

### ufw

Uncomplicated Firewall on Ubuntu. Usually needs `sudo`.

> **Careful:** Allow SSH before `ufw enable`, or you lock yourself out.

```bash
# Allow SSH, HTTP and HTTPS, then switch on
sudo ufw allow OpenSSH && sudo ufw allow 'Nginx Full' && sudo ufw enable

# Rules with numbers
sudo ufw status numbered

# MySQL only from one IP
sudo ufw allow from 203.0.113.5 to any port 3306 proto tcp

# Delete rule number 3
sudo ufw delete 3

# Block a range
sudo ufw deny from 198.51.100.0/24
```

### firewall-cmd

firewalld, the default firewall on AlmaLinux, Rocky and other RHEL-family systems. Usually needs `sudo`.

```bash
# Active zone, services and ports
sudo firewall-cmd --list-all

# Open web ports permanently
sudo firewall-cmd --permanent --add-service=http --add-service=https && sudo firewall-cmd --reload

# Open a custom port
sudo firewall-cmd --permanent --add-port=8080/tcp && sudo firewall-cmd --reload
```

### iptables

Low level packet filter rules. Usually needs `sudo`.

```bash
# Current rules with counters
sudo iptables -L -n -v --line-numbers

# Block one abusive IP right now (not persistent)
sudo iptables -I INPUT -s 198.51.100.23 -j DROP
```

- Prefer `ufw` or `firewalld` for permanent rules; they write iptables or nftables rules for you.

### fail2ban-client

Check and manage IP bans from Fail2ban. Usually needs `sudo`.

```bash
# Active jails
sudo fail2ban-client status

# Banned IPs in the SSH jail
sudo fail2ban-client status sshd

# Unban yourself (or a client)
sudo fail2ban-client set sshd unbanip 203.0.113.5
```

### tcpdump

Capture network packets to debug what really goes over the wire. Usually needs `sudo`.

```bash
# Are app servers reaching MySQL
sudo tcpdump -i any -nn port 3306 -c 20

# Plain HTTP traffic from one client, printed as text
sudo tcpdump -i any -nn -A 'tcp port 80 and host 203.0.113.5'
```

### whois

Look up domain registration or IP ownership.

```bash
# Registrar, expiry date and nameservers
whois example.com | grep -iE 'registrar|expir|name server'

# Who owns an IP hitting your site
whois 203.0.113.10 | grep -iE 'orgname|netname|country'
```

### hostname

Show the hostname or the server's IP addresses.

```bash
# All IP addresses of this server
hostname -I

# Fully qualified host name
hostname -f
```

### nmap

Scan which ports are open on a host, as the outside world sees them.

> **Careful:** Only scan servers you own or are allowed to test.

```bash
# Check that only the ports you expect are reachable
nmap -Pn -p 22,80,443,3306,6379 203.0.113.10

# Detect the service and version on a port
nmap -sV -p 443 example.com
```

## SSH, Git and file transfer

Keys, tunnels, deploys and copying files between your laptop and the server.

### ssh

Log in to a remote server, run remote commands and open tunnels.

```bash
# Log in
ssh deploy@203.0.113.10

# Custom port and key (common on cPanel hosts)
ssh -p 2222 -i ~/.ssh/client_ed25519 example@server.example.com

# Tunnel: connect your local DB client to 127.0.0.1:3307 to reach the server's MySQL safely
ssh -N -L 3307:127.0.0.1:3306 deploy@203.0.113.10

# Run commands remotely
ssh deploy@203.0.113.10 'cd /var/www/example.com && git pull && php artisan migrate --force'

# Jump through a bastion host
ssh -J deploy@bastion.example.com deploy@10.0.0.12

# Debug "Permission denied (publickey)"
ssh -vvv deploy@203.0.113.10
```

- Save hosts in `~/.ssh/config` (`Host`, `HostName`, `User`, `Port`, `IdentityFile`) and connect with `ssh myserver`.

### ssh-keygen

Create and manage SSH keys and known hosts.

```bash
# New key pair (ed25519 is short and strong)
ssh-keygen -t ed25519 -C 'deploy@example.com'

# Passphrase-less deploy key for a server to pull from GitHub
ssh-keygen -t ed25519 -f ~/.ssh/github_deploy -N ''

# Show a key's fingerprint
ssh-keygen -lf ~/.ssh/id_ed25519.pub

# Remove an old host key after a server rebuild ("REMOTE HOST IDENTIFICATION HAS CHANGED")
ssh-keygen -R 203.0.113.10
```

### ssh-copy-id

Install your public key on a server for password-less login.

```bash
# Appends the key to ~/.ssh/authorized_keys with the right permissions
ssh-copy-id -i ~/.ssh/id_ed25519.pub deploy@203.0.113.10
```

- `~/.ssh` must be 700 and `authorized_keys` 600, or sshd ignores the key.

### ssh-agent

Hold unlocked keys in memory so you type the passphrase once. Also: `ssh-add`.

```bash
# Start the agent and add a key
eval "$(ssh-agent -s)" && ssh-add ~/.ssh/id_ed25519

# Keys the agent holds
ssh-add -l

# Forward the agent so git pull on the server uses your laptop key (trusted servers only)
ssh -A deploy@203.0.113.10
```

### sshd

The SSH server. Test its config before restarting so you do not lock yourself out. Usually needs `sudo`.

```bash
# Test /etc/ssh/sshd_config (no output means OK)
sudo sshd -t

# Effective settings
sudo sshd -T | grep -E 'passwordauthentication|permitrootlogin|port'

# Apply changes (sshd service on RHEL)
sudo sshd -t && sudo systemctl reload ssh

# Apply a new Port or ListenAddress on Ubuntu 24.04 and newer
sudo sshd -t && sudo systemctl daemon-reload && sudo systemctl restart ssh.socket
```

- Keep your current session open and test a new login in a second terminal before closing it.
- On Ubuntu since 22.10 systemd holds the SSH port (`ssh.socket`), so reloading `ssh` does not change the port. Allow the new port in the firewall first.

### scp

Copy files over SSH.

```bash
# Upload a file
scp backup.sql.gz deploy@203.0.113.10:/tmp/

# Download a file
scp deploy@203.0.113.10:/var/backups/db.sql.gz .

# Upload a folder to a custom port (-P is uppercase)
scp -P 2222 -r theme/ example@server.example.com:public_html/wp-content/themes/
```

- For folders and repeat syncs `rsync` is faster and can resume.

### rsync

Sync files and folders, locally or over SSH, copying only what changed.

> **Careful:** `--delete` removes files on the target that are not in the source. Run with `--dry-run` first.

```bash
# Preview a deploy. The trailing slash on ./dist/ means its contents
rsync -avz --dry-run ./dist/ deploy@203.0.113.10:/var/www/example.com/public/

# Mirror, removing deleted files, but never touching .env or storage
rsync -avz --delete --exclude='.env' --exclude='storage/' ./ deploy@203.0.113.10:/var/www/example.com/

# Migrate a site from another host with progress
rsync -avzP -e 'ssh -p 2222' example@old.example.com:public_html/ ~/public_html/

# Local backup with overall progress
rsync -a --info=progress2 /var/www/ /mnt/backup/www/
```

### sftp

Interactive file transfer over SSH, like FTP but encrypted.

```bash
# Then put file, get file, ls, cd, bye
sftp -P 2222 example@server.example.com

# Download one file directly
sftp deploy@203.0.113.10:/var/log/nginx/error.log
```

### git

The Git commands you need on a server: pull, check state, roll back.

> **Careful:** `git reset --hard` deletes uncommitted changes on the server, including hotfixes someone made in place.

```bash
# Uncommitted server edits and the deployed commit
git status --short && git log -1 --oneline

# Force the server to match the remote branch
git fetch origin && git reset --hard origin/main

# Restore one file from a commit
git checkout abc1234 -- config/app.php

# Fix "detected dubious ownership" when the repo has another owner
git config --global --add safe.directory /var/www/example.com

# Pull with a specific deploy key
GIT_SSH_COMMAND='ssh -i ~/.ssh/github_deploy' git pull
```

## Logs and auditing

Kernel messages, rotated logs, logins and who is on the box.

### dmesg

Kernel messages: OOM kills, disk errors, network drivers.

```bash
# Recent kernel messages with readable times
sudo dmesg -T | tail -30

# Did the OOM killer stop MySQL or PHP-FPM
sudo dmesg -T | grep -iE 'killed process|out of memory'

# Errors and critical messages only
sudo dmesg -T -l err,crit
```

### logrotate

Rotate, compress and delete old logs. Configs live in `/etc/logrotate.d/`. Usually needs `sudo`.

```bash
# Dry run with debug output
sudo logrotate -d /etc/logrotate.d/nginx

# Force a rotation now
sudo logrotate -f /etc/logrotate.d/laravel
```

- For Laravel, either use the `daily` log channel or add a logrotate file with `copytruncate` for `storage/logs/*.log`.

### zgrep

Search and read compressed rotated logs without unpacking them. Also: `zcat`, `zless`.

```bash
# Login attempts in old logs
zgrep 'POST /wp-login.php' /var/log/nginx/access.log.*.gz | wc -l

# Top IPs across rotated logs
zcat /var/log/nginx/access.log.*.gz | awk '{print $1}' | sort | uniq -c | sort -rn | head

# Page through a compressed log
zless /var/log/syslog.2.gz
```

### last

History of logins and reboots; `lastb` shows failed logins. Also: `lastb`.

```bash
# Last 20 logins with the source host
last -n 20 -a

# When the server rebooted
last reboot | head

# Recent failed login attempts
sudo lastb | head -20
```

- Debian 13 no longer ships `last` and `lastb`. Install `wtmpdb` and `libpam-wtmpdb` and run `wtmpdb last` for logins, and use `sudo lslogins --failed` for failed ones.

### w

Who is logged in right now and what they are running. Also: `who`.

```bash
# Users, their source IPs, idle time and current command
w

# Time of the last boot
who -b
```

### logger

Write a message to the system log from a script.

```bash
# Then find it with journalctl -t backup
logger -t backup 'Database backup finished'

# Log with error priority
logger -p user.err -t deploy 'Migration failed on web1'
```

### goaccess

Real-time web log analyser in the terminal or as an HTML report.

```bash
# Interactive dashboard in the terminal
goaccess /var/log/nginx/access.log --log-format=COMBINED

# HTML report including rotated logs
zcat -f /var/log/nginx/access.log* | goaccess - --log-format=COMBINED -o report.html
```

## Cron and scheduling

Run the Laravel scheduler, backups and one-off jobs on time, without overlaps.

### crontab

Edit and list scheduled cron jobs for a user.

> **Careful:** `crontab -r` deletes all your jobs without asking. It sits right next to `-e` on the keyboard.

```bash
# Edit your cron jobs
crontab -e

# List them
crontab -l

# Another user's jobs
sudo crontab -u www-data -l

# Add the Laravel scheduler line without opening an editor
(crontab -l 2>/dev/null; echo '* * * * * cd /var/www/example.com && php artisan schedule:run >> /dev/null 2>&1') | crontab -
```

- Format: minute hour day-of-month month day-of-week command. `0 2 * * *` is 02:00 daily, `*/5 * * * *` every five minutes.
- Cron runs with a minimal `PATH`: use full paths such as `/usr/bin/php`, and send output to a log file while debugging.

### systemctl list-timers

systemd timers, the modern alternative to cron with logs and catch-up runs. Also: `systemctl`.

```bash
# Every timer, when it last ran and when it runs next
systemctl list-timers --all

# Activate a timer unit you wrote
sudo systemctl enable --now backup.timer
```

### at

Run a command once at a later time. Also: `atq`, `atrm`.

```bash
# End maintenance mode at 6 AM
echo 'php /var/www/example.com/artisan up' | at 06:00

# List pending jobs
atq

# Remove job 3
atrm 3
```

### flock

Lock a file so a cron job cannot overlap with itself.

```bash
# Skip this run if the previous one is still going
flock -n /tmp/backup.lock /usr/local/bin/backup.sh

# Wait up to 60 seconds for the lock
flock -w 60 /tmp/import.lock php artisan import:feed
```

### run-parts

Run every script in a folder, the way `/etc/cron.daily` works.

```bash
# Which scripts would run (names with dots are skipped on Debian)
run-parts --test /etc/cron.daily
```

### date

Print or format dates; handy for backup file names and timestamps.

```bash
# 2026-01-31_0230, sortable for file names
date +%F_%H%M

# Dated backup file
mysqldump example_db | gzip > "db-$(date +%F).sql.gz"

# Convert a Unix timestamp to a date
date -d @1767225600

# Current Unix timestamp
date +%s

# Time in Pakistan, whatever the server zone
TZ=Asia/Karachi date
```

## Disk and storage

Find what filled the disk, check mounts and add swap.

### df

Free and used space per filesystem, and free inodes.

```bash
# Space per mount in human sizes
df -h

# Only the filesystem holding a path
df -h /var/www

# Inodes. "No space left" with free GBs means too many small files (sessions, cache)
df -i
```

### du

How much space folders and files use.

```bash
# Total size of a folder
du -sh /var/www/example.com

# Which top level folder in /var is biggest
du -h --max-depth=1 /var | sort -h

# 20 biggest files and folders in storage
du -ah storage | sort -rh | head -20

# cPanel account: include hidden folders such as .trash and .cpanel
du -sh ~/* ~/.[!.]* 2>/dev/null | sort -h
```

### ncdu

Interactive disk usage browser; the fastest way to find what filled the disk.

```bash
# Scan the root filesystem only, then browse with arrow keys (d deletes)
sudo ncdu -x /

# Your own account
ncdu ~/public_html
```

- Install with `sudo apt install ncdu`.

### lsblk

List disks and partitions, with sizes and mount points.

```bash
# Filesystems, UUIDs and mount points
lsblk -f

# Spot a newly attached volume that is not mounted yet
lsblk -o NAME,SIZE,TYPE,MOUNTPOINTS
```

### mount

Attach a filesystem to a folder; `umount` detaches it. Also: `umount`. Usually needs `sudo`.

```bash
# Mount a volume
sudo mount /dev/sdb1 /mnt/backup

# Mount everything in /etc/fstab; test fstab edits before rebooting
sudo mount -a

# Detach it
sudo umount /mnt/backup
```

### findmnt

Show mounted filesystems as a tree, or find what a path is mounted on.

```bash
# Which device and options serve this path
findmnt -T /var/www

# Check /etc/fstab for mistakes
findmnt --verify
```

### blkid

Print UUIDs and filesystem types of block devices. Usually needs `sudo`.

```bash
# UUID to put in /etc/fstab (device names can change between boots)
sudo blkid /dev/sdb1
```

### fdisk

List or edit partition tables. Usually needs `sudo`.

> **Careful:** Writing a partition table on the wrong disk destroys its data. Check the device with `lsblk` first.

```bash
# All disks and partitions
sudo fdisk -l

# Partition a new disk interactively (n new, w write)
sudo fdisk /dev/sdb
```

### mkfs

Create a filesystem on a partition or volume. Usually needs `sudo`.

> **Careful:** Erases everything on the device.

```bash
# Format a new volume as ext4
sudo mkfs.ext4 -L backups /dev/sdb1
```

### swapon

Add swap space with `fallocate`, `mkswap` and `swapon`. Saves small VPSs from OOM kills during Composer or npm builds. Also: `fallocate`, `mkswap`, `swapoff`. Usually needs `sudo`.

```bash
# Create a 2 GB file only root can read
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile

# Turn it into swap and enable it
sudo mkswap /swapfile && sudo swapon /swapfile

# Keep it after reboot
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

# Active swap areas
swapon --show
```

### iostat

Disk read/write rates and utilisation per device.

```bash
# Extended stats every 2 seconds; %util near 100 means the disk is saturated
iostat -xz 2 5
```

- Part of the `sysstat` package.

### quota

Show a user's disk quota, the limit on shared and cPanel hosting.

```bash
# Your usage and limits in human sizes
quota -s

# Another account's quota
sudo quota -s -u example
```

## Archives and compression

Pack and unpack backups, deploy bundles and log archives.

### tar

Pack and unpack archives such as `.tar.gz` backups and release bundles.

```bash
# Compressed backup of a site folder
tar -czf site-$(date +%F).tar.gz -C /var/www example.com

# Bundle a project without heavy folders
tar -czf release.tar.gz --exclude=node_modules --exclude=.git .

# Extract here
tar -xzf latest.tar.gz

# Extract into a folder
tar -xzf backup.tar.gz -C /tmp/restore

# List contents without extracting
tar -tzf backup.tar.gz | head

# Restore one file
tar -xzf backup.tar.gz example.com/wp-config.php
```

- Remember the flags: c create, x extract, t list, z gzip, J xz, f file, v verbose.

### gzip

Compress or decompress single files. Also: `gunzip`.

```bash
# Compress to dump.sql.gz (removes the original)
gzip -9 dump.sql

# Decompress and keep the .gz
gunzip -k dump.sql.gz

# Import a compressed dump without unpacking to disk
gunzip < dump.sql.gz | mysql example_db
```

### zip

Create `.zip` files, the format clients and cPanel File Manager expect.

```bash
# Zip a WordPress theme for upload
zip -r theme.zip my-theme -x '*.git*' -x '*node_modules*'

# Password protected zip
zip -r -e private.zip exports/
```

### unzip

Extract `.zip` files.

```bash
# Extract into a folder
unzip plugin.zip -d wp-content/plugins/

# List contents first
unzip -l archive.zip

# Overwrite existing files without asking
unzip -o update.zip
```

### xz

Very high compression for long-term backups. Also: `unxz`.

```bash
# Compress using all CPU cores
xz -T0 -9 dump.sql

# tar with xz (J)
tar -cJf logs-2026.tar.xz logs/
```

## Packages and updates

Install and update software on Debian/Ubuntu and RHEL-family servers.

### apt

Install, update and remove packages on Debian and Ubuntu. Usually needs `sudo`.

```bash
# Refresh package lists, then upgrade
sudo apt update && sudo apt upgrade

# A typical Laravel stack
sudo apt install nginx php8.3-fpm php8.3-mysql php8.3-mbstring php8.3-xml php8.3-curl php8.3-zip php8.3-intl

# Installed PHP packages
apt list --installed | grep php

# Available versions and which repository they come from
apt policy php8.3

# Remove packages nothing depends on any more
sudo apt autoremove --purge
```

- Ubuntu ships one PHP version per release. Many servers add the `ppa:ondrej/php` repository for others.

### dpkg

Low level Debian package tool: what is installed and which package owns a file.

```bash
# Is a package installed
dpkg -l | grep -i mariadb

# Which package installed a file
dpkg -S /usr/sbin/nginx

# Fix an interrupted install
sudo dpkg --configure -a
```

### dnf

Package manager on AlmaLinux, Rocky, RHEL and CloudLinux (`yum` on older ones). Also: `yum`. Usually needs `sudo`.

```bash
# Available updates
sudo dnf check-update

# Upgrade everything
sudo dnf upgrade -y

# Enable EPEL for extra tools such as htop and fail2ban
sudo dnf install -y epel-release

# Which package contains a command
dnf provides '*/bin/dig'
```

### rpm

Query installed packages on RHEL-family systems.

```bash
# Installed PHP packages (on cPanel: ea-php83-*)
rpm -qa | grep -i php

# Which package owns a file
rpm -qf /usr/sbin/httpd
```

### snap

Ubuntu snap packages, e.g. how the Certbot docs install certbot. Usually needs `sudo`.

```bash
# Install certbot
sudo snap install --classic certbot

# Installed snaps
snap list
```

## Databases and caches

MySQL/MariaDB, PostgreSQL and Redis from the command line, including backups.

### mysql

MySQL and MariaDB command line client.

```bash
# Connect (asks for the password)
mysql -u example_user -p example_db

# Import a dump
mysql -u example_user -p example_db < dump.sql

# Running queries (find the slow one)
mysql -u root -p -e 'SHOW PROCESSLIST;'

# Size of every database in MB
mysql -u root -p -e "SELECT table_schema, ROUND(SUM(data_length + index_length)/1024/1024) AS mb FROM information_schema.tables GROUP BY table_schema;"

# New database and user for an app
sudo mysql -e "CREATE DATABASE example_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; CREATE USER 'example_user'@'localhost' IDENTIFIED BY 'change-me'; GRANT ALL ON example_db.* TO 'example_user'@'localhost';"
```

- Put credentials in `~/.my.cnf` (mode 600) instead of typing `-pPassword`, which leaks into shell history and `ps`.

### mysqldump

Back up MySQL/MariaDB databases as SQL.

```bash
# Consistent InnoDB backup without locking the site
mysqldump --single-transaction --quick -u example_user -p example_db | gzip > example_db-$(date +%F).sql.gz

# Structure only
mysqldump -u example_user -p --no-data example_db > schema.sql

# Selected tables
mysqldump -u example_user -p example_db wp_options wp_posts > some-tables.sql

# Whole server
mysqldump --single-transaction --all-databases --routines --events -u root -p > all.sql
```

- On MariaDB 11 the tool is also called `mariadb-dump`.

### mysqladmin

Server status and admin tasks for MySQL and MariaDB.

```bash
# Uptime, threads, queries per second
mysqladmin -u root -p status

# Current connections
mysqladmin -u root -p processlist

# Is the server alive (mysqld is alive)
mysqladmin -u root -p ping
```

### mysqlcheck

Check, repair and optimise tables.

```bash
# Look for corrupted tables
mysqlcheck -u root -p --all-databases --check

# Repair a crashed MyISAM table (common after a full disk)
mysqlcheck -u root -p --auto-repair example_db

# Reclaim space after big deletes
mysqlcheck -u root -p --optimize example_db
```

### redis-cli

Talk to Redis: queues, cache and sessions.

> **Careful:** `flushall` empties every database, including sessions and queued jobs.

```bash
# Replies PONG when Redis is up
redis-cli ping

# Memory in use
redis-cli info memory | grep used_memory_human

# Find Laravel cache keys safely (never KEYS * in production)
redis-cli --scan --pattern '*cache*' | head

# Jobs waiting in the default Laravel queue. Keys start with REDIS_PREFIX: <app-name>-database- by default since Laravel 12, <app_name>_database_ before
redis-cli llen laravel-database-queues:default

# Empty database 1 only
redis-cli -n 1 flushdb
```

### psql

PostgreSQL command line client.

```bash
# Connect as the postgres superuser
sudo -u postgres psql

# Connect as an app user
psql -h 127.0.0.1 -U example_user -d example_db

# List tables
psql -U example_user -d example_db -c '\dt'
```

### pg_dump

Back up a PostgreSQL database; restore with `pg_restore`. Also: `pg_restore`.

```bash
# Compressed custom format backup
pg_dump -U example_user -Fc example_db > example_db.dump

# Restore it
pg_restore -U example_user -d example_db --clean example_db.dump
```

## System info and shell

OS, kernel, CPU, environment variables and shell helpers.

### uname

Kernel name, version and architecture.

```bash
# Everything in one line
uname -a

# x86_64 or aarch64 (matters when downloading binaries)
uname -m
```

### cat /etc/os-release

Which Linux distribution and version is this server running. Also: `lsb_release`, `os-release`.

```bash
# Works on every modern distro
cat /etc/os-release

# Debian/Ubuntu alternative
lsb_release -a
```

### nproc

Number of CPU cores; `lscpu` gives the details. Also: `lscpu`.

```bash
# Compare with the load average from uptime
nproc

# CPU model and core count
lscpu | grep -E 'Model name|^CPU\(s\)'
```

### env

Show environment variables or run a command with extra ones. Also: `printenv`.

```bash
# All variables
env | sort

# One variable
printenv PATH

# Run a command with a variable set
env APP_ENV=testing php artisan config:show app.env
```

### export

Set an environment variable for this shell and its child processes.

```bash
# Make global Composer tools runnable (add to ~/.bashrc)
export PATH="$HOME/.config/composer/vendor/bin:$PATH"

# Silence Composer's root warning in containers
export COMPOSER_ALLOW_SUPERUSER=1
```

### which

Find which executable runs for a command name. Also: `type`, `command`.

```bash
# Full paths, handy for cron lines
which php composer node

# Every match, including aliases and functions
type -a php

# Portable check inside scripts
command -v wp || echo 'WP-CLI not installed'
```

### history

Your shell command history.

```bash
# Find a command you ran before
history | grep artisan

# Delete one entry (e.g. one with a password)
history -d 512
```

- Ctrl+R searches history as you type. Start a command with a space to keep it out of history when `HISTCONTROL=ignorespace` is set.

### alias

Create short names for commands you type often.

```bash
# Then art migrate
alias art='php artisan'

# Test and reload nginx in two letters
alias nt='sudo nginx -t && sudo systemctl reload nginx'

# List current aliases (save them in ~/.bash_aliases)
alias
```

### source

Run a file in the current shell, e.g. to reload `~/.bashrc`.

```bash
# Apply new aliases without logging out
source ~/.bashrc

# Load simple KEY=value lines from .env into the shell
set -a && source .env && set +a
```

### ulimit

Show or set per-process limits such as open files.

```bash
# Max open files ("Too many open files" errors)
ulimit -n

# The limit a running service actually got
cat /proc/$(pgrep -o nginx)/limits | grep 'open files'
```

### sysctl

Read and set kernel parameters. Usually needs `sudo`.

```bash
# How eagerly the kernel swaps
sysctl vm.swappiness

# Change it until reboot
sudo sysctl -w vm.swappiness=10

# Apply files in /etc/sysctl.d/
sudo sysctl --system
```

### sha256sum

Checksums to verify downloads and detect changed files. Also: `md5sum`.

```bash
# Compare with the published checksum
sha256sum wordpress.tar.gz

# Snapshot of PHP files
find . -name '*.php' -exec sha256sum {} + > ~/checksums.txt

# Later: list only files that changed
sha256sum -c --quiet ~/checksums.txt
```

### base64

Encode and decode Base64.

```bash
# Decode a string (e.g. something found in a hacked file)
echo 'ZXhhbXBsZQ==' | base64 -d

# Encode a file on one line
base64 -w0 logo.png > logo.b64
```

## cPanel and WHM

Command line tools that exist on cPanel servers: EasyApache PHP, UAPI, WHM API and service restarts.

### ea-php

EasyApache 4 PHP binaries on cPanel servers, one per installed version.

```bash
# Run a specific PHP version's CLI
/opt/cpanel/ea-php83/root/usr/bin/php -v

# Laravel scheduler line for a cPanel cron job
/opt/cpanel/ea-php83/root/usr/bin/php /home/example/laravel/artisan schedule:run >> /dev/null 2>&1

# Installed PHP versions
ls /opt/cpanel/ | grep ea-php

# Shorter wrapper path that also exists on most servers
/usr/local/bin/ea-php83 -v
```

- Plain `php` on a cPanel server is the system default version, which may not be the version your domain uses (MultiPHP Manager). If output shows `Content-type:` headers, you are running the CGI binary; use the `/opt/cpanel/.../bin/php` path.

### uapi

cPanel's API from the shell: run as the account user, or as root with `--user`.

```bash
# Main, addon, sub and parked domains of your account
uapi --output=jsonpretty DomainInfo list_domains

# Databases of the account
uapi --output=jsonpretty Mysql list_databases

# Email accounts
uapi --output=jsonpretty Email list_pops

# Same, as root for any account
sudo uapi --user=example --output=jsonpretty DomainInfo list_domains
```

### whmapi1

WHM API from the shell (root only). Usually needs `sudo`.

```bash
# Every cPanel account
sudo whmapi1 listaccts

# Plan, disk usage, IP and suspension state of one account
sudo whmapi1 accountsummary user=example

# Installed EasyApache PHP versions
sudo whmapi1 php_get_installed_versions

# cPanel and WHM version
sudo whmapi1 version
```

### restartsrv

cPanel's scripts to restart a service the way cPanel expects. Usually needs `sudo`.

```bash
# Restart Apache
sudo /scripts/restartsrv_httpd

# Restart MySQL or MariaDB
sudo /scripts/restartsrv_mysql

# Restart every account's PHP-FPM pools
sudo /scripts/restartsrv_apache_php_fpm

# Status only
sudo /scripts/restartsrv_httpd --status
```

### pkgacct

Make a full cPanel account backup, and restore it with `restorepkg`. Also: `restorepkg`. Usually needs `sudo`.

```bash
# Files, databases, email and DNS into one archive
sudo /scripts/pkgacct example /home/backups

# Restore that archive on another server
sudo /scripts/restorepkg /home/backups/cpmove-example.tar.gz
```

### upcp

Update cPanel and WHM. Usually needs `sudo`.

```bash
# Run the nightly update now
sudo /scripts/upcp

# Force a full reinstall of the current build to repair files
sudo /scripts/upcp --force
```

### cagefsctl

CloudLinux CageFS control: refresh the per-user filesystem after installing tools. Usually needs `sudo`.

```bash
# Make newly installed binaries visible inside users' cages
sudo cagefsctl --force-update

# Remount all cages after config changes
sudo cagefsctl --remount-all
```

- Only on CloudLinux. If a user's SSH cannot see a tool root installed, this is usually why.

---

Built by [Asim Saleem](https://www.asimsaleem.dev). Content licensed under CC BY 4.0.
