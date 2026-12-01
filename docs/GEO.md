# GEO for the portfolio

This document explains how the portfolio at **https://tadele-mesfin2025.vercel.app** is set up so AI assistants can find it, understand it and quote it correctly. It covers which files do what, how to keep the facts current, and how to check whether it works.

**GEO** (generative engine optimization) means getting a site read, quoted and linked inside AI answers from ChatGPT, Microsoft Copilot, Google AI Overviews and Gemini, Perplexity, Claude and others.

GEO builds on SEO: most AI assistants search Google or Bing first, then read the pages they find. The SEO setup (server-rendered pages, sitemap, metadata, Search Console and Bing Webmaster Tools) is described in [SEO.md](SEO.md) and is required for everything below to work.

---

## 1. How AI assistants find the site

| Assistant | Where it gets pages |
|---|---|
| ChatGPT search | Bing index plus OpenAI's own crawlers (`OAI-SearchBot`, `GPTBot`, `ChatGPT-User`) |
| Microsoft Copilot | Bing index (`Bingbot`) |
| Google AI Overviews and Gemini | Google index (`Googlebot`); `Google-Extended` controls use in Gemini |
| Perplexity | Its own crawler (`PerplexityBot`, `Perplexity-User`) plus search indexes |
| Claude | Its own crawlers (`ClaudeBot`, `Claude-SearchBot`, `Claude-User`) plus web search |
| Siri and Apple Intelligence | `Applebot`, `Applebot-Extended` |

There is no submission form for ChatGPT, Perplexity or Claude. Being indexed by Google and Bing, and allowing their crawlers in `robots.txt`, is how they reach the site.

---

## 2. What was implemented

### 2.1 One source of facts

`src/lib/profile.ts` holds every fact an AI is likely to quote:

| Export | Content | Used by |
|---|---|---|
| `PERSON_ID` | `https://tadele-mesfin2025.vercel.app/#person`, the ID that links all structured data to one person | `layout.tsx`, `/about`, posts |
| `PROFILE_SUMMARY` | Three-sentence summary: role, employer, hometown, degree, main skills | `/about` FAQ, `/llms.txt` |
| `QUICK_FACTS` | 7 label/value facts: full name, role, hometown, education, focus, main stack, email | `/about`, `/llms.txt` |
| `FAQS` | 7 questions and answers: who, from where, where works, technologies, projects, education, contact | `/about` page and `FAQPage` data, `/llms.txt` |

Because the page, the structured data and `/llms.txt` all read from this file, they never disagree. AI assistants trust facts more when every source says the same thing.

### 2.2 Writing style for quotable facts

Facts and answers in `profile.ts` follow these rules:

- **Each sentence names Tadele**, so it still makes sense when an AI quotes it alone ("Tadele Mesfin is from Mertule Mariam…", not "He is from…").
- **No pronouns**, only the name.
- **The answer comes first**, then the detail.
- **Exact names and numbers**: NIB Bank, Bahir Dar University, 2023, CGPA 3.78, Next.js, MCP.
- **The FAQ questions match how people ask**: "Who is Tadele Mesfin?", "Where is Tadele Mesfin from?".

### 2.3 Quick facts and FAQ on the About page

- `src/components/about-profile.tsx` renders a **Quick facts** list (`<dl>`) and a **Frequently asked questions** section on `/about`, under the About summary.
- The FAQ uses native `<details>` and `<summary>`. Answers stay in the HTML while collapsed, so crawlers read them. (An accordion component that removes hidden answers from the page would hide them from crawlers.)
- Each question is an `<h3>`, under the `<h2>` "Frequently asked questions".

### 2.4 Structured data for AI and search

| Type | Where | What it tells machines |
|---|---|---|
| `Person` | Every page (`src/app/layout.tsx`) | Name, job title, employer, university, hometown, nationality, skills, and social profiles (`sameAs`) |
| `ProfilePage` | `/about` (`src/app/(site)/about/page.tsx`) | The About page is the profile of that `Person` |
| `FAQPage` | `/about` | The 7 questions and answers as machine-readable pairs |
| `BlogPosting` | Each post (`src/app/posts/[slug]/page.tsx`) | The post's author is the same `Person` |

