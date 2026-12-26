# CLAUDE.md

## Project Overview

Personal academic website for Martin Le (Ph.D. Candidate @ TU Braunschweig), hosted on GitHub Pages at https://le-martin.github.io. Built on the [academicpages](https://github.com/academicpages/academicpages.github.io) Jekyll theme (a fork of Minimal Mistakes).

## Tech Stack

- **Static site generator**: Jekyll (Ruby-based), deployed via GitHub Pages
- **Theme**: academicpages (based on Minimal Mistakes)
- **CSS**: Sass/SCSS (`_sass/` directory), compiled with Jekyll
- **JS**: jQuery + plugins, bundled via uglify-js (`npm run build:js`)
- **Learn German app**: Expo/React Native for Web SPA, pre-built and served as static files under `/learn-german/`
- **CI/CD**: GitHub Actions (`.github/workflows/jekyll.yml`) — builds and deploys on push to `master`; `check.yml` checks every pull request

## Repository Structure

```
_config.yml          # Main Jekyll configuration (site settings, author info, plugins)
_config_docker.yml   # Docker override (port binding)
_data/               # YAML/JSON data files (navigation, authors, CV)
_includes/           # Reusable HTML partials (header, footer, sidebar, etc.)
_layouts/            # Page layout templates (default, single, archive, talk, cv)
_pages/              # Theme pages: about.md (/phd/), cv.md (/phd/cv/), portfolio-landing.md (/portfolio/), learned.html (/learned/), wifi-speed.html (/wifi-speed/, standalone research explainer with its own CSS/JS), dresden.html, 404.md
_plugins/            # Custom Jekyll plugins (Ruby 3 compatibility)
_sass/               # Sass stylesheets
assets/              # Static assets (JS, CSS, images, fonts)
images/              # Site images (profile photo, etc.)
learn-german/        # Expo React Native web app (pre-built SPA)
  _expo/static/      # Expo static assets (JS bundles, etc.)
  index.html         # SPA entry point
  404.html           # SPA fallback for client-side routing
docs/DESIGN.md       # Design guide: colours, type, layout, tone (not published)
scripts/             # Utility scripts (CV markdown-to-JSON converter)
markdown_generator/  # Helper scripts for generating markdown files
stock-correlation.disabled/ # Stock & ETF correlation checker (disabled; excluded from the build)
restaurant/          # Sura Korean restaurant site (standalone HTML/CSS/JS, own permalinks)
ausflug-oberlausitz/ # Day-trip travel guide Dresden Mitte → Bautzen → Löbau → Zittau (standalone HTML/CSS/JS + Leaflet; EN/KO in js/i18n.js, check with node tools/check-i18n.js)
ausflug-leipzig/     # Day-trip travel guide Dresden → Leipzig (same structure, no fixed date: plan applies to "today")
ausflug-prag/        # Day-trip travel guide Dresden → Prague (same structure; past trip on Fri 2026-10-09, archived: `body.is-archived` hides live travel features, `archive` texts in i18n.js)
markdown_generator/  # Jupyter notebooks for TSV → markdown conversion (talks, publications)
bin/                 # Bundler binstubs
```

## Key Configuration

- **`_config.yml`**: Central config — site metadata, author info, collection defaults, plugin list, permalink structure (`/phd/:categories/:title/`)
- **`_data/navigation.yml`**: Header navigation links (most are currently commented out)
- **`_data/learning.yml`**: Courses in progress, shown under "Currently learning" on `/learned/`. Update `progress` and `updated` when the owner reports progress; only write what they said
- **`_data/learned.yml`**: Entries of the "Things I learned" page (`/learned/`), shown in file order: add new ones at the top. `learned` is the owner's own takeaway: never invent it, leave it out if not given
- **Collections**: Posts, publications, talks, teaching (some collections are commented out in `_config.yml`)
- **Plugins**: jekyll-feed, jekyll-sitemap, jekyll-redirect-from, jemoji

## Development

### Local Setup (Docker — recommended)

```bash
docker-compose up
# Site available at http://localhost:4000
```

### Local Setup (Native Ruby)

```bash
bundle install
bundle exec jekyll serve -l -H localhost -o
# Site available at http://localhost:4000 (-o opens it in the browser)
```

### JavaScript Build

```bash
npm install
npm run build:js   # Minifies JS into assets/js/main.min.js
```

### Important Notes

- Changes to `_config.yml` require restarting the Jekyll server
- The `learn-german/` app is a pre-built Expo SPA — its source is maintained separately. The `_expo/` directory is copied into `_site/` during CI build
- The `404.html` at root serves as the SPA routing fallback for GitHub Pages

## Content Conventions

The theme's sample posts, publications, talks, teaching pages and demo pages were removed (2026-11). Publications and talks are listed by hand in `_pages/about.md`. There is no blog and no RSS feed (`jekyll-feed` is off, `atom_feed.hide: true`).

### SEO and sharing

