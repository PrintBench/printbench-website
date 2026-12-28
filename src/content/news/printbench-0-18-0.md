---
title: 'PrintBench v0.18.0 brings filament suggestions and Bambu print webhooks'
description: Pick request materials from your stock, merge duplicate people and receive webhook notifications for Bambu prints.
date: 2026-12-28T10:06:21Z
---

The print queue now suggests filament you have on hand. Pick a spool type to fill in the request's material and colour, or enter any material yourself. The requester picker suggests close spellings, and you can merge duplicate entries on the People page.

Monitored Bambu printers can send webhooks when prints start, pause, resume, finish or fail. Webhooks subscribed to all events will receive these automatically. The dashboard shows a finished printer as idle after about half an hour if the same job is still the last one reported.

Printables links are no longer accepted by the importer. Download the files in your browser and upload them to PrintBench. Existing models keep their source links. When upgrading from v0.17.0, update web and worker together. There are no new database migrations or setup steps.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.18.0).