All four use the same `@id` (`PERSON_ID`), so search engines and AI see one person behind the site, the posts and the social profiles.

### 2.5 `/llms.txt`

- `src/app/llms.txt/route.ts` serves **https://tadele-mesfin2025.vercel.app/llms.txt**, a plain-text summary of the site in the [llmstxt.org](https://llmstxt.org) format.
- Contents, in order: summary, Quick facts, list of pages with links, experience, education, every project with live and source links, every post with link and date, the FAQ, and social profiles.
- It is generated from `portfolio-data.ts` and `profile.ts`, and built as a static file (`force-static`), so it updates on every deploy with no extra work.
- Not every assistant reads `llms.txt` yet. It costs nothing and gives the ones that do a clean summary.

### 2.6 AI crawlers in `robots.txt`

`src/app/robots.ts` allows every crawler and also names these explicitly: `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, `Google-Extended`, `Bingbot`, `Applebot`, `Applebot-Extended`.

- Naming them keeps the site open to them even if the default rule changes later.
- A crawler that matches a named group ignores the `*` group, so both groups repeat the same blocks: `/login` and `/api/`.

### 2.7 Photos

- The `Person` data and the About page's `primaryImageOfPage` use `public/images/tadele-mesfin-belay.jpg`, a copy of the profile photo with a descriptive name, captioned "Tadele Mesfin Belay, software engineer from Ethiopia".
- The About background photo is a real `<img>` in the HTML with alt text, listed in the sitemap and in the About page's structured data. Its description is `ABOUT_BACKGROUND_ALT` in `src/lib/about-background.ts`.
- `src/app/icon.png` and `src/app/apple-icon.png` are square face crops for the icon in search results.

### 2.8 My Personal Universe (`/universe`)

- Content lives in `src/lib/universe.ts`: favorites (traditional songs, comedy, reading, tech news, exploring tools) and aspirations (Belay Zeleke as hero, Kitaw Ejigu as scientist, aviation with a photo of an Ethiopian Airlines Boeing 787 at Addis Ababa).
- Both tabs are rendered into the HTML (`forceMount`); CSS hides the inactive one, so crawlers read everything.
- Structured data: a `WebPage` about Tadele that `mentions` both people (linked to Wikipedia with `sameAs`), with every photo as an `ImageObject` with its license and credit. The photos are in the sitemap, and the page is summarized in `/llms.txt`.
- Photos are stored in `public/images/universe/`. The Belay Zeleke and airplane photos are from Wikimedia Commons and credited under each photo as their licenses require. The Kitaw Ejigu photo was added by Tadele and has no credit line.
- To add specific favorites (artists, comedians, books, sites, tools), fill the `items` list of each favorite; they appear as tags on the page and in `/llms.txt`.

### 2.9 Hometown and identity

The hometown (Mertule Mariam, Sar Midir, East Gojjam, Amhara, Ethiopia) is stated in the About text, Quick facts, FAQ, `Person` data and keywords. `src/lib/site.ts` (`HOMETOWN`) is the place to change it.

---

## 3. Outside the code

The code makes the site easy to read. AI assistants also check whether **other sites agree** with it.

| Item | Status |
|---|---|
| Google Search Console and Bing Webmaster Tools set up, sitemap submitted | Done |
| LinkedIn, GitHub and YouTube bios use the same wording as `PROFILE_SUMMARY` and link to the portfolio | To do |
| Portfolio URL in the "Website" field of each GitHub repo | To do |
| Request indexing of `/about` in both Search Consoles after each fact change | When facts change |
| Posts shared on LinkedIn, Telegram, dev.to or Medium, linking back | Ongoing |
| Mentions or links from other sites (READMEs, articles, profiles) | Ongoing |

---

## 4. Maintenance

| When you… | Do this |
|---|---|
| Change job, title or employer | Update `QUICK_FACTS` and `FAQS` in `src/lib/profile.ts`, and the `Person` data in `src/app/layout.tsx`. Then update LinkedIn to match. |
| Add a project or post | Edit `src/app/portfolio-data.ts`. `/llms.txt` updates automatically. If the project is important, add it to the "What projects has Tadele Mesfin built?" answer. |
| Add a FAQ | Add an entry to `FAQS`. It appears on `/about`, in `FAQPage` data and in `/llms.txt`. Write the question the way a person would ask it, and start the answer with the name. |
| Add a social profile | Add it to `SOCIAL_LINKS` in `src/lib/site.ts`. It goes into `sameAs` and `/llms.txt`. |
| Move to a custom domain | Change `SITE_URL` in `src/lib/site.ts`; `PERSON_ID` and all links follow. See [SEO.md](SEO.md) for the other steps. |

Rules to keep:

- Keep all facts in `src/lib/profile.ts`; don't type the same fact by hand in another file.
- Keep FAQ answers in the HTML (native `<details>`, not an accordion that removes them).
- Don't block the AI crawlers in `robots.txt` unless you decide to opt out.
- Keep facts accurate and current. An AI repeats an outdated fact as confidently as a current one.

---

## 5. Testing after a deploy

| Check | How | Expected |
|---|---|---|
| `llms.txt` | Open `/llms.txt` | Plain text with summary, facts, projects, posts and FAQ |
| `robots.txt` | Open `/robots.txt` | A `*` group and a group listing the AI crawlers, both allowing `/` |
| FAQ in HTML | Open `/about`, press Ctrl+U, search for "Where is Tadele Mesfin from?" | The question and its answer are in the source |
| Structured data | search.google.com/test/rich-results on `/about` | Valid Profile page and FAQ |
| Schema check | validator.schema.org on `/about` | `ProfilePage`, `FAQPage` and `Person` with no errors |

---

## 6. Measuring results

### 6.1 Baseline and repeat checks

Ask each assistant the same questions, in a private window, and save the answers with the date. Use ChatGPT (with search on), Microsoft Copilot, Perplexity, Google (AI Overview) and Claude (with web search).

1. "Who is Tadele Mesfin?"
2. "Who is Tadele Mesfin Belay, software engineer from Ethiopia?"
3. "Software engineer from Mertule Mariam Sar Midir"
4. "What projects has Tadele Mesfin built?"
5. "CV maker web app for Ethiopians"

Repeat every 1–2 weeks and compare. Signs of progress, in this order:

1. The portfolio is listed as a source.
2. The facts are correct (employer, university, hometown).
3. The FAQ wording is quoted.
4. Topic questions (4 and 5) return the site, not only name questions.

### 6.2 Search data

- **Google Search Console → Performance** includes searches that showed the site in AI Overviews.
- **Bing Webmaster Tools** shows the Bing searches that feed Copilot and ChatGPT search.

### 6.3 Visitors from AI

Needs analytics (not installed yet; Vercel Web Analytics is the simplest option). Look for these referrers: `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`, `claude.ai`.

### 6.4 Expected timeline

| When | What to expect |
|---|---|
| About 1 week | Pages indexed by Google and Bing |
| 1–2 weeks | Perplexity cites the site for name questions |
| 2–4 weeks | ChatGPT search and Copilot cite it; Google AI Overviews may follow |
| Months | Topic questions return the site, depending on new posts and links from other sites |

Assistants answering from training data alone (without search) learn about the site only when they are retrained, which can take many months.

---

## 7. Open items

- **Availability:** adding "open to job offers" (or not) to `QUICK_FACTS` and the FAQ would help assistants answer hiring questions. The current city (Addis Ababa) is already set in `CURRENT_CITY` in `src/lib/site.ts`.
- **Matching bios:** copy `PROFILE_SUMMARY` into LinkedIn, GitHub and YouTube.
- **Analytics:** add Vercel Web Analytics to see AI referrals.
- **Post dates:** all posts are dated 2026-10-25; real dates make posts more trustworthy as sources.
- **Visual check:** view `/about` in a browser (mobile, light and dark mode) to check the Quick facts and FAQ layout.

---

## 8. Change history

| Commit | Date | Change |
|---|---|---|
| `97d778b` | 2026-12-01 | `Person` structured data and server-rendered pages (the base for GEO) |
| `201b056` | 2026-12-01 | Hometown (Mertule Mariam, Sar Midir) in About text, keywords and `Person` data |
| `4ac14d0` | 2026-12-01 | `src/lib/profile.ts`, Quick facts and FAQ on `/about`, `ProfilePage` and `FAQPage` data, `/llms.txt`, AI crawler rules in `robots.txt` |
