# Changelog

All notable changes to gui-ux.com are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the project uses [Semantic Versioning](https://semver.org/).

## [2.5.5] - 2026-12-29

### Changed
- Homepage: the Dubai Smart Gate project links to its blog post instead of the PDF
- `/digital-transformation/`: the "Fail fast" habit links to the Smart Gate blog post

## [2.5.4] - 2026-12-28

### Fixed
- Search descriptions for the homepage and `/advisory/`: the 20+ years cover the whole career in digital, not the Gulf alone
- `llms.txt`: the advisory paragraph matches the pages

## [2.5.3] - 2026-12-28

### Changed
- Advisory wording on the homepage, `/advisory/`, `/digital-transformation/` and `/ai-transformation/`: the answer on advisory work now lists UX and design reviews and no longer names the current role
- Search descriptions for the homepage and `/advisory/`
- `llms.txt`: advisory reviews include design

## [2.5.2] - 2026-12-27

### Fixed
- `/digital-transformation/`: the Smart Gate model was tested with people, not passengers

## [2.5.1] - 2026-12-27

### Changed
- Homepage: the "AI stuff" card points to the newest post, on how an AI assistant failed first and what fixed it

## [2.5.0] - 2026-12-20

### Added
- `/advisory/`: what an advisory engagement covers, who it helps and how it works, linked
  from the homepage menu and every page's footer except `/privacy/`
- Questions and answers on the homepage, `/digital-transformation/`, `/ai-transformation/`
  and `/advisory/`, with matching structured data
- Structured data about Guil: image, description, occupation, education and languages
- `llms.txt`: availability and the advisory page; linked from the page footers

### Changed
- New search titles on the homepage, `/digital-transformation/` and `/ai-transformation/`,
  and a new homepage search description
- Main headings carry their full text in the HTML instead of in a label only
- `/ai-transformation/`: the Caramelo chapter says how the assistant works underneath

## [2.4.2] - 2026-12-20

### Changed
- `/ai-transformation/`: the Caramelo chapter says the chat meant nothing new to learn, and that getting people to come back took longer, which leads into the blog post link

## [2.4.1] - 2026-12-20

### Added
- `/ai-transformation/`: the Caramelo chapter links to the blog post on how it failed first and what fixed it

## [2.4.0] - 2026-12-17

### Added
- `/privacy/`: what the site records, which cookies it sets and how to have data deleted,
  linked from every footer
- Homepage: the 2026 General Management Program under education

### Changed
- Homepage: the name is part of the main heading, and all eight job descriptions are in
  the page's HTML instead of being added when a row opens
- Homepage: new search title, "Guilherme (Guil) Rodrigues — Digital & AI Transformation"
- Homepage: fonts come from this site, not from Google, and the 3D scene starts after the text
- Homepage: Etisalat Design Studio text says "ran the operations"; American spelling

### Fixed
- Homepage went blank in browsers without WebGL; now only the 3D scene is left out
- Headings keep the spaces between their words when a search engine or AI tool reads them

## [2.3.1] - 2026-12-16

### Added
- Homepage: menu link to `/ai-transformation/` (phones, and screens from 1280 px)

### Changed
- Homepage: shorter search description
- The structured data about Guil is the same on all three pages

### Removed
- Homepage: an outdated profile link in the footer

## [2.3.0] - 2026-12-16

### Added
- `/ai-transformation/`: one field of particles (three.js) that reshapes per chapter, with
  three tools, lessons, background and a "Pause motion" button
- Site name for search engines on every page, and breadcrumbs on the standalone pages
- `llms.txt` lists the standalone pages

### Changed
- New sharing image for `/digital-transformation/`, in the style of the live page, and a
  link from it to `/ai-transformation/`

### Removed
- The two design prototypes

## [2.2.0] - 2026-12-16

### Added
- `/digital-transformation/`: links to the homepage and blog, and a "Skip to content" link
- `scripts/page-images.mjs` makes WebP pictures in two sizes from a page's originals

### Changed
- `/digital-transformation/` keeps its prerendered HTML instead of redrawing it, and
  its opening is CSS, so it plays once and does not wait for the script
- Number scenes hold with `position: sticky` instead of GSAP pins (no layout shift)
- Larger tap targets and looser small text
- "Before that" now covers the early years in Brazil, TOTVS and HP

## [2.1.0] - 2026-12-16

### Added
- "Digital transformation" in the homepage menu
- Favicon, touch icon and a 404 page
- `server/htaccess.txt`, not deployed yet: www and the old `/portfolio.html` redirect to the site,
  `/assets/` is cached for a year, pages are always checked for a newer version.
  The deploy refuses to overwrite an `.htaccess` that is not ours

### Changed
- PostHog stores nothing on the device and records no session until the visitor
  accepts statistics cookies
- `/digital-transformation/` and `llms.txt`: corrected career facts
- Sitemap lists only this site's pages; dependencies updated

### Fixed
- `section_viewed` events, which were never sent

### Removed
- Unused UI components, and source file paths in the public HTML

## [2.0.0] - 2026-10-07

A full rebuild of the site on a new platform.

### Added
- New single-page site built with React 19, TypeScript, Vite and Tailwind CSS
- Sections: Hero, About, Experience, Projects, Blog and Footer
- Interactive 3D hero canvas (three.js), smooth scrolling (Lenis), scroll
  reveal animations, magnetic buttons and a custom cursor
- Motion respects the visitor's "reduce motion" setting
- Build-time prerender, so search engines, LLM agents and link previews get
  the full page HTML instead of an empty shell
- OpenGraph and Twitter cards with a social preview image (`og-card.png`)
- Structured data (JSON-LD) for search engines and LLMs
- PostHog analytics (EU host): page views, section views, scroll depth,
  outbound clicks and contact intent; skipped on localhost
- `CHANGELOG.md` and project versioning

### Changed
- Deploy workflow now installs, builds and prerenders the site, checks the
  output, and uploads only `dist/` to the FTP server
- Source code lives in `src/`; static files (`robots.txt`, `sitemap.xml`,
  `llms.txt`, Google Search Console verification) live in `public/`
- Contact is by `mailto:contact@gui-ux.com` links

### Removed
- Legacy static site: old `index.html`, `portfolio.html`, SuperBox plugin
  and its images
- Legacy prototypes: camelride, edirham-app and fly01
- Server-side email sending (`sendemail`)

## [1.0.0] - 2026-02-05

The original static site, uploaded as-is to the FTP server.

### Added
- Static HTML site with portfolio page and prototypes
- `robots.txt`, `llms.txt` and `sitemap.xml` for SEO
- `sendemail` contact form
- GitHub Actions FTP deploy on push to `main`

[2.0.0]: https://github.com/gui-uxdoccom/gui-ux.com/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/gui-uxdoccom/gui-ux.com/releases/tag/v1.0.0
