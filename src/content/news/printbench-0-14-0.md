---
title: PrintBench v0.14.0
description: Blink camera snapshots for Bambu prints, simpler admin password resets and a refreshed filament catalogue.
date: 2026-12-19
---

Blink camera snapshots are available in beta. Link a Blink camera to a Bambu Cloud-monitored printer under **Manage → Printers**, see the latest still on the Dashboard, and attach the job's pictures when you log a print. The integration is opt-in and uses Blink's unofficial API.

Admins can generate password-reset links from **Manage → Users** without setting `APP_URL`. The bundled Open Filament Database snapshot is now 2026.12.18.

Back up PostgreSQL and the data volume before updating the web and worker images together. This release adds a database migration for camera snapshots.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.14.0).
