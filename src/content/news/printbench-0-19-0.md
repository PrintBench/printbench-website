---
title: 'PrintBench v0.19.0 fixes print logging over HTTP and adds Shopify order import'
description: Log prints on local HTTP installs, import Shopify orders into your queue, and pick from existing names when logging prints or uploading models.
date: 2026-12-28T17:12:58Z
---

You can log and edit prints again on local installs served over plain HTTP. If your browser blocks clipboard access, you can select and copy the full invitation link or webhook secret yourself.

The Shopify orders beta lets you connect a shop and review which products become print requests. Eligible orders then join the queue automatically. Customer names are off by default. Print history and uploads now suggest existing printers, materials, creators, collections and tags. Thingiverse import errors explain how to upload manually after a browser check, and Blink shows more specific sign-in errors.

Back up your database and update web and worker together. Startup adds the Shopify tables. Connecting a shop is optional. If you restore a backup made without a passphrase, re-enter the Shopify client secret to reconnect it.

[Read the full release notes](https://github.com/PrintBench/printbench/releases/tag/v0.19.0).
