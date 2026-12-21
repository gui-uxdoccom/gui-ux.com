# Website audit and fix plan, 16 December 2026

Checklist used: WordStream "Master Website Audit Checklist".
Nothing on the site was changed by this audit.

**Progress, 16 December 2026**

- Live (v2.2.0): 2.1, 2.2, 2.3, 2.5, 2.6, 2.7, 0.1, 0.2, 0.3, 1.1, 1.2, 1.7, 1.9, 1.10, 1.11, 2.4, the Home to DT link, Hotjar removed, and the cookie banner with PostHog waiting for consent (1.3).
- Live in Tag Manager (version 17): Google Analytics sends nothing until a visitor accepts statistics cookies. Checked on the live site for accept and decline. Expect lower Google Analytics numbers from this date.
- Ready locally, not released: "Privacy" links in both footers. They go out with the /privacy/ page, or they would lead to a 404.
- Waiting: 1.4, 1.5, 1.6. The server has its own `.htaccess`; its rules must be added to `server/htaccess.txt` first. The 404 page is uploaded but not used until then.
- Open: 1.8 (host), the privacy page, the blog's own Hotjar script (in WordPress), and GoDaddy's own visitor cookies (`_tccl_*`, `_scc_session`), which are set before consent.


| Short name | What it is | State |
|---|---|---|
| Home | gui-ux.com/ | Live. **Frozen**: findings go to the new homepage (Phase 4) |
| DT | gui-ux.com/digital-transformation/ | Live |
| AI | /prototype-ai/ with the copy in src/pages/ai-transformation/ | Local draft, not deployed |
| Prototype A | /prototype-a/ | Local only, replaced by DT. Not scored |
| Blog | blog.gui-ux.com | WordPress, not in this repo. Light check only |

How it was checked: source code, live pages at 1440 px and 390 px wide, axe accessibility scan, keyboard walk-through, Lighthouse, link and header checks, and 90 days of PostHog data.

---

## 1. Plan

Effort: S = one small change, M = several files or some testing, L = a project.

### Phase 0: wrong on the live site now

| # | Fix | Where | Effort |
|---|---|---|---|
| 0.1 | Live DT says "**three**" AI tools (3 places). The corrected "two" is in the working copy but not published. Commit and deploy `copy.ts`. | DT | S |
| 0.2 | The DT opening says "For **twenty years** I have led digital change inside large institutions **in the Gulf**". The same page says "in the Gulf since 2012". The search description has the same problem: the three employers it names cover 2016 to today. Reword in the Google Doc, then sync. | DT copy, `<head>` | S |
| 0.3 | `llms.txt` says you "**led a 42-person studio**" at Etisalat. The agreed fact is that you ran its operations. It also lists Spanish and Italian as languages (DT says you are learning them) and omits Cambridge 2026. | `public/llms.txt` | S |

### Phase 1: measurement, server and privacy

