# Senan Shaibani Library

The website and public catalog for the Senan Shaibani Library, a personal
library of Arabic and English books and periodicals on the Arab world, in
Lincoln, Texas.

It is a **static site**: every page is generated ahead of time into plain HTML
files, which are then served as-is. There is no database, no server-side code,
and no login for visitors. That makes it fast, close to free to host, and
difficult to break.

- **Framework:** [Astro](https://astro.build) — a site generator that renders
  components to HTML at build time
- **Content:** Markdown files in `content/`, editable by hand or through a web
  editor at `/admin/`
- **Catalog:** exported from Zotero, transformed by a Python script at build
  time
- **Hosting:** GitHub Pages, deployed automatically from the `main` branch

---

## Quick start

You need **Node 22 or newer** and **Python 3.9 or newer**. Check with
`node --version` and `python3 --version`. (`.nvmrc` pins the Node version if
you use [nvm](https://github.com/nvm-sh/nvm): run `nvm use`.)

```
cd site
npm ci
npm run dev
```

Open <http://localhost:4321>. Edits to files appear in the browser
immediately, without restarting.

To produce the deployable files:

```
npm run build
```

The finished site lands in `site/dist/`. To preview exactly what will be
deployed, run `npm run preview` afterwards.

### What `npm run build` actually does

Three steps, in order:

1. `npm run catalog` — runs `tools/build_catalog.py`, which reads the Zotero
   export and writes `data/catalog.json`
2. `astro build` — renders every page to `site/dist/`
3. `npm run check` — runs `tools/check_build.py`, which inspects the output
   and **fails the build** if it finds broken links, images without alt text,
   or a link glued to the word before it

If the build fails, step 3 is the most likely culprit and it prints exactly
what is wrong.

---

## Where everything lives

| Path | What it is |
|---|---|
| `site/` | The website. Astro project — components, pages, styles, fonts |
| `content/pages/` | The words on the page, as Markdown. Safe to edit |
| `data/` | The tracked Zotero CSV; `catalog.json` is generated from it |
| `tools/` | Python scripts: catalog build, image build, output checks |

Inside `site/src/`:

| Path | What it is |
|---|---|
| `config.ts` | Site name, navigation, social links, the three collections, the guide list. Start here |
| `pages/` | One file per URL. `catalog/[id].astro` generates a page per record |
| `layouts/Base.astro` | The shell every page sits in: masthead, nav, phone menu, footer |
| `lib/social-icons.ts` | Footer icons for Instagram, Facebook, and Bluesky (Simple Icons, CC0) |
| `pages/_news/` | The News section, hidden. The underscore keeps Astro from building it |
| `components/Figure.astro` | Images with captions |
| `lib/catalog.ts` | Reads `catalog.json` and exposes it to pages |
| `styles/global.css` | Colors, type, spacing. All design tokens are at the top |

### The private archive is separate from this repository

Original photographs, the WordPress export, correspondence, handover files,
and private project notes live in a separate private folder outside this
repository. They are deliberately excluded from version control because they
contain personal information and large archival files.

Cloning this repository provides everything needed to run and deploy the
website. It does not provide the original archival files. Keep at least one
independent backup of that private folder. `tools/build_images.py` only needs
it when the public image derivatives themselves are being changed.

---

## Common tasks

### Change the words on a page

Most prose lives in `content/pages/*.md`. Edit the Markdown and save.

Pages that are mostly structure rather than prose — the homepage, About,
Visit — are Astro components in `site/src/pages/`. The text sits directly in
the markup; edit it there.

### Change the site name, navigation, social links, or collection descriptions

All in `site/src/config.ts`. The site's name is a single value, so
renaming it later is one edit plus a redirect, not a search across the site.
The footer reads the `social` list, so a changed handle is one edit there.

### Keep each fact on one page

Each piece of information has one home. Other pages link to it instead of
repeating it.

| Fact | Home |
|---|---|
| Visiting terms and how to ask | Visiting |
| Collection descriptions | Collections (Home repeats them on purpose) |
| Guide descriptions | Guides (Home repeats them on purpose) |
| Cataloging method, citation format, corrections | About |
| License for the records | Footer |

### Bring back News

1. Rename `site/src/pages/_news/` to `site/src/pages/news/`
2. Add `{ href: '/news/', label: 'News' }` to `nav` in `config.ts`
3. Delete the `/news/` lines from `site/src/redirects.txt`, and point the
   `/updates/` lines back at `/news/`

The posts in `content/news/` and the web editor's News collection were never
removed.

### Publish new cataloging

The catalog is generated from Zotero, which stays the system of record.

1. Export the Zotero group library to CSV
2. Replace `data/zotero-export-rifat-al-said.csv`
3. Rebuild (or commit — the host rebuilds automatically)

`tools/build_catalog.py` re-applies every correction on each build, so the
export is never hand-edited and nobody's work in Zotero is overwritten. **Do
not edit `data/catalog.json`** — it is generated and will be overwritten.

To add a second library, drop its export into `data/` and extend the input
list in the script.

### Add a subject guide

1. Add a Markdown file to `content/pages/`
2. Add an entry to `guides` in `site/src/config.ts` with a matching `slug`

It then appears on the Guides page, in the header menu, and in the footer.
Navigation is never written by hand.

### Colors

The palette is fixed: eight tokens at the top of `site/src/styles/global.css`,
each with a light and a dark value. Use the tokens in CSS rather than raw hex
values, and don't add new colors. Anything outside the stylesheet (the
favicon, the redirect pages, social images) copies the hex values from that
table.

| Token | Light | Role |
|---|---|---|
| `--paper` | `#faf6ee` | Page ground |
| `--ink` | `#29221b` | Text and headings |
| `--ink-muted` | `#706559` | Secondary text and labels |
| `--rule` | `#dcd1bf` | Hairlines |
| `--accent` | `#2c5654` | The one green |

### Change the images

`tools/build_images.py` regenerates every site image from the separately held
originals and records each crop and exposure decision in code. It requires
[Pillow](https://pillow.readthedocs.io/) and the path to the private source
folder:

```bash
pip3 install pillow
SSCC_SOURCE_DIR="../sscc_private/source" python3 tools/build_images.py
```

The folder name is only an example; set `SSCC_SOURCE_DIR` to wherever the
private `source` folder is stored.

The results are committed, so this only needs running when the images
themselves change. It writes to two places, because the site references images
two different ways:

- `site/public/img/` — images used by Astro templates, via the `url()` helper
- `content/img/` — images used by Markdown, which references them relative to
  the prose file so Astro optimizes them and keeps their URLs base-correct

---

## Deploying

The public GitHub repository is the deployment source. Every push to `main`
runs `.github/workflows/deploy-pages.yml`, which installs the pinned
dependencies, builds and validates the site, and publishes `site/dist/` to
GitHub Pages. A failed validation is not deployed.

### Where the site is served from

The site's permanent home is the custom domain, at the **root** of its host.
That is the default everywhere: local development, `npm run build`, and the
eventual production site all need no configuration.

GitHub project Pages is the exception. It serves from a subdirectory named
after the repository — `/senanlibrary.org/` — so every internal
link has to carry that prefix or it resolves against the organization root and
404s. Two environment variables handle this, and they are set **only** in the
deploy workflow:

| Variable | Purpose |
|---|---|
| `BASE_PATH` | The subdirectory the site is served from. Defaults to `/` |
| `SITE_URL` | The origin, used for canonical tags and the sitemap |

To build the subpath version locally, exactly as the workflow does:

```bash
cd site
BASE_PATH=/senanlibrary.org/ \
SITE_URL=https://senanlibrary.github.io npm run build
```

**When the custom domain is attached, delete the `env:` block from
`.github/workflows/deploy-pages.yml`.** A custom domain serves from the root,
and leaving those variables set would prefix every link with the repository
name. That is the only change required — no site code refers to either
address.

Internal links must go through the `url()` helper in `site/src/lib/paths.ts`
so they respect the base. Images written in Markdown should use paths relative
to the Markdown file (`../img/…`), which Astro resolves and fingerprints.
Writing a bare `/img/…` in Markdown produces a link that breaks under a
subpath, because Astro passes Markdown URLs through untouched.

### The web editor

`site/public/admin/config.yml` needs two edits before anyone can sign in:

1. `repo: OWNER/REPO` — the account and repository from step 1
2. Register a GitHub OAuth app, and either point `base_url` at your own auth
   worker or keep the hosted relay

Editors then sign in at `/admin/`. Every save is a git commit, so changes are
attributable and revertible, and the content stays plain Markdown if the
editor is ever removed.

### Domains and email

`senanlibrary.org` is the canonical address. GitHub Pages serves one
custom domain per repository, so every other domain redirects at its DNS host.

| Domain | Registrar | DNS | Role |
|---|---|---|---|
| `senanlibrary.org` | Cloudflare | Cloudflare | Served by GitHub Pages (`site/public/CNAME`) |
| `senanlibrary.com` | Cloudflare | Cloudflare | Redirect to `senanlibrary.org`, path kept |
| `senanshaibanilibrary.org` | Cloudflare | Cloudflare | Redirect to `senanlibrary.org`, path kept |
| `senanshaibanilibrary.com` | Cloudflare | Cloudflare | Redirect to `senanlibrary.org`, path kept |
| `senanshaibaniculturalcenter.org` | Automattic, to Oct 2027 | Cloudflare | Redirect to `senanlibrary.org`, path kept |
| `senanshaibaniculturalcenter.com` | Automattic, to Oct 2027 | WordPress.com | Redirect to the old `.org` |

#### Records on `senanlibrary.org`

Set these to **DNS only** (grey cloud), so GitHub can issue the TLS
certificate. A proxied record makes Cloudflare answer with error 522.

```
A     @      185.199.108.153
A     @      185.199.109.153
A     @      185.199.110.153
A     @      185.199.111.153
CNAME www    senanlibrary.github.io
```

Email Routing adds its own MX and TXT records. Leave those as Cloudflare
creates them.

#### Redirect domains

Each redirect domain is a Cloudflare zone with a placeholder record and one
redirect rule. The placeholder must be **proxied** (orange cloud), because the
rule runs at Cloudflare and nothing sits behind it.

```
A     @      192.0.2.1     proxied
A     www    192.0.2.1     proxied
```

Rules → Redirect Rules → Create rule:

- **When:** all incoming requests
- **Then:** dynamic redirect to
  `concat("https://senanlibrary.org", http.request.uri.path)`
- **Status:** 301, preserve query string

The old site published every URL on `senanshaibaniculturalcenter.org`, so that
zone's rule keeps old links, citations, and search results working.

#### Email

`contact@senanlibrary.org` is printed on the site and in every
suggested citation. Cloudflare Email Routing forwards it to a personal inbox.
Forwarding is inbound only, so replies come from the personal address unless
`contact@` is added as a *send-as* identity in Gmail through an SMTP relay.

`contact@senanshaibaniculturalcenter.org` still runs on Titan, billed through
WordPress.com. Cancelling that plan takes the mailbox with it. Before
cancelling, turn on Email Routing for the old `.org` and confirm a test message
arrives. Then delete the Titan MX, SPF, and DKIM records and keep the
registration.

#### Old addresses

Every URL the old WordPress site published still works. They appear in the
cataloging team's documentation and in search results, so they are forwarded
rather than abandoned.

The table lives in `site/src/redirects.txt` — one `from  to` pair per line.
The build turns each into a small forwarding page, because GitHub Pages serves
static files only and cannot issue a real 301 redirect. Adding a redirect
means adding a line; nothing else.

### Analytics

`site.analyticsToken` in `config.ts` is empty, so no tracking script loads at
all. Setting it to a Cloudflare Web Analytics token enables cookieless
analytics that need no consent banner. Cloudflare Web Analytics can be used
with a site hosted on GitHub Pages; traffic figures are read from the
Cloudflare dashboard.

---

## Things that will bite you

Each of these cost real time to diagnose. They are all normal behavior, not
bugs in the project.

**Astro deletes the space before an inline link.** Writing this:

```jsx
published under a
<a href="...">CC BY 4.0</a> license
```

produces `under aCC BY 4.0`. Keep the link on the same line, or write
`{' '}` before it. `npm run check` fails the build if this slips through.

**Scoped styles do not reach elements created by JavaScript.** Astro scopes
CSS with a generated attribute that only server-rendered markup carries. The
catalog rows are drawn in the browser, so their styles live in a
`<style is:global>` block with prefixed class names. If a JS-rendered element
appears unstyled, this is why.

**`getStaticPaths()` cannot see variables defined above it.** Astro lifts that
function into its own scope. Anything it needs must be declared inside it.

**A sticky element needs somewhere to travel.** In a CSS grid with
`align-items: start`, a column shrinks to its content, so a sticky child has
almost no range and appears not to stick. The guide rail sets
`align-self: stretch` for this reason.

**The dev server sometimes serves stale content** after changes to
`config.ts` or `data/catalog.json`. Restart it.

**Root-relative paths break when the site is served from a subdirectory.**
Write internal links as `url('/catalog/')`, not `href="/catalog/"`, and
Markdown images as `../img/cover.jpg`, not `/img/cover.jpg`. Raw `<img>` tags
in Markdown are passed through untouched and their files are never emitted at
all — use Markdown image syntax so Astro processes them.

**Scoped styles add specificity.** Astro scopes component CSS by adding an
attribute to every selector part, so `nav ul` becomes as strong as a class
plus an element. A plain `.nav__menu` rule can lose to it. The phone menu
writes its rules as `.nav .nav__menu` for this reason.

**Arabic is decided by dominance, not presence.** A value is typeset
right-to-left only when Arabic outweighs Latin in it. Names like
`Ghazālī/غزالي, ʿAbd al-Munʿim` are mixed, and marking the whole string as
Arabic reverses the Latin parts.

---

## About the catalog

Roughly 60% of the collection is in Arabic script, which drives two decisions.

**Typography.** Arabic is set in Noto Naskh Arabic, right-to-left, with its own
size and leading rather than being forced into the Latin face.

**Search.** Every record is indexed twice: once folded per script (hamza
seats, alef variants, ta marbuta and diacritics collapsed) and once as a
consonant skeleton that bridges the two. A reader typing `sahafah` and a
reader typing `صحافة` reach the same records. The romanization behind that
bridge is approximate, exists only in the search index, and is never
displayed or written back to Zotero.

Coverage is **890 records**, all from the Rifʿat al-Saʿīd Collection, against an
estimated 10,000+ item holding. Subject vocabulary is left exactly as
cataloged. Any future vocabulary changes should be agreed with the cataloging
team before they are added to the build script.

---

## Known limits

- **Search index size.** `/catalog/index.json` is 561 KB (137 KB gzipped) and
  grows in step with the catalog. Past roughly 5,000 records it should move to
  a prebuilt index or [Pagefind](https://pagefind.app) rather than the current
  linear scan.
- **Subject terms are not offered as filters**, because 73% of them are used
  exactly once. This should be revisited with the cataloging team as coverage
  improves.

## License

Not yet chosen. Keep the repository private until this is decided: the
descriptive catalog records are published under CC BY 4.0 on the site itself,
but the code has no license, which by default means nobody else may reuse it.
