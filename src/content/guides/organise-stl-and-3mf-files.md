---
title: "How to organise STL and 3MF files: folder structures that last"
description: A folder structure and naming habits that still make sense when you have thousands of 3D print files.
author: PrintBench
date: 2026-12-22
updated: 2026-12-22
draft: true
---

A download folder works for twenty files. At two thousand, `final_v2(1).stl` tells you nothing. A few habits, applied from now on, matter more than sorting everything at once.

## One folder for each model

Keep everything that belongs to a model together: the parts, the project file, a photo and any notes.

```text
3d-prints/
  Household/
    Cable clip - Jane Doe/
      cable-clip-5mm.stl
      cable-clip-8mm.stl
      source.txt
  Tabletop/
    Hill terrain tile - Sam Lee/
      hill-tile.3mf
      photo.jpg
```

## Sort by what it is for

Top folders such as Household, Workshop, Toys and Tabletop stay true over time. Folders for a printer, a material or “to print” do not: the model has to move when your plans change. A model can only live in one folder, so use tags or notes for everything else.

Two levels are usually enough. Deeper trees make you guess where something went.

## Name files for a stranger

Say what the thing is, then the size or variant: `drawer-divider-120mm.stl`. Keep the creator's name on the model folder, not on every file.

## Write down where it came from

Save the page address, creator and licence in a text file beside the model. Pages get removed, and you need the licence before you sell a print.

## Deal with the backlog slowly

Make a folder called `Unsorted`. File new downloads properly, and move an old model only when you next use it. Back the whole folder up, including a copy somewhere else.

## Where PrintBench helps

PrintBench indexes the folders you already have without moving or renaming anything, and adds thumbnails, search and tags, so a model can be found in more than one way.

![Search results with filters for creator, tag and format beside a grid of matching models.](/screenshots/search.webp)

See [how PrintBench organises models](/features/#organise). Next: [keeping a library on a NAS](/guides/keep-a-3d-print-library-on-a-nas/).
