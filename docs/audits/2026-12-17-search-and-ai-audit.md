# Search and AI visibility audit, 17 December 2026

Covers gui-ux.com, blog.gui-ux.com and editor-flow.com, plus a light check of dangerglobe.com.
Follows the 16 December website audit and does not repeat its accessibility and design findings.
Nothing on any site was changed.

Effort: S = one small change, M = several files or some writing, L = a project.

---

## 1. Fix first

| # | Site | What is wrong | Fix | Effort |
|---|---|---|---|---|
| 1 | Editor Flow | The whole site is closed to search and AI. `robots.txt` says `Disallow: /` for everyone except social preview bots, and all 32 pages checked carry `noindex, nofollow`. | If the product is launched: allow crawling, remove `noindex` from everything except the 404 page, add a sitemap (`/sitemap.xml` is a 404 today) and name it in `robots.txt`. Change both at once: a blocked crawler never sees that `noindex` was removed. | S |
| 2 | /digital-transformation/ | Headings lose their spaces when a machine reads them: "Asovereignfund'sdigitalpresence,runasaproduct", "payit:astart-upinsidetheUAE'slargestbank". The H1 comes out as "Digitaltransformation,withorwithout", without "AI". Three common text extractors (trafilatura, html2text, BeautifulSoup) all get this. The correct wording is in `aria-label`, which they ignore. | Put a real space between the word spans, and put "AI." inside the H1. The design does not change. | S |
| 3 | /ai-transformation/ | Same fault, smaller: "Most executivesbuy AI.I build it." | Same fix. | S |
| 4 | Blog | None of the 21 pages crawled links to gui-ux.com. The blog's structured data describes a separate person called "Guil", with no link to the Guilherme Rodrigues on gui-ux.com. | Add gui-ux.com to the menu and author bio. In the WordPress profile, set the display name to "Guil Rodrigues" and the website to https://gui-ux.com/. In Yoast, set the site to represent that person. | S |
| 5 | gui-ux.com | www.gui-ux.com still serves a full second copy. | Already planned (16 December, 1.4). Waiting for the server's `.htaccess`. | S |

---

## 2. Facts that disagree between sites

AI answers are built by comparing sources. When one was asked who Guil is, it reported his job title as "unresolved".

| Fact | Where it differs | Use everywhere |
|---|---|---|
| Job title | gui-ux.com: "Senior VP". Blog, TheOrg and the Inc. Arabia summit page: "Head of". | One line. If both are true: "Senior Vice President, Head of Digital Experiences & Platforms". |
| City | The blog's `llms.txt` says he is based in Dubai, four times. Everything else says Riyadh. | Riyadh |
| Etisalat role | editor-flow.com/about and the homepage: "Led UX and operations". /digital-transformation/: ran the operations. | Ran operations. The homepage fix waits for the new homepage. |
| Career start | Blog About page: "It all started at HP". /digital-transformation/: web trainee in 2004. | 2004, web trainee |
| AI and the blog | Blog `llms.txt`: "No AI-generated content". About page: "Even with some AI help". | Remove the claim from `llms.txt`. |
| Name | "Guil", "Guilherme", "Guilherme Rodrigues", "Guil Rodrigues" | "Guil Rodrigues" in titles and bylines, with "Guilherme (Guil) Rodrigues" once per page. The full name is very common; the short one can be won. |

---

## 3. Page by page

### gui-ux.com/ (frozen: for the new homepage)

- Seven of the eight job descriptions are missing from the page a crawler receives. They are only added when a visitor opens the row. Put all the text in the HTML and hide it with CSS.
- The H1 has no name, role or topic. Suggested: "Guil Rodrigues leads digital and AI transformation in the Gulf".
- Two headings lose spaces at line breaks: "designerdrawn", "make itreal".
- No images, so nothing can appear in image search and there is no portrait to tie to the name.
- The Smart Gate and Gas Station case studies are Dropbox PDFs. Make them pages here; search credit now goes to Dropbox.
- Each project should link to its section on /digital-transformation/.
- Mobile speed 36, largest element at 6.6 s. The other two pages are at 2.1 to 2.2 s. The 3D scene is the likely cause.
- Suggested title: "Guil Rodrigues | Digital and AI transformation, Riyadh".

