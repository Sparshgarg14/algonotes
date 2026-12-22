# AlgoNotes

> Your personal competitive programming brain dump — solutions, trick articles, contest logs, and blogs. Built with Next.js 15, hosted free on Vercel.

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000

npm run typecheck   # type errors only
npm run build       # what Vercel runs
```

Read counts need `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in `.env`
(and in the Vercel project settings). Without them the site still works; only the
counter shows an error. Note that opening a solution page locally adds a read to
whichever database `.env` points at.

## Deploy (free)

1. Push to GitHub
2. Go to vercel.com → Import → select your repo
3. Click Deploy → done. Auto-deploys on every `git push`.

---

## Adding Content

All content lives in `/content` as `.mdx` files. No CMS.

### New Solution
Create `/content/solutions/XXXX-problem-name.mdx`:

```yaml
---
title: "Problem Title"
platform: "leetcode"          # leetcode | codeforces | atcoder | codechef
problemId: 123                # LC number (optional)
difficulty: "medium"          # easy | medium | hard | unrated
tags: ["dp", "binary-search"]
date: "2025-04-22"
language: "python"
timeComplexity: "O(n log n)"
spaceComplexity: "O(n)"
excerpt: "One line summary."
published: true
---
Your MDX content here...
```

### New Trick Article
Create `/content/tricks/trick-name.mdx`:

```yaml
---
title: "Trick Name"
category: "Binary Search"   # shown as the card label
level: "intermediate"       # beginner | intermediate | advanced
tags: ["binary-search"]
date: "2025-04-22"
excerpt: "One line summary."
published: true
---
```

### New Contest Log
Create `/content/contests/cf-round-XXX.mdx`:

```yaml
---
title: "Codeforces Round 987 Div.2"
platform: "codeforces"
round: "Codeforces Round 987 Div.2"
rank: 432
totalRank: 18400
ratingChange: +47
date: "2025-04-20"
tags: ["greedy"]
excerpt: "One line summary."
published: true
problems:
  - { id: "A", title: "Tram",  solved: true,  time: "03:12" }
  - { id: "B", title: "Frog",  solved: true,  time: "11:45" }
  - { id: "C", title: "Jumps", solved: false }
---
```

### New Blog Post
Create `/content/blog/post-slug.mdx`:

```yaml
---
title: "Post Title"
date: "2025-04-22"
tags: ["mindset"]
excerpt: "One line summary."
published: true
---
```

---

## MDX Custom Components

Available inside every `.mdx` file:

```mdx
<Callout type="tip">   Tip box   </Callout>
<Callout type="warn">  Warning   </Callout>
<Callout type="info">  Info      </Callout>

<Complexity time="O(n log n)" space="O(n)" />
```

---

## Architecture

```
algonotes/
├── app/                      # Routes only: fetch from `library`, render components
│   └── api/views/            # Read counter endpoint
│
├── lib/
│   ├── content/              # Content layer (classes)
│   │   ├── index.ts          # Exports `library`; import from here only
│   │   ├── ContentLibrary.ts # One repository per content type
│   │   ├── MdxFileReader.ts  # Reads and parses .mdx; only file system access
│   │   ├── types.ts          # Frontmatter shapes
│   │   ├── models/           # Post (abstract) → Solution, TrickArticle, ContestLog, BlogPost
│   │   └── repositories/     # PostRepository<T> → SolutionRepository
│   ├── views/ViewCounter.ts  # Read counts in Upstash Redis
│   └── config/site.ts        # Site name, navigation, links
│
├── components/
│   ├── layout/               # Navbar, footer, page shells
│   ├── cards/                # Card base and one card per content type
│   ├── post/                 # Single-post layout, MDX rendering, read count
│   ├── filters/              # Solution filters
│   └── ui/                   # Badges, tags, buttons
│
├── content/                  # ← ALL YOUR WRITING LIVES HERE
└── styles/globals.css        # Theme colours
```

Data flows one way: `.mdx` file → `MdxFileReader` → `PostRepository` → model → page → component.

```ts
import { library } from "@/lib/content";

library.solutions.getRecent(3);
library.solutions.search({ tag: "greedy", difficulty: "easy" });
library.tricks.findBySlug("binary-search-on-answer"); // TrickArticle | null
```

React components are functions, because hooks and server components require it. Classes
are used for the data and logic behind them. Pass plain values, not model instances, to
`"use client"` components: Next.js cannot send class instances to the browser.

### Adding a content type

1. Add its frontmatter interface to `lib/content/types.ts`.
2. Add a model extending `Post` in `lib/content/models/`.
3. Add a repository line to `ContentLibrary`.
4. Add a card in `components/cards/` and pages in `app/<type>/`, using `ListingPage` and `PostArticle`.

### Changing the theme

Edit the colour variables at the top of `styles/globals.css`.

### Deploying safely

`outputFileTracingIncludes` in `next.config.mjs` ships `/content` with the Vercel
functions. Removing it can break pages in production that work locally.

---

## Planned Enhancements

- [ ] `/tags` page
- [ ] Search with `pagefind` (runs at build time)
- [ ] Comments with `giscus` (GitHub Discussions)
- [ ] RSS feed at `app/feed.xml/route.ts`
- [ ] Syntax highlighting in code blocks
- [ ] Rating graph on the contest page
