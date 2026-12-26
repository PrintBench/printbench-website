// What PrintBench works with, shown on /compatibility/. Check the docs and the
// latest release notes before changing a row.

export interface CompatibilityTable {
  id: string
  title: string
  summary: string
  columns: string[]
  // The first cell names the row. There is one cell for each column.
  rows: { cells: string[]; docs?: { path: string; text: string } }[]
  note?: string
}

const slicers = { path: 'guide/slicers-and-printers#open-in-your-slicer', text: 'Slicer setup' }
const printers = { path: 'admin/printers', text: 'Connecting a printer' }
const formats = { path: 'reference/file-formats', text: 'File formats' }
const imports = { path: 'guide/imports', text: 'Importing models' }

export const slicerNames = [
  'Bambu Studio', 'Creality Print', 'OrcaSlicer', 'Snapmaker Orca', 'PrusaSlicer', 'Cura', 'Lychee',
]

export const compatibilityTables: CompatibilityTable[] = [
  {
    id: 'slicers',
    title: 'Slicers',
    summary: 'PrintBench does not slice. “Open in…” hands a model to the slicer installed on your computer.',
    columns: ['Slicer', 'Open a model from PrintBench'],
    rows: slicerNames.map((name) => ({ cells: [name, 'Yes'], docs: slicers })),
    note: 'STL, OBJ and PLY files are converted to 3MF on the way. Colour in OBJ and PLY files is not kept. STEP files have no slicer link.',
  },
  {
    id: 'printers',
    title: 'Printers',
    summary: 'Printer support depends on the software the printer runs.',
    columns: ['Printer or software', 'Send files', 'Monitor in PrintBench'],
    rows: [
      { cells: ['OctoPrint (anything it drives)', 'Yes', 'No'], docs: printers },
      { cells: ['Moonraker (Klipper with Fluidd or Mainsail)', 'Yes', 'No'], docs: printers },
      { cells: ['PrusaLink (Prusa MK4, XL, Mini)', 'Yes', 'No'], docs: printers },
      {
        cells: ['Bambu Lab', 'No. Send from Bambu Studio.', 'Beta, through Bambu Cloud'],
        docs: { path: 'admin/printers#bambu-cloud-status', text: 'Bambu Cloud status' },
      },
    ],
    note: 'Bambu monitoring is view only and has been tested on an A1 mini. It needs a Global Bambu account with an email and password. China-region accounts and Google-only or Apple-only sign-ins do not work. A linked Blink camera can add pictures (also beta).',
  },
  {
    id: 'model-sites',
    title: 'Model sites',
    summary: 'Paste a model page link to import its files and details.',
    columns: ['Site', 'Import by link', 'What you need'],
    rows: [
      { cells: ['MakerWorld', 'Yes', 'Your own account cookie'], docs: imports },
      { cells: ['Printables', 'No. Download in your browser, then upload.', 'Nothing'], docs: imports },
      { cells: ['Thingiverse', 'Yes', 'Your own App Token'], docs: imports },
    ],
    note: 'Printables only lets a web browser download files, so PrintBench cannot import from it. MakerWorld imports rely on interfaces the site does not document, so a change at its end can stop them working.',
  },
  {
    id: 'file-formats',
    title: 'File formats',
    summary: 'Some formats are previewed. Others are stored alongside the model and can be downloaded.',
    columns: ['Formats', 'Thumbnail and 3D viewer', 'Open in slicer'],
    rows: [
      { cells: ['STL, 3MF, OBJ, PLY', 'Yes', 'Yes'], docs: formats },
      { cells: ['STEP, STP', 'No', 'No'], docs: formats },
      { cells: ['IGES, AMF, glTF, GLB, DAE, FBX, OFF, WRL, X3D, SCAD, F3D, FCStd, BLEND, DXF', 'No, stored only', 'No'], docs: formats },
    ],
    note: 'Very large files stay stored and downloadable, but may not get a thumbnail. Sliced files such as G-code, BGCODE, SL1 and CTB can be sent to a supported printer.',
  },
  {
    id: 'storage',
    title: 'Storage',
    summary: 'A library can live wherever your files already are.',
    columns: ['Storage', 'Supported'],
    rows: [
      { cells: ['Local disk', 'Yes'], docs: { path: 'admin/libraries', text: 'Libraries' } },
      { cells: ['NAS share mounted on the Docker host', 'Yes'], docs: { path: 'deploy/storage', text: 'Storage and NAS mounts' } },
      { cells: ['S3-compatible object storage', 'Yes'], docs: { path: 'deploy/s3', text: 'S3 storage' } },
    ],
  },
]