### gui-ux.com/digital-transformation/

- The strongest page: real numbers, named employers, dates, described images.
- Headings are witty but hide the subject. After fix 2, work in names people search for: "payit by First Abu Dhabi Bank: a start-up inside the UAE's largest bank".
- The numbers have no source a reader can check. Link what is public: the app store page, the payit site, coverage of the Smart Gate.
- Link each story to a longer article once it exists (section 4).

### gui-ux.com/ai-transformation/

- One day old, so it may not be indexed yet. Request indexing in Search Console.
- Its best material is rare and quotable: 80% team adoption, $3 to $5 a month, no training program. State each in one complete sentence that makes sense on its own.
- "AI transformation" appears in only one heading, near the end. Add it to the opening paragraph.
- It links to editor-flow.com, which search engines cannot open until fix 1 is done.

### gui-ux.com, whole site

- `/privacy/` is still a 404. Do not release the local footer links before that page.
- The structured data is sound. Add a portrait (`image`) to the Person entry.
- `robots.txt`, sitemap and `llms.txt` are fine. Seven crawler names (Google, Bing, OpenAI, Anthropic, Perplexity) all got a normal response.

### blog.gui-ux.com

| Item | Now | Change to |
|---|---|---|
| Front page title | Stories - Sharing is caring | Stories by Guil Rodrigues: AI, design and the Globe of Death |
| Front page description | Sharing is caring | Honest notes on AI at work, design leadership and riding the Globe of Death, by Guil Rodrigues, a digital leader in Riyadh. |
| Front page H1 | none | Stories by Guil Rodrigues |
| About page title | About - Stories | About Guil Rodrigues |
| Post titles | end in "- Stories" | end in "\| Guil Rodrigues" |
| Descriptions missing | About, 4 of the 7 posts, all category pages | One sentence each with the post's main point |
| Author address | /author/admin/ | /author/guil-rodrigues/ |
| Post title | would you invest on it? | would you invest in it? Keep the address. |
| Images with no description | 16 across the seven posts | Describe what is shown |

- No post links to the main site. Add two or three links in each, to related posts and to gui-ux.com.
- The last new post is from February 2026.
- Posts are mostly opinion. They read well, but there is little in them to quote. Section 4 covers what to add.
- `llms.txt` is out of date: wrong city, and it stops at February.

### editor-flow.com (after fix 1)

- The best-built of the sites: clear titles, one topic per feature page, honest "What it doesn't do" sections, English and Arabic versions linked correctly.
- Remove nothing, but expect no FAQ display in Google from the FAQ markup. Google retired that feature in May 2026.
- /features/ has 7 images with no description.
- Desktop layout shift is 0.127; the limit is 0.1.
- Missing: comparison pages and guides. Searches for AI press release tools return PR Newswire, Meltwater, Copy.ai and "best of" lists. Editor Flow appears in none.
- Missing: any outside mention. Start with Product Hunt, a software directory such as G2, and the authors of the "best AI press release" lists.

### dangerglobe.com (light check)

- In good shape: open to crawlers, descriptions on the main pages, a FAQ, posts about Saudi Arabia and Dubai.
- The Honda page has the wrong H1: "Automadness 2023".
- The homepage H1 does not say what the show is. Suggested: "Globe of Death motorcycle stunt show in Dubai and the GCC".
- `robots.txt` blocks plugin and system folders, which can stop Google from drawing the page properly. Remove those lines and merge the two `User-agent: *` blocks.

---

## 4. What to write

