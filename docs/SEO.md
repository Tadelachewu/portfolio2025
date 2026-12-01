# SEO and GEO for the portfolio

This document explains how the portfolio at **https://tadele-mesfin2025.vercel.app** is set up for search engines (SEO) and AI assistants (GEO), which files do what, how to keep it working when content changes, and how to measure results.

- **SEO** (search engine optimization): getting the site indexed and ranked by Google and Bing.
- **GEO** (generative engine optimization): getting the site read, quoted and linked by AI assistants such as ChatGPT, Microsoft Copilot, Google AI Overviews, Perplexity and Claude.

AI assistants find pages through the same search indexes, so good SEO is the base for GEO. This document covers SEO; GEO is covered in full in [GEO.md](GEO.md).

---

## 1. Starting point (before December 2026)

An audit of the live site found that search engines could see almost nothing:

| Problem | Effect |
|---|---|
| `AuthProvider` returned `null` until `localStorage` was read | The server sent an **empty `<body>`** for every page, including blog posts |
| Root layout was a client component (`'use client'`) | No `<title>`, meta description or Open Graph tags in the HTML |
| All sections lived on one page and were switched by `#hash` | Only the hero could be indexed; About, Skills, Projects, etc. had no URL |
| Navigation used `<button onClick>` | Crawlers could not follow links to sections or posts |
| No `robots.txt` or `sitemap.xml` | Both returned 404 |
| No structured data | Search engines could not tell who the site is about |
| Project images were chosen in `useEffect` and loaded unoptimized | Images missing from the HTML; 11 MB of PNGs sent to visitors |
| Pagination used buttons | Projects and posts after the first page could not be found |
| `next@15.3.8` | Missing the October 2026 security fixes |

---

## 2. What was implemented

### 2.1 Server-rendered pages

- `src/hooks/use-auth.tsx`: renders the page immediately; admin controls appear after `localStorage` is read.
- `src/app/layout.tsx`: server component that exports metadata. The favicon that follows the uploaded profile picture moved to `src/components/dynamic-favicon.tsx`.

### 2.2 One URL per section

Sections moved into the `src/app/(site)/` route group:

| URL | File | `<h1>` |
|---|---|---|
| `/` | `(site)/page.tsx` | Hello, my name is Tadele Mesfin |
| `/about` | `(site)/about/page.tsx` | About Me |
| `/skills` | `(site)/skills/page.tsx` | Technical Skills |
| `/projects` | `(site)/projects/page.tsx` | Featured Projects |
| `/experience` | `(site)/experience/page.tsx` | Work Experience |
| `/education` | `(site)/education/page.tsx` | Education |
| `/posts` | `(site)/posts/page.tsx` | News & Ideas |
| `/universe` | `(site)/universe/page.tsx` | My Personal Universe |
| `/contact` | `(site)/contact/page.tsx` | Get in Touch |
| `/posts/[slug]` | `posts/[slug]/page.tsx` | Post title |

- `src/app/(site)/layout.tsx` holds the header and footer for all section pages.
- `src/components/portfolio-provider.tsx` keeps admin edits in memory while moving between pages, and redirects old links such as `/#projects` to `/projects`.
- `src/components/section-pages.tsx` connects each section to that shared state.
- `src/lib/sections.ts` maps sections to URLs.
- The header and the hero's "View Projects" button are real `<Link>`s.
- `SectionHeader` renders the section title as the page's `<h1>`.

### 2.3 Metadata

| Where | What |
|---|---|
| `src/lib/site.ts` | Site URL, name, title, description, social links and hometown (single place to change them) |
| `src/app/layout.tsx` | Default title, title template (`%s \| Tadele Mesfin`), description, keywords, canonical URL, Open Graph and Twitter tags, icons |
| Each `(site)/*/page.tsx` | Page-specific title, description and canonical URL |
| `posts/[slug]/page.tsx` | `generateMetadata` per post: title, description, tags as keywords, canonical URL, article Open Graph data and image |
| `src/app/login/layout.tsx` | `noindex, nofollow` for the admin login |
| `src/app/opengraph-image.tsx` | Generated 1200×630 share card for LinkedIn, Telegram, WhatsApp and X |
| `src/app/icon.png`, `src/app/apple-icon.png` | Square face crops of the profile photo (192×192 and 180×180) for the icon in Google results and on phone home screens. `favicon.ico` is kept. |
| `public/images/tadele-mesfin-belay.jpg` | Copy of the profile photo with a descriptive name (`PERSON_IMAGE` in `src/lib/profile.ts`), used as the `Person` image, the About page's main image and in the sitemap. The photo shown on the page and the admin upload are unchanged. |
| `src/lib/about-background.ts` | The About background (`public/storage/tade-bg.jpg`) is chosen on the server and rendered as a real `<img>` with alt text (`ABOUT_BACKGROUND_ALT`), optimized to WebP, listed in the sitemap and in the About page's structured data. |

