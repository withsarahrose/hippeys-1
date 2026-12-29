// Writes blog.html, blog/<slug>.html and data/posts.json, and the blog lines of sitemap.xml, from posts.mjs: npm run build:blog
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

const mini = post => `<a href="/blog/${post.slug}.html" class="mini">
    ${photo([post.photo[0], "", ...post.photo.slice(2)])}
    <span><strong>${esc(post.title)}</strong> <small>${month(post.date)}</small></span>
</a>`;

const years = [...new Set(POSTS.map(post => post.date.slice(0, 4)))];
writeFileSync(new URL("blog.html", root), page({
    path: "blog", title: "Blog", image: POSTS[0].photo[0],
    about: "Grilling tips, snack boards and party ideas with Hippey’s franks, ring bologna and meat sticks, from Denver Meat Co. in Denver, PA.",
    body: `        <section class="bg-parchment torn px-6 pt-10 md:pt-14 pb-14 md:pb-20 text-center">
            <h1 class="font-heading text-display text-navy text-balance">From the blog</h1>
            <p class="mt-3 text-subhead text-rust font-secondary font-bold text-balance">Grilling tips, snack boards and party ideas</p>
        </section>
        <div class="bg-cream px-6 lg:px-12 pt-8 pb-12 md:pb-16">
            <nav class="post-years" aria-label="Years">
                ${years.map(year => `<a href="#y${year}">${year}</a>`).join("\n                ")}
            </nav>
${years.map(year => `            <section id="y${year}" class="max-w-296 mx-auto pt-8 md:pt-10 scroll-mt-(--header-height)">
                <h2 class="font-heading text-headline text-navy mb-5">${year}</h2>
                <div class="posts">
                    ${POSTS.filter(post => post.date.startsWith(year)).map(post => indent(card(post, 3), 20)).join("\n                    ")}
                </div>
            </section>`).join("\n")}
        </div>`,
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
    const more = POSTS.filter(other => other !== post && !next.includes(other)).slice(0, 3);
    writeFileSync(new URL(`blog/${post.slug}.html`, root), page({
        path: `blog/${post.slug}`, title: post.title, search, about, image: post.photo[0],
        data: `\n    <script type="application/ld+json">\n${JSON.stringify(data, null, 2).replace(/</g, "\\u003c")}\n    </script>`,
        body: `        <article>
            <header class="bg-parchment torn px-6 pt-8 md:pt-10 pb-14 md:pb-18 text-center">
                <a href="/blog.html" class="side-link">All posts</a>
                <h1 class="max-w-4xl mx-auto mt-2 text-headline leading-tight text-navy font-heading text-balance">${esc(post.title)}</h1>
                <p class="mt-3 font-secondary font-bold text-body text-rust"><time datetime="${post.date}">${month(post.date)}</time></p>
            </header>
            <div class="bg-cream">
                <div class="sides">
                    <div class="sides-main">
                        <div class="post-photo">
                            ${photo(post.photo, true)}
                        </div>
                        <div class="post-body">
                            ${indent(readFileSync(new URL(`posts/${post.slug}.html`, import.meta.url), "utf8"), 28)}
                            <a href="https://pageneralstore.com/collections/hippeys-meats" class="btn btn-nav"><span>Shop at PA General Store</span></a>
                        </div>
                    </div>
                    <aside class="side side-more" aria-labelledby="more-posts">
                        <h2 id="more-posts">More posts</h2>
                        ${more.map(other => indent(mini(other), 24)).join("\n                        ")}
                        <h2>By year</h2>
                        <p class="side-links">
                            ${years.map(year => `<a href="/blog.html#y${year}" class="side-link">${year}</a>`).join("\n                            ")}
                        </p>
                    </aside>
                    <aside class="side side-about" aria-labelledby="about-us">
                        <h2 id="about-us">About Hippey’s</h2>
                        <img src="/assets/photos/smokehouse-racks.webp" alt="" width="1707" height="2560" loading="lazy" class="side-photo">
                        <p>Franks, meat sticks and ring bologna, smoked with real hickory in Denver, PA since 1969.</p>
                        <p class="mt-2 side-links">
                            <a href="/our-story.html" class="side-link">Our story</a>
                            <a href="/recipes.html" class="side-link">Recipes</a>
                            <a href="https://www.facebook.com/HippeysMeats" class="side-link">Facebook</a>
                        </p>
                    </aside>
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

// The newest ones, for js/blog.js (three) and js/blog-phone.js (all of these)
writeFileSync(new URL("data/posts.json", root), JSON.stringify(POSTS.slice(0, 8).map(({ slug, title, date, photo }) =>
    ({ slug, title, month: month(date), photo: photo[0] })), null, 4) + "\n");
const map = new URL("sitemap.xml", root);
const line = path => `  <url><loc>${SITE}/${path}</loc></url>\n`;
writeFileSync(map, readFileSync(map, "utf8").replace(/  <url><loc>[^<]*\/blog\/[^<]*<\/loc><\/url>\n/g, "")
    .replace(line("blog"), line("blog") + POSTS.map(post => line(`blog/${post.slug}`)).join("")));
console.log(`${POSTS.length} posts`);
