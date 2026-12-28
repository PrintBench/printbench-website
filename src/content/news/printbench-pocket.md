---
title: PrintBench Pocket is here for iPhone and Android
description: Search your library, update filament stock and follow a print from your phone with the new native apps for your PrintBench server.
date: 2026-12-20
updated: 2026-12-22
---

PrintBench Pocket is now available for [iPhone on the App Store](https://apps.apple.com/us/app/printbench-pocket/id6848558150) and [Android as an APK](/pocket/). Both apps connect directly to your own PrintBench server.

<img class="narrow" src="/screenshots/pocket-models.webp" width="780" height="1688" alt="PrintBench Pocket showing a grid of models including a vase, a gear and a planter." loading="lazy" decoding="async" />

## From the shelf to the print bed

Say you need another one of those brackets you printed six months ago. Search your library on your phone, check the thumbnail to make sure you’ve got the right one and add it to the queue. While you’re at the filament shelf, you can check how much PETG you have left on each spool.

If you already have a compatible file, you can send it to a printer from the model page. By default, Pocket uploads the file and leaves the printer stopped. To start the print, turn on **Start after upload** and confirm the destination.

Once the job is running, tap **Start tracking** to see its status in a Live Activity on iPhone or a notification on Android. When you log the finished print, choose the spool and enter the grams used. PrintBench deducts them from your stock.

## Connect your phone

On your computer, open **Account settings** in PrintBench and create a personal API token. Give it just the permissions you need. If you only want to browse models, `model:read` is enough.

In Pocket, enter your server’s HTTPS address, paste the token and tap **Verify connection**. You’ll see which parts of PrintBench you can use before you save the connection.

[PrintBench Pocket](/pocket/) has the downloads and setup steps in one place. Pocket runs on iOS 17 or later and Android 8.0 or later. You can find the [source code and full permissions guide on GitHub](https://github.com/PrintBench/printbench-pocket#connect-to-printbench).
