---
title: 'PrintBench v0.21.0 adds Projects, print cost estimates and spool labels'
description: Plan projects, track each queued copy, estimate costs, scan spool barcodes and print QR labels.
date: 2027-01-01
---

Use **Projects** to group models, requests, prints and planned filament. Each new manual or API queue copy gets its own reference, status and printer. **Estimate cost** on a model's page adds up filament and electricity before printing.

Scan a barcode to fill in a spool, subtract the empty spool from a scale reading and print a QR label that opens the individual roll. PrintBench also indexes SolidCraft `.sc` files and includes the Open Filament Database from 2026.12.31.

Hosted instances can use **PrintBench Agent** on a trusted home Docker host for Blink. Token refresh is more reliable, and the stable release workflow now updates the public Bruno collection. This release also updates app and development dependencies.

Back up PostgreSQL and your data volume, then update web and worker together. Startup applies three migrations. Re-pair the agent and reconnect Blink after restoring a backup if you use the agent. Source builds need `PRINTBENCH_AGENT_IMAGE` on web to use the agent.

API clients that queue multiple copies should follow the other IDs and references in `alsoAdded` and expect one creation webhook per copy. Existing requests and Shopify order lines retain their quantities. The API also exposes filament lookup and cost settings.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.21.0).