### 2.4 Crawlable pagination

- Page buttons in `src/components/pagination-controls.tsx` are real links (`/projects?page=2`). Clicks are still handled in place, and the URL is updated with `replaceState`.
- `/projects` and `/posts` read `?page=N` on the server, so each page is rendered and indexable, with its own title (for example "Projects (Page 2)") and canonical URL.
- Page sizes live in `src/lib/page-param.ts` (`PROJECTS_PER_PAGE`, `POSTS_PER_PAGE`) and are shared with the sitemap.

### 2.5 Sitemap and robots

- `src/app/sitemap.ts` → `/sitemap.xml`: all 8 section pages, extra list pages (`?page=2`, ...) and every post. It is generated from `portfolio-data.ts`, so it updates automatically.
- `src/app/robots.ts` → `/robots.txt`: allows all crawlers, blocks `/login` and `/api/`, names the major search and AI crawlers explicitly, and points to the sitemap.
- `public/google35209c841618d979.html`: Google Search Console verification file. **Do not delete or rename it.**

### 2.6 Structured data (JSON-LD)

| Type | Where | Purpose |
|---|---|---|
| `Person` (`@id: …/#person`) | Every page (`layout.tsx`) | Name, job, employer, university, hometown (Mertule Mariam, Sar Midir), skills and social profiles (`sameAs`) |
| `ProfilePage` | `/about` | Marks the About page as the profile of that Person |
| `FAQPage` | `/about` | The 7 FAQ questions and answers |
| `BlogPosting` | Each post | Headline, dates, image, keywords; the author points to the same Person |

### 2.7 GEO content

Quick facts and FAQ on `/about`, `src/lib/profile.ts` as the single source of facts, and `/llms.txt`. See [GEO.md](GEO.md).

### 2.8 Performance

- Project screenshots render on the server and use Next.js image optimization (resized, served as WebP). Example: `rag-chat-bot.png` is 1.2 MB on disk and about 23 KB as served.
- Images set by an admin from other hosts load unoptimized, because their hosts may not be allowed in `next.config.ts`.
- Home page JavaScript dropped from 214 KB to 124 KB.

### 2.9 Security

- `next` upgraded from 15.3.8 to **15.5.29** (includes the October 2026 fixes; bundled `sharp` 0.35.6).

---

## 3. Keywords

Keywords are placed in page titles, headings, descriptions and body text. The `keywords` meta tag in `layout.tsx` lists them too, though Google mostly ignores that tag.

| Group | Keywords |
|---|---|
| Name (primary) | Tadele Mesfin, Tadele Mesfin Belay |
| Name in Amharic | ታደለ መስፍን በላይ, ታደለ መስፍን (`NAME_AMHARIC` and `NAME_AMHARIC_SHORT` in `src/lib/site.ts`; shown on the home page, About Quick facts and FAQ, and in metadata, `Person` data and `/llms.txt`) |
| Role | Software Engineer, Full-Stack Developer, AI Software Engineer |
| Location | Addis Ababa (current city), Ethiopia, Mertule Mariam (Mertule Maryam), Sar Midir, East Gojjam, Amhara |
| Technologies | Next.js, React, Flutter, Node.js, NestJS, Python, FastAPI, SQL Server, PostgreSQL, Docker, TypeScript, AI, MCP, RAG, Telegram Bot |
| Employer and education | NIB Bank, ET Inclusive Finance Technology, Bahir Dar University, BSc Computer Science, Agile ACP |
| Projects | AI Scientific Calculator, CV for Ethiopians, CV maker, RAG chatbot, Telegram bots, Flutter portfolio app |
| Articles | Each post's tags, for example MCP vs API, Next.js / Node.js / PHP / Python security updates, DevOps, generative AI, cybersecurity best practices, GERD |

Low-competition searches worth targeting with new posts: "software engineer Ethiopia", "Next.js developer Ethiopia", "Flutter developer Ethiopia", "CV maker for Ethiopians", "MCP tutorial", "Telegram bot Python RAG".

---

## 4. Outside the code

| Item | Status |
|---|---|
| Google Search Console: site verified, `sitemap.xml` submitted | Done |
| Bing Webmaster Tools: imported from Google Search Console (covers Bing, Yahoo, DuckDuckGo, ChatGPT search and Copilot) | Done |
| Same bio on LinkedIn, GitHub and YouTube, each linking to the portfolio | To do |
| Portfolio URL in the "Website" field of every GitHub repo | To do |
| Regular posts, shared on LinkedIn and Telegram | Ongoing |
| Mentions on other sites (dev.to, Medium, Stack Overflow, READMEs) | Ongoing |

OpenAI, Perplexity and Anthropic have no site-submission tool. They find pages through Google, Bing and their own crawlers, which `robots.txt` allows.

---

## 5. Maintenance

