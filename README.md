# Hippey's website

Plain HTML pages, with shared parts in `js/` and styles built by Tailwind.

| To change | Edit |
|---|---|
| Menu (`MENU` lists every page), footer, and what every page shares | `js/layout.js` |
| Google reviews box (Home, Reviews) | `js/google-reviews.js`, `css/google-reviews.css` |
| Facebook phone (Home) | `js/facebook-phone.js`, `css/facebook-phone.css` |
| Blog: list each post, put its words in `tools/blog/posts/`, then `npm run build:blog`. | `tools/blog/posts.mjs`, `css/blog.css` |
| Three newest posts above the footer (every page but Home) | `js/blog.js` |
| Main buttons: Contact us (rust, businesses) and Shop online (navy, PA General Store) | Header, menu and the strip under every page: `js/layout.js`. Home: `index.html`. Look: `css/sides.css` |
| Phone with the blog and recipes (Home) | `js/blog-phone.js`, `css/blog-phone.css` |
| Columns beside blog posts and recipes | `tools/blog/build.mjs`, `tools/recipes/build.mjs`, `css/sides.css` |
| Privacy Policy, Cookie Policy, Terms of Use | `privacy-policy.html`, `cookie-policy.html`, `terms-of-use.html`, `css/legal.css` |
| Factory sale sign-ups and contact messages (to a Google Sheet) | `signup/README.md`, `js/signup.js`, `js/contact.js` |
| Search engines: page list, crawl rules, business details | `sitemap.xml` (add new pages here; blog posts are added for you), `robots.txt`, `index.html` |
| Service area pages: map, town shapes, photos | `service-area/`, `js/areas.js`, `css/areas.css`, `assets/areas/` |
| Recipes: every recipe is in one list, then `npm run build:recipes` | `tools/recipes/recipes.mjs`, `js/recipes.js`, `css/recipes.css` |
| Keeping the draft out of Google (denvermeats.com is never hidden) | `_headers` |
| Google Analytics (counts visits on denvermeats.com only) | `js/analytics.js`, `privacy-policy.html`, `cookie-policy.html` |
| Page for addresses that do not exist | `404.html` |
| Contact page details and form | `contact.html`, `css/contact.css` |
| Everything else about the look | `style.css` |
| Products, stores, reviews | `data/` |
| Review comments on the draft (on; turn off before launch) | `comments/README.md` |
| Matt's comments, as a checklist | `MATT-COMMENTS.md` |
| How Cloudflare publishes the site | `wrangler.jsonc`, `.assetsignore` |

All 68 posts from the old WordPress site are here, at their old addresses
(`/blog/<slug>`). Do not change a slug: Google and old links use it.

After changing a style or a class, rebuild `tailwind.css`:

```bash
npm install
```

```bash
npm run build:css
```
