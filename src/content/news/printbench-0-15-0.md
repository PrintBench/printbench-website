---
title: "PrintBench v0.15.0: open models in Snapmaker Orca"
description: Open models in Snapmaker Orca, find API token scopes by resource and see when a token is copied.
date: 2026-12-21
---

Choose **Snapmaker Orca** from **Open in slicer** to hand a model from PrintBench to the desktop app. In **Account settings → API tokens**, scopes are grouped by resource and the Copy button confirms when the token reaches the clipboard.

<img src="/news/open-in-slicer.webp" width="1280" height="800" alt="The Open in slicer menu on a model page, with Snapmaker Orca among the choices." loading="lazy" decoding="async" />

This release also fixes warnings for signed-out visits to account settings, backups on instances with no photographs, and new PostgreSQL connections. The bundled Open Filament Database snapshot is 2026.12.20.

Back up PostgreSQL and the data volume, then upgrade the web and worker images together. There are no new database migrations or environment variables.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.15.0).
