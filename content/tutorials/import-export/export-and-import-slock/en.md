---
title: Export and import a .slock backup
description: Keep an encrypted copy of your vault or move it to another computer.
order: 1
updated: 2026-12-17
draft: true
---

A `.slock` file is an **encrypted copy of your vault**. You can use it as a backup or to move your data to another computer.

## Export

1. Open **Settings** and find **Import / Export data**.
2. Click **Export** and enter your master password (and your 2FA code, if it's on).
3. Choose a password for the file. It can be different from your master password.
4. Save the `.slock` file.

> **Important:** without the file's password, the backup cannot be opened.

## Import

1. Open **Settings** and, under **Import / Export data**, click **Import**.
2. Click **Choose file** and select the `.slock` file.
3. Type the password it was exported with.
4. Choose what to do with the entries (see the table) and click **Continue**.
5. Review the summary and confirm.

## Add or replace

| Option | What it does |
| --- | --- |
| Add everything (may duplicate) | Adds everything in the file, even if you already have it |
| Add, skipping duplicates by name | Skips entries with the same name as one of yours |
| Replace the entire vault | Deletes what you have and replaces it with the file. Asks you to type `REPLACE` |

> **Careful:** before replacing, export a copy of what you have now.
