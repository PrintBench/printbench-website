---
layout: ../layouts/LegalLayout.astro
title: Privacy policy
description: What PrintBench, PrintBench Pocket and this website do with your data. In short, your library stays on your server and we don’t collect it.
updated: 2026-12-26
---

PrintBench is self-hosted software. You run it on your own server, and your models, files, prints, filament records and accounts are stored there. We, PrintBench, do not run your instance, can’t see what’s on it and receive no data from it.

This policy covers:

- **PrintBench**, the self-hosted web app, worker and the PrintBench Clipper browser extension
- **PrintBench Pocket**, the iPhone and Android apps
- **printbench.app**, this website

## The short version

- PrintBench and Pocket contain no analytics, advertising, tracking or crash-reporting code.
- Your data is stored on the server you run and on your own devices. It is never sent to us.
- PrintBench only contacts other services that you set up yourself, plus an optional check for new releases on GitHub.
- This website does not use cookies or advertising. It counts visits with [Umami](https://umami.is/), a privacy-focused analytics tool. See [Website analytics](#website-analytics).

## PrintBench (self-hosted)

### Who is responsible for your data

The person or organisation running a PrintBench instance decides what is stored on it, who has access and how long it is kept. If you use an instance someone else runs, ask them about their own privacy practices. We have no access to any instance and can’t retrieve, change or delete its data.

### What an instance stores

An instance stores data in its own Postgres database and storage. This includes:

- account details, such as names, email addresses and password hashes, plus sign-in sessions with the IP address and browser of each session for security
- your 3D model files, thumbnails, photos, notes, collections, likes and tags
- print queue requests, print history, filament and spool records
- pictures from any camera you link to a printer
- printer connections, API tokens and credentials for services you connect, which are stored encrypted

Some information comes from your files themselves. For example, a 3MF file can include a designer’s name, a description and a licence, which PrintBench reads when indexing the file.

### When PrintBench connects to other services

PrintBench works offline. It connects to outside services only in the cases below.

- **Update checks.** The server asks GitHub’s public releases API for the latest PrintBench version. No information about your instance, library or users is sent, not even in the User-Agent header. GitHub can see the server’s IP address, as with any web request. An administrator can turn this off in the admin settings.
- **Model site imports.** When you import a link from MakerWorld or Thingiverse, PrintBench requests that model page and its files from the site, using the account or app token that you save in Account settings. PrintBench v0.17.0 and earlier also contact Printables if you try to import a Printables link. Your MakerWorld password and verification codes are sent to Bambu Lab to sign in, and then discarded. They are never stored.
- **MakerWorld metadata.** When a newly indexed 3MF file contains a MakerWorld design identifier, PrintBench asks Bambu Lab’s public endpoints for that design’s tags, creator and licence. No account details are sent. Files without this identifier stay entirely local.
- **Printers.** If you add printers, PrintBench sends files to them and reads their status. OctoPrint, Moonraker and PrusaLink printers are contacted at the address you provide. A connected Bambu Lab account is used through Bambu Lab’s cloud service.
- **Blink cameras (beta).** An administrator can link a Blink account to take pictures of a printer. See [Camera pictures](#camera-pictures).
- **Storage and backups.** If you configure S3-compatible storage or backups, your files and backups are stored with the provider you choose.
- **Webhooks.** If you add webhooks, PrintBench sends event details to the addresses you enter.

These services are run by third parties under their own privacy policies.

The filament catalogue is bundled with each PrintBench release. Browsing it does not contact anyone.

### Camera pictures

Blink camera support is optional, in beta and off until an administrator connects a Blink account. It uses Blink’s unofficial app service.

- **Signing in.** Your Blink email, password and verification code are sent to Blink. The password and code are not saved. Blink may list PrintBench as a new phone signed in to your account.
- **What is stored.** The instance keeps the sign-in tokens, encrypted, along with the device identity it signed in with, your Blink account number and region, each camera’s name, model and power source, and the pictures it takes.
- **When pictures are taken.** A camera takes still pictures while its linked printer is printing, when a print pauses or ends, and when someone asks for one. PrintBench does not show live video or record clips. A picture includes whatever the camera can see, which may include people, so point it with that in mind.
- **Who can see them.** Members and administrators of the instance can see a printer’s camera picture. Pictures attached to a print can be seen by signed-in users who can see that model. Share links don’t show them.
- **How long they are kept.** Pictures not attached to a print are deleted by nightly maintenance after 14 days, or the period an administrator chooses, from 1 to 365 days. Attached pictures stay with the print.
- **Disconnecting.** This removes the saved sign-in and camera settings. Pictures already taken remain, subject to the rules above.

The pictures are taken through Blink’s service, so Blink’s privacy policy also applies. The [camera guide](https://docs.printbench.app/admin/cameras) has the details.

### PrintBench Clipper browser extension

The Clipper sends the model page you choose to clip, including its address, to the PrintBench server that you connect it to. It does not send anything to us. It saves your server address, API token and last-used library in your browser’s extension storage. It only accesses a page when you activate it, and asks for permission before it can reach your server.

## PrintBench Pocket

Pocket is a client for a PrintBench server you choose. It connects only to that server. It doesn’t talk to us or to any other service.

- **What Pocket stores on your device.** Pocket stores your server address and the personal API token you create. On iPhone, it uses the device-only Keychain. On Android, it uses storage encrypted with an Android Keystore key and excluded from device backups. When you disconnect, Pocket removes them from your device. To revoke the token, delete it in PrintBench’s Account settings.
- **What Pocket sends.** Pocket sends requests to your server, and only those that the token’s permissions allow. This includes any models, queue requests, prints or filament changes you make, and any files you send to a printer. These are handled by your server as described above.
- **Notifications and Live Activities.** When you choose **Start tracking**, the status of a print or printer is shown on your Lock Screen, in the Dynamic Island or in an Android notification. Pocket updates this information directly from your server and does not use a push notification service. Your API token is never included in this information.
- **Local network.** On iPhone, Pocket may ask to access your local network to reach a PrintBench server at home.
- **Permissions.** Pocket uses network access and, if you choose to track a print, notification permission. It does not request your location, contacts, camera, microphone or advertising identifier.
- **Analytics.** Pocket contains no analytics, advertising or crash-reporting libraries.

Apple and Google may collect information about installs and crashes when you download apps from their stores. They do this under their own privacy policies, and you can usually control it in your device settings.

## printbench.app

This website is static. It does not use cookies or advertising.

- **Cloudflare.** Traffic to this website and to our analytics server passes through [Cloudflare](https://www.cloudflare.com/), which delivers and protects them. Cloudflare processes your IP address and request details to do this, and may do so outside your country. See [Cloudflare’s privacy policy](https://www.cloudflare.com/privacypolicy/).
- **Server logs.** Like most websites, the server hosting this site may record standard request logs, such as IP addresses, the pages requested and the browser used. We only use them to keep the site running and secure.
- **GitHub star count.** The header asks GitHub’s public API for the project’s star count from your browser. Your browser sends this request without cookies or a referrer. GitHub can still see your IP address.
- **Links.** Links to GitHub, the documentation and the live demo take you to other sites, which have their own practices.

### Website analytics

We use [Umami](https://umami.is/) to see how this website is used, such as which pages are read and where visitors come from. We host it ourselves at `analytics.printbench.app`. It applies only to this website, not to PrintBench or Pocket.

- **What is collected.** The page’s address and title, the site that referred you, your browser, operating system, device type, screen size and language, and your approximate location (country, region and city).
- **Your IP address.** Umami uses it to work out your location and to tell visits apart, by combining it with your browser details into a scrambled identifier that changes periodically. It does not store your IP address with the analytics.
- **No cookies.** Umami does not set cookies or follow you across other websites.
- **How long they are kept.** We keep these statistics until we delete them. There is no automatic expiry.
- **Opting out.** Blocking `analytics.printbench.app` in your browser or content blocker stops the collection. The website works the same without it.

## Your rights

We don’t hold personal data from PrintBench or Pocket. To access, correct or delete data on a PrintBench instance, contact the instance’s administrator. If you run your own instance, you can manage everything yourself in PrintBench.

If you contact us by email or through GitHub, we use your message only to reply. On GitHub, issues and discussions are public and are handled under GitHub’s privacy policy. If you’re in the UK or EU, you have rights under data protection law, and you can complain to your local data protection authority. In the UK, this is the Information Commissioner’s Office.

## Children

PrintBench, Pocket and this website are not directed at children, and we do not knowingly collect children’s data.

## Changes to this policy

If PrintBench, Pocket or this website change how they handle data, we’ll update this page and the date at the top. Significant changes will also be noted in the [release notes](https://docs.printbench.app/releases/).

## Contact

For questions about this policy, email [support@printbench.app](mailto:support@printbench.app). To report a security issue, follow the [security policy](https://github.com/PrintBench/printbench/blob/main/SECURITY.md).
