---
title: Keeping a 3D print library on a NAS
description: How to share one collection of print files between computers without losing files or trusting a single disk.
author: PrintBench
date: 2026-12-22
updated: 2026-12-22
draft: true
---

A NAS gives every computer in the house the same files, so there is no “which laptop is it on?”. It needs a little care to stay that way.

## Make one share the home

Put the whole collection in one shared folder, with the same [folder structure](/guides/organise-stl-and-3mf-files/) on every computer. Avoid keeping “temporary” copies on laptops, which quietly become the newest version.

## Decide who can change what

Give most people and most software read access. Keep write access for the one or two who file new models. It is the simplest protection against a folder dragged to the wrong place.

## A NAS is not a backup

Disks in a mirror protect against one disk failing, not against deletion, ransomware, theft or fire. Keep another copy on a different device and one away from home, and restore a file from it now and then to check that it works.

## Slicing over the network

Slicers open files from a share, but large meshes load more slowly over Wi-Fi. If a project stalls, copy it locally, slice it, then save the finished project back.

## Watch for a share that is not mounted

After a restart, a computer may show an empty folder where the share should be. Software that scans the folder can read that as every file being deleted. Check what a tool does in that case before you trust it.

## Where PrintBench helps

PrintBench can index a share mounted on its Docker host, read only. An unmounted share is not treated as deleted files, so tags and print history stay put. The [storage guide](https://docs.printbench.app/deploy/storage) covers the setup.

Next: [working out what a print cost in filament](/guides/what-a-print-costs-in-filament/).
