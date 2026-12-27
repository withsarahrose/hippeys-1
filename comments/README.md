# Review comments

A tool for reviewing the draft: double-click a part of a page and leave a comment.

**It is on now.** Anyone who opens the site can read and post comments, so turn
it off before the real launch.

**Turn it off:** saved comments stay on Cloudflare, but nobody can read or post.

1. In `worker.js`, set `OPEN` to `false`.
2. In `js/layout.js`, delete the line that imports `../comments/comments.js`.
3. Delete the comments item in `privacy-policy.html` and the comments row in
   `cookie-policy.html`. Both are marked.

A new page? Add it to `PAGES` (and `FOLDERS`, if it is in a folder) in `comments.js`.

**Remove it and every saved comment for good:**

1. In `signup/worker.js`, delete both `Comments` lines at the top, and end with
   `return env.ASSETS.fetch(request);` in place of `comments.fetch`.
2. Delete the import line in `js/layout.js` and the `comments/` folder.
3. In `wrangler.jsonc`, delete `durable_objects` and the two `/api/comments`
   paths, and add this to the end of `migrations`:
   `{ "tag": "comments-2", "deleted_classes": ["Comments"] }`

**Read every comment at once:** open `/api/comments` on the site.

| File | What it does |
|---|---|
| `comments.js` | Pins, form, list and instructions on the page |
| `worker.js` | Saves the comments on Cloudflare |