| # | Fix | Evidence | Effort |
|---|---|---|---|
| 1.1 | **Remove the PostHog tag from Google Tag Manager.** The site code already loads PostHog. | Nearly every visit logs two pageviews, from two SDK versions. Expect reported pageviews to fall by about half; add a PostHog annotation that day. | S |
| 1.2 | **Repair `section_viewed`.** `initAnalytics()` looks for sections before React has drawn them, so it finds none. | Zero events recorded in 90 days. | S |
| 1.3 | **Settle consent.** Cookiebot loads but showed no banner in the test, and PostHog set its cookie without consent. Hotjar and PostHog session recording both run. The main site has no privacy page. | Suggested: drop Hotjar, make PostHog wait for consent, add a short privacy page, fix the Cookiebot setup. Get legal advice on which rules apply. | M |
| 1.4 | **Redirect www to gui-ux.com** (301). | www serves a full second copy (200). Canonical tags limit the search damage, but 13 pageviews were logged there since 7 October. | S |
| 1.5 | **Cache headers**: one year for `/assets/` (file names are hashed), short for HTML. | No `Cache-Control` header today. Lighthouse estimates about 550 KB saved per repeat visit. | S |
| 1.6 | **Real 404 page** with links to the main pages, and a 301 from the old `/portfolio.html`. | The 404 today is a blank page with 13 bytes of text. | S |
| 1.7 | **Favicon and touch icon.** | `/favicon.ico` is a 404; no icon is declared. | S |
| 1.8 | **Ask the host about its bot check.** "Please wait while your request is being verified…" replaced the homepage once during testing. | Seen once, probably set off by test traffic; 0 of 6 later fresh visits got it. It seems to answer 200 for any address, so a crawler could index it. 19 earlier visits show gui-ux.com as their own referrer, which would fit real visitors meeting it, but does not prove it. | S |
| 1.9 | Sitemap: remove the blog (it has its own) and correct the dates. | Home says 31 July; the site was rebuilt in October. | S |
| 1.10 | Remove the `kimi-plugin-inspect-react` plugin from production builds. | It writes source file paths into the public HTML: 563 on Home, 1,224 on DT. | S |
| 1.11 | Housekeeping: update `react-router` and `zod` (4 high-severity advisories, low exposure on a static site); delete unused `components/ui` files (the visible lint errors are there). | `npm audit`, `eslint` | S |

**Before 1.4 to 1.6:** these need an `.htaccess` file. The host already redirects http to https, so one may exist on the server. Read it over FTP first; a deploy could overwrite it.

### Phase 2: /digital-transformation/

| # | Fix | Evidence | Effort |
|---|---|---|---|
| 2.1 | **Stop the number scenes causing layout shift** on desktop. Use CSS `position: sticky`, or GSAP `pinType: 'transform'`. | Each of the three pinned scenes registers a shift of about 1.0. Google's "good" limit is 0.1. Real visitors: 0.335 (only 11 readings, 3 people). | M |
| 2.2 | **Show the main content sooner.** Draw the solid and outline "AI." as one element, shorten the yellow intro, and keep the prerendered HTML instead of clearing it. | Largest paint is logged at about 4.5 s, when the outline "AI." first appears. Lighthouse mobile: 11.8 s, score 48. | M |
| 2.3 | **Connect the page to the rest of the site.** Make the name in the header link to `/`, and add footer links to Home, Blog and, later, AI. | DT has no link to any other page of yours, and nothing on Home or the blog's front page links to DT. | S |
| 2.4 | Shorten the search description to about 155 characters (now 164), together with 0.2. | Google may cut it. | S |
| 2.5 | Serve photos as WebP/AVIF in two sizes. | 1,400 px files fill a 370 px slot on phones; about 108 KB saved. | S |
| 2.6 | Raise tap targets from 44 to 48 px, and set short labels to 1.5 line height. | Checklist asks for 46 px and 1.5. | S |
| 2.7 | Add a "Skip to content" link. | Nine links come before the content. | S |

### Phase 3: launch gate for /ai-transformation/

The draft passes the axe scan, has no sideways scroll, and has a clear headline and one CTA. Before it goes live:

- Own `index.html` with title, description, canonical, share image and structured data. Shorten the draft title (64 characters) and description (175).
- Add to `pages.json`, `sitemap.xml` and `llms.txt`.
- Link to Home and DT, and back from DT.
- Put "AI transformation" in an H2 or the opening line. The H1 "Most executives buy AI. I build it." does not contain it.
- Add the missing sections (lessons, background) and real images with alt text. The draft has none.
- Recheck the opening: "I run digital platforms at the Public Investment Fund… Here are three of them" can read as if Editor Flow belongs to PIF.
- Targets: mobile LCP under 2.5 s, CLS under 0.1, animation paused when off screen.
- Delete `prototype-a/` and `prototype-ai/` when the real page ships.

### Phase 4: requirements for the new homepage

Nothing here touches the current one.

