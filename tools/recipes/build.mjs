// Writes recipes.html and recipes/<slug>.html from recipes.mjs: npm run build:recipes
import { mkdirSync, writeFileSync } from "node:fs";
import { CATS, MEATS, RECIPES } from "./recipes.mjs";

const SITE = "https://denvermeats.com";
const root = new URL("../../", import.meta.url);
const esc = text => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const starred = RECIPES.filter(r => r.photo);
const others = RECIPES.filter(r => !r.photo);
const list = (items, tag, css) => `<${tag} class="${css}">\n${items.map(i => `    <li>${esc(i)}</li>`).join("\n")}\n</${tag}>`;
const timing = r => [r.time, r.timeNote].filter(Boolean).join(" ");
const facts = r => [timing(r), `${r.need.length} ingredients`].filter(Boolean).join(" &middot; ");
const indent = (text, n) => text.replace(/\n/g, "\n" + " ".repeat(n));
const photo = (r, css, eager) =>
    `<img src="${r.photo[0]}" alt="${esc(r.photo[1])}" width="${r.photo[2]}" height="${r.photo[3]}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} class="${css}">`;

const page = ({ path, title, about, image, script = "", data = "", body }) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- Made by tools/recipes/build.mjs. Change tools/recipes/recipes.mjs, then npm run build:recipes -->
    <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/alfa-slab-one.woff2" crossorigin>
    <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/rokkitt.woff2" crossorigin>
    <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/unna.woff2" crossorigin>
    <link rel="stylesheet" href="/tailwind.css">
    <link rel="preload" as="image" href="/assets/photos/mascot.webp">
    <script src="/js/dogs.js" defer blocking="render"></script>
    <script src="/js/layout.js" defer blocking="render"></script>
    <script src="/js/motion.js" type="module"></script>
    <script src="/js/recipes.js" type="module"></script>
    <title>${esc(title)} | Hippey’s</title>
    <meta name="description" content="${esc(about)}">
    <meta property="og:type" content="${data ? "article" : "website"}">
    <meta property="og:site_name" content="Hippey’s">
    <meta property="og:title" content="${esc(title)} | Hippey’s">
    <meta property="og:description" content="${esc(about)}">
    <meta property="og:url" content="${SITE}/${path}">
    <meta property="og:image" content="${SITE}${image}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="canonical" href="${SITE}/${path}">
    <link rel="icon" type="image/png" href="/assets/icon.png">
    <link rel="apple-touch-icon" href="/assets/icon.png">${data}
</head>
<body>
    <main-layout>
${body}
    </main-layout>
</body>
</html>
`;

const tags = r => `data-recipe data-cats="${r.cats.join(" ")}${r.quick ? " quick" : ""}" data-words="${esc([r.name, ...r.need].join(" ").toLowerCase())}"`;

const star = (r, i) => `<a href="/recipes/${r.slug}.html" class="star-recipe${i ? "" : " star-wide"} group" ${tags(r)}>
    ${photo(r, "star-photo", !i)}
    <span class="star-text">
        <strong class="block font-heading font-normal ${i ? "text-subhead" : "text-headline"} text-navy text-balance">${esc(r.name)}</strong>
        <span>${esc(r.intro)}</span>
        <span class="recipe-facts">${facts(r)}</span>
        <span class="${i ? "mt-auto " : ""}pt-2 font-secondary text-navy underline decoration-rust underline-offset-4 group-hover:decoration-2">See the recipe</span>
    </span>
</a>`;

const card = r => `<details class="recipe-card" ${tags(r)}>
    <summary>
        <h3 class="font-heading text-subhead text-navy leading-tight text-balance">${esc(r.name)}</h3>
        <span class="recipe-intro">${esc(r.intro)}</span>
        <span class="recipe-facts block mt-1 sm:mt-2">${facts(r)}</span>
    </summary>
    <div class="recipe-inside">
        <h4>What you need</h4>
        ${indent(list(r.need, "ul", "recipe-need"), 8)}
        <h4>How to make it</h4>
        ${indent(list(r.steps, "ol", "recipe-steps"), 8)}${r.tip ? `
        <p class="mt-3 italic">${esc(r.tip)}</p>` : ""}
    </div>
</details>`;

// The order to show them in: a party one leads
const order = ["slow-cooker-party-franks", "hot-dog-kabobs", "game-day-board"];
starred.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));

writeFileSync(new URL("recipes.html", root), page({
    path: "recipes", title: "Recipes",
    about: `${RECIPES.length} easy ways to use Hippey’s franks, ring bologna and snack sticks, from loaded hot dogs to skillet suppers and party boards.`,
    image: starred[0].photo[0],
    body: `        <section class="recipes-top torn">
            <img src="/assets/products/ring-regular-whole.webp" alt="" width="520" height="860" class="recipes-cut recipes-cut-1">
            <img src="/assets/products/franks-original.webp" alt="" width="800" height="582" class="recipes-cut recipes-cut-2">
            <h1 class="font-heading text-display text-navy text-balance">What’s for supper?</h1>
            <p class="text-subhead text-rust font-secondary font-bold text-balance">Easy ways to use Hippey’s, from weeknights to game day</p>
            <div id="recipe-tools" class="w-full" hidden>
                <label for="recipe-search" class="sr-only">Search recipes or ingredients</label>
                <input id="recipe-search" type="search" placeholder="Try onions, cheddar or pierogi" autocomplete="off" enterkeyhint="search" class="recipe-search">
                <div id="recipe-filters" role="group" aria-label="Kinds of recipe" class="recipe-filters">
                    <button type="button" data-show="" aria-pressed="true">All</button>
