# Hippey's website

Plain HTML pages, with shared parts in `js/` and styles built by Tailwind.

| To change | Edit |
|---|---|
| Menu (`MENU` lists every page), footer, and what every page shares | `js/layout.js` |
| Google reviews box (Home, Reviews) | `js/google-reviews.js`, `css/google-reviews.css` |
| Facebook phone (Home) | `js/facebook-phone.js`, `css/facebook-phone.css` |
| Blog posts above the footer (every page) | `js/blog.js`, `css/blog.css` |
| Privacy Policy, Cookie Policy, Terms of Use | `privacy-policy.html`, `cookie-policy.html`, `terms-of-use.html`, `css/legal.css` |
| Factory sale sign-ups and contact messages (to a Google Sheet) | `signup/README.md`, `js/signup.js`, `js/contact.js` |
| Search engines: page list, crawl rules, business details | `sitemap.xml` (add new pages here), `robots.txt`, `index.html` |
| Service area pages: map, town shapes, photos | `service-area/`, `js/areas.js`, `css/areas.css`, `assets/areas/` |
| Recipes: every recipe is in one list, then `npm run build:recipes` | `tools/recipes/recipes.mjs`, `js/recipes.js`, `css/recipes.css` |
| Contact page details and form | `contact.html`, `css/contact.css` |
| Everything else about the look | `style.css` |
| Products, stores, reviews | `data/` |
| Review comments on the draft (on; turn off before launch) | `comments/README.md` |
| How Cloudflare publishes the site | `wrangler.jsonc`, `.assetsignore` |

The blog section is reserved for WordPress and stays hidden until `WORDPRESS` is
set in `js/blog.js`. Add `?blog=preview` to a page address to see it.

After changing a style or a class, rebuild `tailwind.css`:

```bash
npm install
```

```bash
npm run build:css
```