**Content**
- Link to DT, AI and Blog in the main menu. Use the same header, footer, fonts and colors on every page. Today Home and DT look like two different brands.
- Say what you do in the H1. "Translating complex technology into seamless experiences" could be any firm, and has no search term in it.
- Use real images. Home has none; `src/images/` already holds usable originals.
- Correct: "I led UX and operations" at Etisalat, languages, Cambridge 2026, CoreCase with no year, British spellings (digitised, human-centred).
- "Hire me on Toptal" conflicts with your rule of never saying you are for hire.
- Host the two case-study PDFs on your own domain instead of Dropbox.
- Title under 60 characters (now 64), description under 160 (now 181).

**Accessibility**
- Body text at least 16 px. Nearly all of Home's is 13 to 15 px.
- Tap targets at least 46 px: logo 28, LinkedIn and Toptal 32, menu button 44.
- Moving content needs a pause control and must stop under "reduce motion". The footer banner keeps running today, although the CSS tries to stop it.
- Mobile menu: Escape should close it and keyboard focus should stay inside. Neither works today.
- Experience rows must tell screen readers whether they are open (`aria-expanded`).
- Keep the visitor's normal mouse pointer visible.

**Speed**
- Self-host fonts. Load the 3D scene only on capable screens, after the text. Real-visitor LCP is 4.2 s on desktop and 3.9 s on mobile; the target is 2.5 s.

### Phase 5: blog (in WordPress)

- Allow pinch-zoom: the theme sets `maximum-scale=1`.
- Add a menu or footer link to gui-ux.com. The front page has none.
- Replace the title "Stories - Sharing is caring" and the description "Sharing is caring". Add an H1 to the front page.
- Change the author name from "admin".
- Fix the post title "would you invest **on** it?" to "**in** it".
- Compress images (about 760 KB saved on mobile).
- Newest post is from April 2026.

---

## 2. Scorecard

✅ pass, ⚠️ partly, ❌ fail, – does not apply, ? could not check.
Desktop and mobile scored the same unless noted.

### Light site
| Check | Home | DT |
|---|---|---|
| Industry and offering immediately clear | ⚠️ | ✅ |
| Main navigation is intuitive | ✅ | ✅ |
| CTA on every page | ✅ | ✅ |
| Key info easy to find | ✅ | ✅ |
| Proper meta data | ⚠️ too long | ⚠️ description long |
| Clearly titled and organized | ✅ | ✅ |
| Info and photos accurate, up to date | ❌ | ❌ 0.1, 0.2 |
| Inclusive and diverse | ✅ | ✅ |
| Spelling and grammar | ⚠️ | ✅ |
| Design and brand consistent across the site | ❌ | ❌ |
| Pages linked to each other | ❌ | ❌ |
| Popups and chat | – | – |
| Copy readable, friendly, clear | ✅ | ✅ |
| Footer links work, social icons | ⚠️ text links | ⚠️ LinkedIn only |

### SEO content
| Check | Home | DT |
|---|---|---|
| Keyword in H1 | ❌ | ✅ |
| Meta title | ⚠️ 64 chars | ✅ 59 |
| Meta description | ⚠️ 181 chars | ⚠️ 164 |
| H2s, H3s, lists | ✅ | ✅ |
| Keyword in H2s | ❌ | ⚠️ one of six |
| Images break up text | ❌ none | ✅ |
| Keyword in image names and alt text | – | ✅ |
| Images compressed and sized | – | ⚠️ mobile |
| Accurate, up to date | ❌ | ❌ |
| Has backlinks | ❌ Ahrefs rating 0 | ❌ |
| No broken links | ✅ Toptal refuses automated checks | ✅ |
| Linked from relevant pages | ❌ | ❌ |

### Accessibility
| Check | Home | DT |
|---|---|---|
| HTML tags for headings and lists | ✅ | ✅ |
| Body text 16 px or more | ❌ | ✅ |
| Text contrast 4.5:1 | ✅ only the decorative footer banner fails | ✅ |
| Bold and link contrast 3:1 | ✅ | ✅ |
| Line spacing 1.5 | ✅ | ⚠️ short labels |
| Clear link text | ✅ | ✅ |
| Text can be resized (320 px reflow) | ✅ | ✅ |
| Alt text | – | ✅ |
| Subtitles and transcripts | – | – |
| Can pause moving content | ❌ | ✅ stops by itself |
| Images of text have a text version | – | ✅ |
| Keyboard navigation | ⚠️ mobile menu | ✅ |
| Descriptive page titles | ✅ | ✅ |
| Same menu order throughout | ❌ | ❌ |
| No time limits | ✅ | ✅ |

