---
title: 'PrintBench v0.20.0 adds remix attribution and live Bambu temperatures'
description: Credit model remixes, use photos as thumbnails, and see live temperatures on the Dashboard.
date: 2026-12-29T20:50:32Z
---

When you upload or edit a model, add the originals you remixed by picking a model from your library, pasting a link or entering a name. Models in your library link back to their remixes. You can also choose a photo as a model's thumbnail or restore the default from the gallery.

The Dashboard shows current and target nozzle and bed temperatures for online Bambu printers you follow. API clients can read those temperatures and use scoped tokens to upload, list and retrieve photos for individual prints.

Back up PostgreSQL and your data volume before updating web and worker together. Startup applies three migrations. Review existing API tokens if you need to limit access to print photos.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.20.0).
