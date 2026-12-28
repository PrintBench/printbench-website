---
title: "PrintBench v0.13.0: bulk actions and part galleries"
description: Bulk actions on the Models page, part galleries on model and share pages, API additions, reliability fixes and a move to the AGPL.
date: 2026-12-16
---

## What’s new

- **Bulk actions:** select several models to move them, update their collections, mark them as liked or remove them from the index while keeping your files.
- **Part galleries:** browse thumbnails on model and share pages, open an individual part in 3D or view project images and print photos. Shared galleries keep your print photos private.
- **API:** model lists, search results and likes now include creator and collection details, and you can queue library moves.
- **Reliability:** interrupted scans are now marked as failed, and Unicode filenames keep their original spelling.

<img src="/news/part-gallery.webp" width="1280" height="930" alt="A model page for a gear set, with a thumbnail for each of its three parts below the preview." loading="lazy" decoding="async" />

## Licence

From v0.13.0, PrintBench is licensed under AGPL-3.0-only. Earlier releases keep their original licence. Read [why PrintBench is moving to the AGPL](/news/printbench-is-moving-to-the-agpl/).

## Upgrading

Back up your instance, then upgrade the web and worker images together. There are no database migrations in this release.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.13.0).
