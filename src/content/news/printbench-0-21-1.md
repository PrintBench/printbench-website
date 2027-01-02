---
title: PrintBench v0.21.1 improves web accessibility
description: Clearer controls, stronger light-theme contrast and a fresh Open Filament Database snapshot.
date: 2027-01-02
---

The light theme has stronger contrast, links in queue rows and on the People page are underlined, and some controls have larger click targets. Screen readers get clearer names for settings fields, buttons and star ratings.

PrintBench v0.21.1 also bundles the Open Filament Database snapshot from 2027.01.01.

Contributors now get pull request labels for size and impact, with a summary of affected screens, API endpoints and processes. Changes that touch the app also get screen timing comparisons and reports when they introduce or fix accessibility issues on documented screens. These reports are informational.

## Upgrade notes

Back up PostgreSQL and your data volume, then update web and worker together. There are no database migrations, API contract changes or configuration changes. The worker refreshes the filament catalogue automatically. No further action is needed.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.21.1).
