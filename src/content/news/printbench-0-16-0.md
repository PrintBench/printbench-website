---
title: "PrintBench v0.16.0: a redesigned print queue and printer catalogue"
description: Give print requests permanent references, list any printer you own and manage your API tokens in one place.
date: 2026-12-23
---

Every print request now gets a permanent reference. The queue remembers who asked for it, records which printer it was assigned to, and lets you mark jobs as failed or ready for a reprint.

Add any printer from the built-in catalogue or enter your own. You can see a printer's queue and history without connecting it to PrintBench. Viewers, members and admins can now manage their own scoped tokens under **Manage → API**. The hosted demo also explains what visitors can try and lets them keep a printer list.

Back up PostgreSQL and the data volume, then update web and worker together. Startup migrations backfill queue references, requester names and printer links. Restore the database backup to roll back. API clients that explicitly filter queue statuses should include `failed,reprint` to see those requests.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.16.0).
