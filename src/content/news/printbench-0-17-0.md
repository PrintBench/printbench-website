---
title: "PrintBench v0.17.0: printer maintenance and easier model organisation"
description: See what upkeep your printers need, keep multi-part models together and find duplicates in Library health.
date: 2026-12-25
---

The new **Maintenance** page shows when supported printers need upkeep, how to do it and what you have already logged. REST API clients can read schedules and record maintenance too.

Add files to an existing model or merge separate listings in a writable library. Choose a creator, collections and tags when uploading or importing. **Library health** now points to the oldest copy when models have the same 3D files or link to the same supported source page.

Choose which slicers appear in your menu, follow recent imports in the browser clipper and manage filaments without active spools. Discord webhooks now send readable messages, and webhook disablement logs omit the full URL. The OpenAPI document also has examples you can use in Bruno.

Back up PostgreSQL and the data volume before updating web and worker together. Startup applies the migrations automatically. Review existing `printer:read` and `print:write` tokens if you need to limit access to maintenance.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.17.0).
