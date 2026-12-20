# Bleext

This is the source for [bleext.com](https://bleext.com). Astro builds a static website with a homepage, three product pages, and a Markdown blog. There is no runtime server, form backend, or database. Contact links open an email draft or let a visitor copy the address.

## Run locally

Use Node.js 24 LTS or a newer supported release.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. To check and preview the deployable version, run these commands.

```sh
npm run check
npm run build
npm test
npm run preview
```

The complete static site is in `dist/`. Serve that folder at the root of a web server. The site uses root-relative links, so opening the HTML files directly in Finder will not load every asset. The test checks local links, images, anchors, and each published article’s inclusion in the blog and RSS feed.

## Publish to GitHub Pages

The site targets the existing custom domain `bleext.com`. Keep the Pages custom domain configured when moving the site. The current build assumes a domain root such as `https://bleext.com/`. It does not include a repository prefix like `/bleext/`.

1. Add this project's source files to your Pages repository, including `.github/workflows/pages.yml`, `package-lock.json`, `public/`, and `content/`. If the repository already deploys the old site, replace its old deployment workflow so only one workflow publishes to Pages.
2. In **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source. Verify the custom domain.
3. Push to the repository’s default branch (`main` or `master`), or run **Publish Bleext** from the Actions tab on that branch. The workflow installs dependencies, checks the source, builds and validates the static site, then publishes only `dist/`.

To use a branch that already serves static files instead, publish the **contents** of `dist/` at its root, including `.nojekyll`, `CNAME`, and `_astro/`.

See [GitHub’s Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [Astro’s GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/).

## Add a post

Create `content/blog/my-first-post.md`. The filename becomes `/post/my-first-post/`. Use this front matter, followed by normal Markdown.

```md
---
title: "My first post"
date: "2026-12-19"
description: "A short summary for the blog and RSS feed."
author: "Crysfel Villa"
category: "Programming"
tags: ["javascript", "tutorial"]
draft: true
---

Your article goes here.
```

Remove `draft: true` to publish. Only the title, date, and description are required. An optional `cover` value such as `"blog-media/photo.jpg"` refers to a file in `public/blog-media/`. For images within a post, use `![Description](/blog-media/photo.jpg)`. Keep existing filenames stable to preserve incoming links.

The 17 posts and their 44 images were recovered from the [published archive](https://github.com/crysfel/bleext.com). Markdown was reconstructed from HTML. The two CodePen examples are linked. The old article, category, tag, author, and second-page paths remain available. The main feed is `/feed/rss.xml`.

## Edit the company site

- Change the homepage and About copy in `src/pages/index.astro`. The church management announcement is in `src/components/Products.astro`.
- Edit the products, screenshots, store links, and email address in `src/lib/products.ts`. The Android link is intentionally retained while the listing is being restored.
- Keep the standalone [Solfege site](https://bleext.com/sites/solfege/) and its privacy page at their existing paths for App Store visitors. Their files are `src/pages/sites/solfege/index.html` and `public/sites/solfege/privacy.html`.
- The original logo is `public/logo.png`. Colors and local typefaces are defined in `src/styles/global.css`. The palette uses navy `#102F47`, blue `#0865AD`, ivory `#FDF8ED`, and paper white `#FFFEFA`.
- Original illustrations and built-in imagegen prompts are in [artwork](artwork/prompt.md). Run `npm run images` after changing the PNGs to refresh the optimized WebP files in `public/art/` and the favicon.

## Production history

GitHub Pages publishes from `master`. The previous site is preserved at [archive/pre-redesign](https://github.com/crysfel/bleext.com/tree/archive/pre-redesign). The standalone legacy music page and its assets stay available at `/music/`. The original blog sitemap URLs are retained for existing crawlers alongside the current generated sitemap.