- Every theme page should set `description` in its front matter (used for the meta description and link previews); `site.description` is the fallback.
- `seo_title` overrides the browser-tab/search title when the visible heading (`title`) is a sentence, e.g. the portfolio.
- `images/og-card.png` (1200×630, `og_image` in `_config.yml`) is the link-preview image; the start page `index.html` sets its own Open Graph tags.
- MathJax is only loaded on pages with `math: true`.
- Repo-only files (CLAUDE.md, README.md, docs, scripts, bin, the trip apps' `tools/`) are listed in `exclude` so they are not published; add new tooling there too.

### Speed

- Goal: the main pages show their text within 1 second on a phone with 4G.
- Font Awesome is served as two small fonts holding only the icons the templates use (`scripts/subset_icons.py`, output in `_sass/layout/_icons.scss`). Other icons still work but make the browser load the full fonts, so rerun the script after adding icons.
- Save pictures at the size they are shown (at most about 2100px wide) as WebP.

### CV download

`files/Martin_Le_CV.pdf` is the public web version of the CV, linked from the CV page and the portfolio. It must not contain the personal email; replace the file when the owner sends a new web version.

### Pages

Static pages live in `_pages/` — disable a page by appending `.disabled` to the filename.

## CI/CD Pipeline

### Deploy (`jekyll.yml`)
Triggers on push to `master`:
1. Sets up Ruby 3.1 with bundler cache
2. Builds Jekyll site (`bundle exec jekyll build`)
3. Copies `learn-german/_expo/` into the build output
4. Deploys to GitHub Pages

### Check (`check.yml`)
Runs on every pull request to `master` and publishes nothing: builds the site the same way, runs the trip apps' checks and `.claude/skills/verify/check-site.js`, and keeps the screenshots for 7 days. If you change the build steps in `jekyll.yml`, change them here too.

## Conventions for AI Assistants

- **Default branch**: `master` (not `main`)
- **Commit style**: Use conventional commit prefixes — `feat:`, `fix:`, `chore:`, `docs:` — followed by a concise description. Include scope in parentheses when relevant, e.g., `fix(learn-german): ...`
- **Disabled features**: Append `.disabled` to filenames in `_pages/` or rename directories with a `.disabled` suffix (e.g., `some-page.md.disabled`). `stock-correlation.disabled/` is disabled (listed in `exclude` in `_config.yml` so Jekyll does not copy it)
- **No tests**: There is no test suite for the Jekyll site. Before shipping a change, use the `verify` skill (`.claude/skills/verify/`): it builds the site and checks every page in a browser
- **Design**: Read `docs/DESIGN.md` before adding or restyling a page or writing site text, and update it when the design changes on purpose
- **No linter/formatter**: No configured linting or formatting tools
- **Sensitive data**: Do not commit personal email, API keys, or tracking IDs. These fields are intentionally left blank in `_config.yml`
- **learn-german app**: Treat as a pre-built artifact. Do not modify generated files in `learn-german/_expo/`; source changes are made externally. To disable it, rename to `learn-german.disabled/` and remove its build wiring (the `_expo` copy step in `jekyll.yml`, the `_config.yml` include, and the `/learn-german` SPA redirect in `404.html`)
- **mathe-5 app**: Taken offline on 28.11.2026 (tutoring ended). The source remains in the private repository `mathe-nachhilfe-app`; its build would write into `mathe-5/` again if it is ever revived
- **Git ignores**: `.claude/` (except `.claude/skills/`), `node_modules/`, `_site/`, `Gemfile.lock`, `.sass-cache/` are all gitignored
- **Auxiliary projects**: `restaurant/`, `ausflug-oberlausitz/`, `ausflug-leipzig/`, and `ausflug-prag/` are standalone sub-apps with their own HTML/CSS/JS — they are not processed by Jekyll's templating engine. `restaurant/` declares explicit permalinks (`/restaurant/`, `/restaurant/datenschutz/`, `/restaurant/impressum/`) in the front matter of its `.html` pages (they must stay `.html`: in a `.md` file Kramdown escapes the `<!DOCTYPE>` into visible text). All trip content of `ausflug-oberlausitz/` (times, opening hours, connections) lives in `ausflug-oberlausitz/js/data.js`; see its README
- **Trip apps (`ausflug-leipzig/`, `ausflug-prag/`)**: share an identical, data-driven `js/app.js` (areas, map lines, connection order and meeting point come from `js/data.js`) — keep the two copies in sync when changing it. `date: null` means the example schedule applies to the current day (Leipzig); a date string (Prag: `TRIP_DATE`) pins countdowns, travel mode and weather to that day; seasonal opening hours are computed from the current month inside `data.js`. Travel times are example times. Optional `planList` in `data.js` (`[{key, label, note?, conn?, meetSub?}]`, labels are UI keys) shows a plan switcher above the timeline; `conn` overrides `connOrder` for that plan (Prag has `main` and `spaet`). After editing `data.js` or `i18n.js`, run `node tools/check-i18n.js` inside the app folder
- **Ruby 3 compatibility**: `_plugins/ruby_3_compatibility.rb` provides shims for Jekyll on Ruby 3.x
