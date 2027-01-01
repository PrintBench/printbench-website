---
title: 'PrintBench v0.21.0 adds Projects, print cost estimates and spool labels'
description: Plan projects, track each queued copy, estimate costs, scan spool barcodes and print QR labels.
date: 2027-01-01
---

## Plan and track a print

Use **Projects** to group models, requests, prints and planned filament.

<img src="/news/0.21.0/project.webp" width="1280" height="1100" alt="A project page with a due date, print progress, filament usage and associated models." loading="lazy" decoding="async" />

Each new manual or API queue copy gets its own reference, status and printer.

<img src="/news/0.21.0/queue.webp" width="1280" height="800" alt="The print queue showing separate requests with their own references and statuses." loading="lazy" decoding="async" />

**Estimate cost** on a model's page adds up filament and electricity before printing.

<img src="/news/0.21.0/cost-estimate.webp" width="642" height="390" alt="The cost estimator showing filament weight and price, print time, electricity use and the estimated total." loading="lazy" decoding="async" />

## Scan and label spools

Scan a barcode to fill in a spool, subtract the empty spool from a scale reading and print a QR label that opens the individual roll. PrintBench also indexes SolidCraft `.sc` files and includes the Open Filament Database from 2026.12.31.

<img src="/news/0.21.0/spool-barcode.webp" width="1280" height="800" alt="The Add spool form filled with a filament name, colour and size after a barcode lookup." loading="lazy" decoding="async" />

<img class="narrow" src="/news/0.21.0/spool-label.webp" width="303" height="182" alt="A printed spool label with a QR code, spool name, filament and spool code." loading="lazy" decoding="async" />

## Connect Blink from a hosted installation

Hosted instances can use **PrintBench Agent** on a trusted home Docker host for Blink. Token refresh is more reliable, and the stable release workflow now updates the public Bruno collection. This release also updates app and development dependencies.

<img src="/news/0.21.0/printers-agent.webp" width="918" height="118" alt="The Add agent button in Blink camera settings and a note about the home computer's Docker and HTTPS requirements." loading="lazy" decoding="async" />

## Upgrade notes

Back up PostgreSQL and your data volume, then update web and worker together. Startup applies three migrations. Re-pair the agent and reconnect Blink after restoring a backup if you use the agent. Source builds need `PRINTBENCH_AGENT_IMAGE` on web to use the agent.

API clients that queue multiple copies should follow the other IDs and references in `alsoAdded` and expect one creation webhook per copy. Existing requests and Shopify order lines retain their quantities. The API also exposes filament lookup and cost settings.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.21.0).
