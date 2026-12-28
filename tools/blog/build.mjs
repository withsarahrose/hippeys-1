// Writes blog.html, blog/<slug>.html and data/posts.json from posts.mjs: npm run build:blog
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { POSTS } from "./posts.mjs";
import { SITE, esc, page as sharedPage } from "../page.mjs";

const root = new URL("../../", import.meta.url);
const page = parts => sharedPage({
    made: "Made by tools/blog/build.mjs. Change tools/blog/posts.mjs or tools/blog/posts/, then npm run build:blog",
    ...parts,
});
const month = date => new Date(date).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const indent = (text, n) => text.trim().replace(/\n/g, "\n" + " ".repeat(n));
const photo = ([src, alt, w, h], eager) =>
    `<img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;

const card = (post, level) => `<a href="/blog/${post.slug}.html" class="post">
    ${photo([post.photo[0], "", ...post.photo.slice(2)])}
    <span class="post-text">
        <span class="text-small">${month(post.date)}</span>
        <h${level} class="post-title">${esc(post.title)}</h${level}>
    </span>
</a>`;

writeFileSync(new URL("blog.html", root), page({
    path: "blog", title: "Blog", image: POSTS[0].photo[0],
    about: "Grilling tips, snack boards and party ideas with Hippey’s franks, ring bologna and meat sticks, from Denver Meat Co. in Denver, PA.",
    body: `        <section class="bg-parchment torn px-6 pt-10 md:pt-14 pb-14 md:pb-20 text-center">
            <h1 class="font-heading text-display text-navy text-balance">From the blog</h1>
            <p class="mt-3 text-subhead text-rust font-secondary font-bold text-balance">Grilling tips, snack boards and party ideas</p>
        </section>
        <section class="bg-cream px-6 lg:px-12 py-10 md:py-14" aria-label="Posts">
            <div class="posts max-w-296 mx-auto">
                ${POSTS.map(post => indent(card(post, 2), 16)).join("\n                ")}
            </div>
        </section>`,
}));

mkdirSync(new URL("blog/", root), { recursive: true });
POSTS.forEach((post, i) => {
    const [search, about] = post.search;
    const data = {
        "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: about,
        image: [SITE + post.photo[0]], datePublished: post.date, mainEntityOfPage: `${SITE}/blog/${post.slug}`,
        author: { "@type": "Organization", name: "Denver Meat Co.", url: SITE },
        publisher: { "@type": "Organization", name: "Denver Meat Co.", url: SITE },
    };
    const next = [...POSTS.slice(i + 1), ...POSTS.slice(0, i)].slice(0, 3);
    writeFileSync(new URL(`blog/${post.slug}.html`, root), page({
        path: `blog/${post.slug}`, title: post.title, search, about, image: post.photo[0],
        data: `\n    <script type="application/ld+json">\n${JSON.stringify(data, null, 2).replace(/</g, "\\u003c")}\n    </script>`,
        body: `        <article>
            <header class="area-top torn">
                <div class="area-grid">
                    <div class="flex flex-col items-start gap-4">
                        <a href="/blog.html" class="inline-flex items-center min-h-11 font-secondary font-bold text-body text-navy underline decoration-rust underline-offset-4">All posts</a>
                        <h1 class="text-headline leading-tight text-navy font-heading text-balance">${esc(post.title)}</h1>
                        <p class="font-secondary font-bold text-body text-rust"><time datetime="${post.date}">${month(post.date)}</time></p>
                    </div>
                    <figure class="print post-photo" style="--tilt:1.5deg">
                        ${photo(post.photo, true)}
                    </figure>
                </div>
            </header>
            <div class="bg-cream">
                <div class="post-body">
                    ${indent(readFileSync(new URL(`posts/${post.slug}.html`, import.meta.url), "utf8"), 20)}
                    <a href="/where-to-buy.html" class="btn btn-accent"><span>Where to buy</span></a>
                </div>
            </div>
        </article>
        <section class="bg-parchment px-6 lg:px-12 py-10 md:py-14">
            <div class="max-w-296 mx-auto">
                <h2 class="font-heading text-headline text-navy mb-6">Read next</h2>
                <div class="posts">
                    ${next.map(other => indent(card(other, 3), 20)).join("\n                    ")}
                </div>
            </div>
        </section>`,
    }));
});

// The three newest, for js/blog.js
writeFileSync(new URL("data/posts.json", root), JSON.stringify(POSTS.slice(0, 3).map(({ slug, title, date, photo }) =>
    ({ slug, title, month: month(date), photo: photo[0] })), null, 4) + "\n");
console.log(`${POSTS.length} posts`);