${CATS.map(([key, name]) => `                    <button type="button" data-show="${key}" aria-pressed="false">${name}</button>`).join("\n")}
                    <button type="button" data-show="quick" aria-pressed="false">20 minutes or less</button>
                </div>
            </div>
            <div class="recipes-dog" data-sign="LET’S EAT" aria-hidden="true"></div>
        </section>
        <div class="bg-cream px-6 lg:px-12 pt-10 md:pt-14 pb-12 md:pb-16">
            <p id="recipe-count" role="status" class="max-w-296 mx-auto text-body text-center"></p>
            <section class="max-w-296 mx-auto" data-group>
                <h2 class="font-heading text-headline text-navy mb-6">Start with these</h2>
                <div class="star-recipes">
                    ${starred.map((r, i) => indent(star(r, i), 20)).join("\n                    ")}
                </div>
            </section>
            <section class="max-w-296 mx-auto mt-12 md:mt-16" data-group>
                <h2 class="font-heading text-headline text-navy mb-2">More to make</h2>
                <p class="text-body mb-6">Tap a recipe to open it.</p>
                <div class="recipe-cards">
                    ${others.map(r => indent(card(r), 20)).join("\n                    ")}
                </div>
            </section>
        </div>
        <section class="bg-parchment flex flex-col items-center text-center gap-5 px-6 py-12 md:py-16">
            <h2 class="font-heading text-headline text-navy text-balance">Made something good with Hippey’s?</h2>
            <p class="text-body">Tag us with <strong class="font-secondary text-rust">#ILoveHippeys</strong></p>
            <a href="/where-to-buy.html" class="btn btn-accent"><span>Where to buy</span></a>
        </section>`,
}));

mkdirSync(new URL("recipes/", root), { recursive: true });
for (const r of starred) {
    const [meat, link, pack, w, h] = MEATS[r.meat];
    const data = {
        "@context": "https://schema.org", "@type": "Recipe", name: r.name, description: r.intro,
        image: [SITE + r.photo[0]], author: { "@type": "Organization", name: "Denver Meat Co." },
        recipeIngredient: r.need, recipeInstructions: r.steps.map(text => ({ "@type": "HowToStep", text })),
    };
    writeFileSync(new URL(`recipes/${r.slug}.html`, root), page({
        path: `recipes/${r.slug}`, title: r.name, about: `${r.intro} Ingredients and steps for ${r.name.replace(/^The /, "our ")}.`, image: r.photo[0],
        data: `\n    <script type="application/ld+json">\n${JSON.stringify(data, null, 2).replace(/</g, "\\u003c")}\n    </script>`,
        body: `        <article>
            <header class="area-top torn">
                <div class="area-grid">
                    <div class="flex flex-col items-start gap-4">
                        <a href="/recipes.html" class="recipe-screen inline-flex items-center min-h-11 font-secondary font-bold text-body text-navy underline decoration-rust underline-offset-4">All recipes</a>
                        <h1 class="text-title text-navy font-heading text-balance">${esc(r.name)}</h1>
                        <p class="text-body">${esc(r.intro)}</p>
                        <p class="recipe-facts">${facts(r)}</p>
                        <button type="button" id="recipe-print" class="btn btn-secondary mt-2" hidden><span>Print this recipe</span></button>
                    </div>
                    <figure class="print" style="--tilt:1.5deg">
                        ${photo(r, "aspect-[4/3]", true)}
                    </figure>
                </div>
            </header>
            <div class="bg-cream px-6 lg:px-12 py-12 md:py-16">
                <div class="recipe-body">
                    <section>
                        <h2 class="font-heading text-headline text-navy mb-4">What you need</h2>
                        ${indent(list(r.need, "ul", "recipe-need"), 24)}
                    </section>
                    <section>
                        <h2 class="font-heading text-headline text-navy mb-4">How to make it</h2>
                        ${indent(list(r.steps, "ol", "recipe-steps"), 24)}
                    </section>
                </div>
            </div>
        </article>
        <section class="recipe-screen bg-parchment px-6 lg:px-12 py-12 md:py-16">
            <div class="max-w-296 mx-auto grid grid-cols-[minmax(0,1fr)] md:grid-cols-2 items-center gap-8 lg:gap-16">
                <img src="/assets/products/${pack}.webp" alt="Hippey’s ${meat}" width="${w}" height="${h}" loading="lazy" class="mx-auto h-48 md:h-64 w-auto max-w-full object-contain">
                <div class="flex flex-col items-start gap-4">
                    <h2 class="font-heading text-headline text-navy text-balance">Pick up the Hippey’s first</h2>
                    <div class="flex flex-wrap gap-4">
                        <a href="/where-to-buy.html" class="btn btn-accent"><span>Where to buy</span></a>
                        <a href="${link}" class="btn btn-secondary"><span>See the ${meat.toLowerCase()}</span></a>
                    </div>
                </div>
            </div>
        </section>
        <section class="recipe-screen bg-cream px-6 lg:px-12 py-12 md:py-16">
            <div class="max-w-296 mx-auto">
                <h2 class="font-heading text-headline text-navy mb-6">Make one of these next</h2>
                <div class="star-recipes">
                    ${starred.filter(o => o !== r).map(o => indent(star(o, 1), 20)).join("\n                    ")}
                </div>
            </div>
        </section>`,
    }));
}
console.log(`${RECIPES.length} recipes, ${starred.length} with their own page`);