### Design and UX
| Check | Home | DT |
|---|---|---|
| Menu has all important pages | ❌ no DT | ❌ own sections only |
| Menu identical across pages | ❌ | ❌ |
| Literal labels | ⚠️ "Stories" = blog | ✅ |
| Mobile menu 46 px | ❌ 44 | ❌ 44 |
| Logo links to homepage | ⚠️ scrolls to top | ❌ scrolls to top |
| Critical actions free of barriers | ⚠️ email app needed | ⚠️ same |
| Repetitive actions effortless | ✅ | ✅ |
| Form checks (3) | – | – |
| Two type families or fewer | ✅ | ✅ but 4 across the site |
| Legible fonts | ⚠️ small | ✅ |
| Consistent styles and sizes | ✅ | ✅ |
| Main action clear | ⚠️ two CTAs | ✅ |
| Industry and service clear | ⚠️ | ✅ |
| Brand and messaging consistent | ❌ | ❌ |

### Technical SEO (whole site)
| Check | Result |
|---|---|
| Pages indexed as intended | ? needs your Search Console |
| http, https, www redirect to one | ❌ www does not |
| Broken links removed or redirected | ❌ `/portfolio.html` |
| Duplicate content resolved | ⚠️ canonical only |
| Sitemap: only relevant pages | ⚠️ includes blog |
| Sitemap: location in robots.txt | ✅ |
| Sitemap: submitted | ? verification file is live |
| Sitemap: format, guidelines | ✅ / ⚠️ old dates |
| robots.txt: blocks what should not be crawled | ✅ nothing to block |
| robots.txt: name, single, UTF-8, sitemap line | ✅ |
| Core Web Vitals | ❌ LCP on Home and desktop DT; CLS on desktop DT |
| Mobile friendly | ✅ no sideways scroll |
| Page speed | ❌ |

Lighthouse (lab, no graphics card):

| | Mobile speed | Desktop speed | Accessibility | SEO |
|---|---|---|---|---|
| Home | 32* | 44* | 95 | 100 |
| DT | 48 | 96 | 100 | 100 |
| Blog | 90 | 92 | 90 | 92 |

\* The 3D scene makes these look worse than a real device would. Use the real-visitor times above.

### CRO
| Check | Home | DT |
|---|---|---|
| Prominent CTA, above the fold | ✅ | ✅ |
| Looks like a button, stands out | ⚠️ contact is the quieter one | ✅ |
| Size and font size | ⚠️ 13 px capitals | ✅ |
| White space and cues | ✅ | ✅ |
| CTA copy clear | ✅ | ✅ |
| Clear, conversational, not salesy | ✅ | ✅ |
| Communicates value and trust | ⚠️ no images or testimonials | ✅ |
| Uncluttered, appealing | ✅ | ✅ |
| Landing page: indexed as intended | ? | ? |
| Landing page: only one CTA | ❌ | ✅ |
| Landing page: matches preceding ad | – | – |
| Forms (6), gated content, popups | – | – |
| Important pages SEO optimized | ❌ | ⚠️ |

---

## 3. Limits of this audit

- Search Console was not available, so indexing and rankings are unknown.
- Traffic is small: about 150 pageviews of Home since 7 October, and 4 contact clicks from 3 people. Use it for direction, not proof.
- The audit's own browser added 13 pageviews, 14 page leaves and 33 scroll events to PostHog on 16 December, 11:44 to 11:50 Riyadh time (visitor ID `01a27e06-6ff5-7a1f-b529-933748cab8b5`). The visitor figures here exclude them.
