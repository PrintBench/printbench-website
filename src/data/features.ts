// Single source for the full feature list on /features/. Keep claims in line with the
// project README and the roadmap's shipped entries.
import type { ComponentProps } from 'astro/types'
import type Icon from '../components/Icon.astro'

type IconName = ComponentProps<typeof Icon>['name']

export interface Feature {
  title: string
  body: string
  // The page about this feature: a docs path, or a path on this site starting
  // with "/". The link text should say where it goes.
  link?: { path: string; text: string }
}

export interface FeatureGroup {
  id: string
  title: string
  summary: string
  icon: IconName
  // A screenshot from public/screenshots that shows this group.
  screenshot?: { id: string; alt: string }
  // A page on this site that goes further into this group.
  page?: { href: string; text: string }
  features: Feature[]
}

export const featureGroups: FeatureGroup[] = [
  {
    id: 'find',
    title: 'Find and preview',
    summary: 'Turn folders of cryptic filenames into a library you can browse and search.',
    icon: 'search',
    screenshot: { id: 'search', alt: 'Search results with filters for creator, tag and format beside a grid of matching models.' },
    features: [
      { title: 'Search that forgives typos', body: 'Filter by tag, creator, licence, format or “never printed”. Every search is a plain URL you can bookmark and share.', link: { path: 'guide/search', text: 'How search and filters work' } },
      { title: 'Automatic thumbnails', body: 'Thumbnails for STL, 3MF, OBJ and PLY, rendered by a pure TypeScript rasteriser with no native toolchain. Even a 6 GB STL renders.', link: { path: 'concepts/previews', text: 'How thumbnails are made' } },
      { title: 'In-browser 3D preview', body: 'Rotate and inspect any model right in the browser before you commit to printing it.', link: { path: 'concepts/previews#the-interactive-viewer', text: 'About the 3D viewer' } },
      { title: 'Model packages', body: 'Group related models and shared files into a package with its own metadata and preview. Each model keeps its own entry.', link: { path: 'guide/packages', text: 'How packages work' } },
      { title: 'Collapsible file trees', body: 'See every file that belongs to a model, including sliced output and supporting files, without leaving the page.' },
      { title: 'Part galleries', body: 'Browse thumbnails of each part and open one in 3D, alongside project images and print photos.', link: { path: 'guide/models#the-model-page', text: 'Around the model page' } },
      { title: 'Previews that stay current', body: 'Thumbnails and previews refresh automatically as files change, with no manual rescans.' },
    ],
  },
  {
    id: 'organise',
    title: 'Organise your way',
    summary: 'Give every model more than one useful home, and keep the context with it.',
    icon: 'collection',
    screenshot: { id: 'collection', alt: 'A collection called Workshop essentials showing six bins, trays and holders.' },
    features: [
      { title: 'Bulk actions', body: 'Select several models to move them, update collections, mark them as liked or remove them from the index while keeping the files.', link: { path: 'guide/models#select-several-models', text: 'Selecting several models' } },
      { title: 'Tags, creators and collections', body: 'Coloured tags (with merge), creator pages and nested collections, plus a private Liked list.', link: { path: 'guide/organising', text: 'Organising with tags and collections' } },
      { title: 'Notes and print photos', body: 'Keep your own notes and photos of finished prints next to the model they belong to.', link: { path: 'guide/print-history#notes-about-a-print', text: 'Notes about a print' } },
      { title: 'Licence details and expiry', body: 'Record the licence for a model and when it expires, so you know what you are allowed to do with it.' },
      { title: 'Multiple source links', body: 'Attach every place a model came from, such as MakerWorld, Printables or Thingiverse.' },
      { title: 'Separate model and package browsing', body: 'Creator pages show models and packages in their own collapsible sections, each with counts and pagination.' },
    ],
  },
  {
    id: 'print',
    page: { href: '/print-queue/', text: 'More about the queue and print history' },
    title: 'From file to finished print',
    summary: 'Carry a model through slicing, printing and the result, then remember what happened.',
    icon: 'printer',
    screenshot: { id: 'history', alt: 'Print history with settings, filament, duration, star ratings and notes for each completed print.' },
    features: [
      { title: 'Open in your slicer', body: 'Hand files to Bambu Studio, Creality Print, OrcaSlicer, Snapmaker Orca, PrusaSlicer, Cura or Lychee in one click.', link: { path: 'guide/slicers-and-printers#open-in-your-slicer', text: 'Setting up your slicer' } },
      { title: 'Printer catalogue', body: 'List printers you own and see their assigned requests and print history. A connection is optional.', link: { path: 'admin/printers', text: 'Managing printers' } },
      { title: 'Send to your printer', body: 'Dispatch sliced files to OctoPrint, Moonraker or PrusaLink printers.', link: { path: 'admin/printers', text: 'Connecting a printer' } },
      { title: 'Bambu print status (beta)', body: 'Follow a Bambu printer’s current job, progress and time remaining from the Dashboard, through Bambu Cloud. Monitoring only.', link: { path: 'admin/printers#bambu-cloud-status', text: 'Connecting Bambu Cloud' } },
      { title: 'Blink camera snapshots (beta)', body: 'Link a Blink camera to a monitored Bambu printer to see stills of a job, and keep them with its print history. Uses Blink’s unofficial API.', link: { path: 'admin/cameras', text: 'Setting up a Blink camera' } },
      { title: 'Detailed print history', body: 'Log printer, material, nozzle, temperatures, walls, infill, slicer profile, rating and notes. G-code can fill in the settings for you.', link: { path: 'guide/print-history', text: 'How print history works' } },
      { title: 'Success rate per model', body: 'See at a glance how often a model has printed well, and what worked.', link: { path: 'guide/print-history#success-rates', text: 'How success rates are worked out' } },
      { title: 'Shared print queue', body: 'Give each request a reference, remember who asked for it, assign a printer and track failures and reprints.', link: { path: 'guide/print-queue', text: 'Using the print queue' } },
    ],
  },
  {
    id: 'filament',
    page: { href: '/filament-inventory/', text: 'More about filament tracking' },
    title: 'Filament',
    summary: 'Know what is on the shelf and what each print really cost.',
    icon: 'database',
    screenshot: { id: 'filaments', alt: 'Filament inventory showing six spools with remaining weight, colour and a low stock warning.' },
    features: [
      { title: 'Spool inventory', body: 'Manage individual spools and weigh what remains, so you never start a long print short.', link: { path: 'guide/filaments', text: 'How filament tracking works' } },
      { title: 'Multi-spool prints', body: 'Track consumption and cost across prints that use several spools or colours.', link: { path: 'guide/filaments#log-prints-with-spools', text: 'Logging prints with spools' } },
      { title: 'Offline filament catalogue', body: 'Fill in a spool from a bundled snapshot of the Open Filament Database. It works with no internet connection.', link: { path: 'guide/filaments#filament-catalogue', text: 'About the filament catalogue' } },
    ],
  },
  {
    id: 'import',
    page: { href: '/model-import/', text: 'More about importing models' },
    title: 'Import and upload',
    summary: 'Get models in from wherever they live, without retyping details.',
    icon: 'upload',
    features: [
      { title: 'Import from model sites', body: 'Paste a MakerWorld, Printables or Thingiverse link, or drop in a 3MF and let its embedded details fill in the blanks.', link: { path: 'guide/imports', text: 'Importing from model sites' } },
      { title: 'Browser clipper', body: 'Send the model page you are viewing to a library you choose from Chrome, Edge or Firefox.', link: { path: 'guide/imports#use-the-browser-clipper', text: 'Installing the clipper' } },
      { title: 'One upload flow', body: 'Upload files and import links in the same place. Uploads are resumable and ZIPs are extracted for you.', link: { path: 'guide/uploading', text: 'Uploading files' } },
      { title: 'Lower-memory 3MF processing', body: 'Large 3MF files are processed with far less memory, so a modest server can cope with them.', link: { path: 'deploy/large-libraries', text: 'Large libraries and memory' } },
    ],
  },
  {
    id: 'libraries',
    title: 'Libraries and storage',
    summary: 'Index what you have where it already lives, and never risk it.',
    icon: 'folder',
    features: [
      { title: 'Index in place', body: 'Existing libraries are mounted read-only. Files are never moved, renamed or deleted. Managed libraries can opt into changes.', link: { path: 'concepts/safety#read-only-by-default', text: 'Why your files stay untouched' } },
      { title: 'Local disk, NAS or S3', body: 'Use a folder, a network share or S3-compatible storage, and share one S3 connection across libraries.', link: { path: 'deploy/storage', text: 'Storage and NAS mounts' } },
      { title: 'Move models between libraries', body: 'Relocate models between libraries, or choose where models go when you remove a library.', link: { path: 'admin/libraries', text: 'Managing libraries' } },
      { title: 'Scan guardrails', body: 'An unmounted NAS never looks like a mass deletion. Scans refuse to wipe your metadata.', link: { path: 'concepts/safety#scans-refuse-to-destroy-metadata', text: 'How scans protect your metadata' } },
      { title: 'Rebuild from disk', body: 'Metadata is written beside each model as sidecar files, so the database can be restored from the files alone.', link: { path: 'concepts/sidecars', text: 'How sidecar files work' } },
    ],
  },
  {
    id: 'people',
    title: 'Sharing and administration',
    summary: 'Run it for a household or a small makerspace with the tools to keep it healthy.',
    icon: 'lock',
    features: [
      { title: 'Share one model by link', body: 'Send a single model to someone without giving them access to the rest of the library.', link: { path: 'guide/sharing', text: 'How share links work' } },
      { title: 'Viewers, members and admins', body: 'Invite people with the role that fits, and manage users from one place.', link: { path: 'admin/users', text: 'Users and roles' } },
      { title: 'Password changes and recovery', body: 'Change your password from Account settings. Admins can create a single-use recovery link with no email setup.', link: { path: 'admin/password-recovery', text: 'Recovering an account' } },
      { title: 'Background activity panel', body: 'Follow scans, imports, uploads and thumbnail jobs from one panel while you work elsewhere.' },
      { title: 'PrintBench Pocket', body: 'Free iPhone and Android apps to browse your library, manage the queue and filament stock and follow a print.', link: { path: '/pocket/', text: 'About the Pocket app' } },
      { title: 'REST API and webhooks', body: 'Connect scripts and tools such as Home Assistant or n8n with scoped access tokens and signed webhooks.', link: { path: 'api/', text: 'Read the API guide' } },
      { title: 'Audit trail and diagnostics', body: 'Review audit events, logs and debug details when something needs investigating.' },
      { title: 'Library health checks', body: 'Surface missing, duplicated or unreadable files before they become a problem.', link: { path: 'admin/health', text: 'What the health checks find' } },
      { title: 'Scheduled encrypted backups', body: 'Send encrypted backups to an S3 bucket on a schedule, and choose how many to keep. Model files are backed up separately.', link: { path: 'deploy/backups#scheduled-backups-to-s3', text: 'Scheduling backups' } },
      { title: 'Whole-instance backup and restore', body: 'Back up and restore PrintBench’s data, with a clear upgrade path and update checks.', link: { path: 'deploy/backups', text: 'Backing up and restoring' } },
    ],
  },
  {
    id: 'hosting',
    title: 'Self-hosting',
    summary: 'Small to run, simple to upgrade, and entirely yours.',
    icon: 'docker',
    features: [
      { title: 'One-command setup', body: 'Download the Compose file and run docker compose up -d. Credentials are generated on first start.', link: { path: 'getting-started/quick-start', text: 'Follow the quick start' } },
      { title: 'Postgres is the only dependency', body: 'No Redis, message broker or Elasticsearch to operate.' },
      { title: 'Coolify ready', body: 'A production Compose stack and a documented Coolify deployment, including domains and persistent storage.', link: { path: 'deploy/coolify', text: 'Deploying with Coolify' } },
      { title: 'Open source, AGPL licensed', body: 'Inspect every line, run it on hardware you control and shape it around your bench. Improvements to PrintBench stay open for everyone.' },
    ],
  },
]

export const featureCount = featureGroups.reduce((total, group) => total + group.features.length, 0)