| When you… | Do this |
|---|---|
| Add or edit a project or post | Edit `src/app/portfolio-data.ts`. The pages, sitemap and `/llms.txt` update automatically. Give each post a unique `slug` and its real `date`. |
| Add a project screenshot | Save it as `public/images/<image-id>.png` and add an entry to `src/lib/placeholder-images.json`. |
| Change job, education or other facts | Update `src/lib/profile.ts` (Quick facts, FAQ, summary) and, if needed, `src/app/layout.tsx` (`Person` data). |
| Change hometown, social links or site description | Edit `src/lib/site.ts`. |
| Move to a custom domain | Change `SITE_URL` in `src/lib/site.ts` and the domain text in `src/app/opengraph-image.tsx`, add the domain in Vercel, then add the new domain in Google Search Console and Bing Webmaster Tools and submit the sitemap again. |
| Add a new section page | Create `src/app/(site)/<name>/page.tsx` with `metadata` (title, description, canonical), add the section to `src/lib/sections.ts` and the header's `navLinks`. |

Rules to keep:

- Keep `src/app/layout.tsx` and the `page.tsx` files as **server components** (no `'use client'`). Put interactive code in client components below them.
- Never render `null` from a provider or wrapper while waiting for browser-only data; render the page and update it after hydration.
- Use `<Link href>` or `<a href>` for navigation, not `onClick` buttons.
- Keep FAQ answers in the HTML (native `<details>`, not an accordion that unmounts hidden content).
- Keep `public/google35209c841618d979.html`.
- Keep `next` patched (`npm install next@15` for the latest 15.x).

---

## 6. Testing after a deploy

| Check | How | Expected |
|---|---|---|
| HTML content | Open a page and press Ctrl+U (view source) | `<title>`, `<meta name="description">`, `<h1>` and page text present |
| Google's view | Search Console → URL Inspection → Test live URL → View tested page | Full content and screenshot |
| Structured data | search.google.com/test/rich-results on `/` and `/about` | Valid Person, Profile page and FAQ |
| Sitemap | Open `/sitemap.xml` | 19 URLs (9 sections, 3 extra list pages, 7 posts) |
| robots.txt | Open `/robots.txt` | Allows `/`, blocks `/login` and `/api/`, lists the sitemap |
| llms.txt | Open `/llms.txt` | Plain-text profile, projects and posts |
| Share preview | linkedin.com/post-inspector | Card with name, title and image |
| Speed | pagespeed.web.dev | Aim for 90+ on mobile |

Local check before pushing:

```bash
npm run build
npx next start -p 3123
# then open http://localhost:3123 and view the page source
```

---

## 7. Measuring results

### SEO

- **Google Search Console → Pages**: number of indexed pages.
- **Google Search Console → Performance**: searches that show the site, clicks and impressions (Google AI Overviews are included here).
- **Bing Webmaster Tools → Search Performance**: the same for Bing.
- Search `site:tadele-mesfin2025.vercel.app` on Google to list indexed pages.

### GEO

See [GEO.md, section 6](GEO.md#6-measuring-results): the baseline questions to ask AI assistants, how often to repeat them, and what counts as progress.

### Expected timeline

| When | What to expect |
|---|---|
| About 1 week | Pages indexed by Google and Bing |
| 1–4 weeks | Ranking for "Tadele Mesfin"; Perplexity and then ChatGPT/Copilot start citing the site |
| Months | Ranking for topic searches, depending on new posts and links from other sites |

---

## 8. Open items

- **Post dates:** all posts are dated 2026-10-25. Replace them with the real publish dates.
- **Availability:** not stated on the site. Adding "open to job offers" (or not) to `src/lib/profile.ts` would help hiring searches. The current city, Addis Ababa, is set in `CURRENT_CITY` in `src/lib/site.ts`.
- **Analytics:** add Vercel Web Analytics to see visitors and AI referrals.
- **IndexNow (optional):** notifies Bing immediately when pages change.
- **Custom domain (optional, about $10–15 per year):** for example `tadelemesfin.com`.
- **Visual check:** the new About page section was verified in the HTML but should be checked in a browser (mobile, light and dark mode).

---

## 9. Change history

| Commit | Date | Change |
|---|---|---|
| `97d778b` | 2026-12-01 | Server-rendered layout (fix for the empty page), metadata, `Person` data, sitemap, robots, Open Graph image, admin login `noindex`, post metadata and `BlogPosting` data |
| `d8bafd2` | 2026-12-01 | One URL per section with real links, shared admin state, project image optimization, section titles as `<h1>`, Next.js 15.5.29 |
| `bb3ee08` | 2026-12-01 | Google Search Console verification file |
| `a46f578` | 2026-12-01 | Crawlable pagination for projects and posts |
| `201b056` | 2026-12-01 | Hometown (Mertule Mariam, Sar Midir) in About text, keywords and `Person` data |
| `4ac14d0` | 2026-12-01 | GEO: Quick facts, FAQ, `ProfilePage` and `FAQPage` data, `/llms.txt`, AI crawler rules |
