---
title: Why PrintBench is moving to the AGPL
description: From v0.13.0, PrintBench is licensed under the GNU AGPL-3.0 instead of MIT. Here’s what changes, what stays the same, and why we made the switch.
date: 2026-12-16
updated: 2026-12-22
---

*Updated 22 December 2026: this change took effect in [v0.13.0](/news/printbench-0-13-0/).*

## The short version

If you run PrintBench at home or for your print farm, **nothing changes for you**. PrintBench is still free, still open source and still self-hosted. You can keep using it, changing it and sharing it.

What changes is the deal for anyone who builds on PrintBench: **if they share an improved version, it has to stay open too.**

## Where we started

Until now, PrintBench used the MIT licence. MIT is about as permissive as licences get. It lets anyone take the code, change it, and ship or host their own version, with no obligation to share those changes with anyone.

That freedom is great in many ways. But it also meant someone could take PrintBench, add their own features, and offer it as a closed product. People using that version couldn’t see how it worked, fix it or take the improvements back to the community version.

## Why we changed

PrintBench is built in the open, for the 3D printing community, by us and by people who contribute their time to the project. We want the work that goes into PrintBench, ours and theirs, to keep benefiting everyone.

A licence that requires changes to be shared, known as a *copyleft* licence, does exactly that. Anyone can still fork PrintBench and take it in a new direction. The difference is that their version stays open under the same terms, so the whole community can learn from it and build on it.

## Why the AGPL in particular

The best-known copyleft licence is the GPL. It requires you to share your changes when you *give someone a copy* of the software. But PrintBench is a web app. Most people use it through a browser and never get a copy of their own. Under the GPL, someone could run a modified PrintBench as a hosted service and never share a line of code.

The **GNU Affero General Public License (AGPL)** closes that gap. If you run a modified version of PrintBench and let other people use it over a network, you must offer those people the source code of your version.

## What this means for you

- **Running PrintBench:** no change. Install it, use it and update it as you do today.
- **Changing it for yourself:** you’re free to. If you’re the only person using your modified version, you don’t have to publish anything.
- **Letting others use a modified version:** this includes hosting it for friends, a makerspace or customers. You must offer those users the source code of your version under the AGPL.
- **Forking the project:** go for it. Your fork is also licensed under the AGPL.
- **Contributing:** contributions to PrintBench are licensed under the AGPL, the same terms as the rest of the project.
- **Older versions:** PrintBench up to and including v0.12.0 was released under MIT, and those releases stay MIT.

## What the AGPL doesn’t do

The AGPL doesn’t stop anyone from charging for PrintBench, for example by selling hosting or support. No open source licence can do that, and it isn’t what we’re after. What it does guarantee is that any modified version they offer stays open. Its users get the same freedoms you do.

## Questions?

We know licensing can be confusing. If you’re unsure what the change means for how you use PrintBench, ask us on [Discord](https://discord.gg/6xwqYj4Rh) or [open an issue on GitHub](https://github.com/PrintBench/printbench/issues). The full licence text is [on GitHub](https://github.com/PrintBench/printbench/blob/main/LICENSE).

*This post explains our reasons for the change. It isn’t legal advice. If you need to know exactly what the licence allows for your situation, read the licence itself or ask a lawyer.*