Every page today is about Guil. None answers a question someone would type. That is the main reason AI tools have nothing to cite. Google's own guide says first-hand, non-generic content matters more than any other suggestion it makes.

Put these on the blog, link each from the matching page, and answer the question in the first two sentences.

| Order | Article | Question it answers | Why Guil can win it |
|---|---|---|---|
| 1 | How we got 80% of a team using an AI assistant without training | How do I get my team to use AI? | Results today are software vendors. A first-hand account with a number is rare. |
| 2 | What an internal AI assistant really costs to run | How much does an internal AI assistant cost? | A real figure: $3 to $5 a month |
| 3 | How payit went from 3.5 to 4.5 stars in 30 days | How do you raise an app rating? | Searching for payit design work finds another designer's portfolio |
| 4 | Testing the Dubai Smart Gate with styrofoam | How do you prototype a physical service? | Unique story, with a photo |
| 5 | How to check 60 company websites for brand consistency | How do you keep brand consistent across subsidiaries? | Very specific, little competition expected |
| 6 | Editor Flow: how to check the sources in an AI-written press release | Can I trust AI for press releases? | Leads naturally to the product |

Articles 1, 2 and 5 describe work inside the Fund. Check what may be published before adding anything beyond what the pages already say.

Include in each: the answer first, the numbers, the date, what failed, a named author, and links to public sources.

---

## 5. Being mentioned elsewhere

- Ask Inc. Arabia and Doers Summit to use the agreed title and link the speaker entry to gui-ux.com.
- Correct TheOrg, and make the LinkedIn headline, About text and website link match.
- Offer talks and guest articles on the article 1 topic. One article on a known industry site is likely worth more than several on a new blog.
- The 2025 Danger Globe press release appears in search for Dubai Globe of Death shows. The same route would work for an Editor Flow launch.

---

## 6. What not to spend time on

Per Google's AI optimization guide (https://developers.google.com/search/docs/fundamentals/ai-optimization-guide):

- `llms.txt` files: Google ignores them. Keep them accurate for other tools, and do no more.
- Special AI markup, or cutting text into small pieces: not needed.

---

## 7. Measuring it

1. Search Console: confirm gui-ux.com, the blog and editor-flow.com are all verified, submit the sitemaps, request indexing for the two new pages, and check that the sites are included in Google's generative AI features.
2. Do the same in Bing Webmaster Tools.
3. Once a month, ask ChatGPT, Perplexity, Gemini and Claude the same questions. Record whether a site is cited and whether the facts are right:
   - Who is Guil Rodrigues?
   - Who leads digital experiences and platforms at PIF?
   - How do I get a whole team to use AI tools?
   - Who designed the Dubai Smart Gate?
   - How did payit improve its app rating?
   - What AI press release tools show their sources?

---

## 8. Evidence and limits

**Search test.** 12 searches on names, employers, projects and topics, using a US-based web search tool. One returned a page from any of these sites: the gui-ux.com homepage, for "Who is Guil Rodrigues...". This is not Google's ranking, and results in Saudi Arabia may differ.

**Speed** (Lighthouse, one lab run each, no graphics card, PostHog blocked):

| Page | Mobile | Desktop | Mobile largest element | SEO score |
|---|---|---|---|---|
| Home | 36 | 63 | 6.6 s | 100 |
| /digital-transformation/ | 93 | 96 | 2.1 s | 100 |
| /ai-transformation/ | 85 | 99 | 2.2 s | 100 |
| Blog | 82 | 94 | 2.7 s | 92 |
| Editor Flow | 100 | 95 | 1.2 s | 69 (blocked from search) |

The lab has no graphics card, so Home looks worse here than on a real device.

**Not checked:** Search Console data, real rankings, search volumes, backlinks, and live answers from ChatGPT, Perplexity or Gemini. The Ahrefs connection was not used.
The crawler test used the crawlers' names from a normal connection, so it would not catch blocking by IP address.
