# Review comments

A tool for reviewing the draft: double-click a part of a page and leave a comment.

**It is off now.** The comments people left are still saved on Cloudflare, but
nobody can read them or post new ones.

**Turn it on:** anyone who opens the site can then read and post.

1. In `worker.js`, set `OPEN` to `true`.
2. In `js/layout.js`, put back the line that imports `../comments/comments.js`.
3. Say in `privacy-policy.html` that comments are public, and list
   `comments-name` and `comments-seen` in `cookie-policy.html`.

**Remove it and every saved comment for good:**

1. In `signup/worker.js`, delete both `Comments` lines at the top, and end with
   `return env.ASSETS.fetch(request);` in place of `comments.fetch`.
2. Delete the import line in `js/layout.js` and the `comments/` folder.
3. In `wrangler.jsonc`, delete `durable_objects` and the two `/api/comments`
   paths, and add this to the end of `migrations`:
   `{ "tag": "comments-2", "deleted_classes": ["Comments"] }`

**Read every comment at once:** with it on, open `/api/comments` on the site.

| File | What it does |
|---|---|
| `comments.js` | Pins, form, list and instructions on the page |
| `worker.js` | Saves the comments on Cloudflare |
