// Writes recipes.html, recipes/<slug>.html and data/recipes.json from recipes.mjs: npm run build:recipes
import { mkdirSync, writeFileSync } from "node:fs";
import { CATS, MEATS, RECIPES } from "./recipes.mjs";
import { SITE, esc, page as sharedPage } from "../page.mjs";

const root = new URL("../../", import.meta.url);
const starred = RECIPES.filter(r => r.photo);
const others = RECIPES.filter(r => !r.photo);
const list = (items, tag, css) => `<${tag} class="${css}">\n${items.map(i => `    <li>${esc(i)}</li>`).join("\n")}\n</${tag}>`;
const timing = r => [r.time, r.timeNote].filter(Boolean).join(" ");
const facts = r => [timing(r), `${r.need.length} ingredients`].filter(Boolean).join(" &middot; ");
const indent = (text, n) => text.replace(/\n/g, "\n" + " ".repeat(n));
const photo = (r, css, eager) =>
    `<img src="${r.photo[0]}" alt="${esc(r.photo[1])}" width="${r.photo[2]}" height="${r.photo[3]}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} class="${css}">`;

const page = parts => sharedPage({
    made: "Made by tools/recipes/build.mjs. Change tools/recipes/recipes.mjs, then npm run build:recipes",
    scripts: ["recipes"], ...parts,
});

const tags = r => `data-recipe data-cats="${r.cats.join(" ")}${r.quick ? " quick" : ""}" data-words="${esc([r.name, ...r.need].join(" ").toLowerCase())}"`;

const mini = r => `<a href="/recipes/${r.slug}.html" class="mini">
    <img src="${r.photo[0]}" alt="" width="${r.photo[2]}" height="${r.photo[3]}" loading="lazy">
    <span><strong>${esc(r.name)}</strong> <small>${facts(r)}</small></span>
</a>`;
const count = key => RECIPES.filter(r => key === "quick" ? r.quick : r.cats.includes(key)).length;
const kinds = [...CATS, ["quick", "20 minutes or less"]];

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
            <div class="recipes-dog" data-sign="LET’S EAT" aria-hidden="true"></div>
        </section>
        <div class="bg-cream px-6 lg:px-12 pt-10 md:pt-14 pb-12 md:pb-16">
            <div class="recipe-index">
                <div id="recipe-tools" hidden>
                    <label for="recipe-search" class="block font-heading text-subhead text-navy mb-2">Find a recipe</label>
                    <input id="recipe-search" type="search" placeholder="Try cheddar" autocomplete="off" enterkeyhint="search" class="recipe-search">
                    <div id="recipe-filters" role="group" aria-label="Kinds of recipe" class="recipe-filters">
                        <button type="button" data-show="" aria-pressed="true">All <span>${RECIPES.length}</span></button>
${kinds.map(([key, name]) => `                        <button type="button" data-show="${key}" aria-pressed="false">${name} <span>${count(key)}</span></button>`).join("\n")}
                    </div>
                </div>
                <div>
                    <p id="recipe-count" role="status" class="text-body"></p>
                    <section data-group>
                        <h2 class="font-heading text-headline text-navy mb-6">Start with these</h2>
                        <div class="star-recipes">
                    ${starred.map((r, i) => indent(star(r, i), 20)).join("\n                    ")}
                        </div>
                    </section>
                    <section class="mt-12 md:mt-16" data-group>
                        <h2 class="font-heading text-headline text-navy mb-2">More to make</h2>
                        <p class="text-body mb-6">Tap a recipe to open it.</p>
                        <div class="recipe-cards">
                    ${others.map(r => indent(card(r), 20)).join("\n                    ")}
                        </div>
                    </section>
                </div>
            </div>
        </div>
        <section class="bg-parchment flex flex-col items-center text-center gap-5 px-6 py-12 md:py-16">
            <h2 class="font-heading text-headline text-navy text-balance">Made something good with Hippey’s?</h2>
            <p class="text-body">Tag us with <strong class="font-secondary text-rust">#ILoveHippeys</strong></p>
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
            <header class="bg-parchment torn px-6 pt-8 md:pt-10 pb-14 md:pb-18 text-center">
                <a href="/recipes.html" class="recipe-screen side-link">All recipes</a>
                <h1 class="max-w-4xl mx-auto mt-2 text-title text-navy font-heading text-balance">${esc(r.name)}</h1>
                <p class="mt-3 text-body text-balance">${esc(r.intro)}</p>
                <p class="mt-1 recipe-facts">${facts(r)}</p>
            </header>
            <div class="bg-cream">
                <div class="sides">
                    <div class="sides-main recipe-body">
                        <div class="post-photo">
                            ${photo(r, "", true)}
                        </div>
                        <button type="button" id="recipe-print" class="btn btn-secondary mt-6" hidden><span>Print this recipe</span></button>
                        <h2>What you need</h2>
                        ${indent(list(r.need, "ul", "recipe-need"), 24)}
                        <h2>How to make it</h2>
                        ${indent(list(r.steps, "ol", "recipe-steps"), 24)}
                    </div>
                    <aside class="side side-more" aria-labelledby="more-recipes">
                        <h2 id="more-recipes">More recipes</h2>
                        ${starred.filter(o => o !== r).map(o => indent(mini(o), 24)).join("\n                        ")}
                        <h2>By kind</h2>
                        <ul>
                            ${kinds.map(([key, name]) => `<li><a href="/recipes.html?show=${key}" class="side-link">${name}</a></li>`).join("\n                            ")}
                        </ul>
                    </aside>
                    <aside class="side side-about" aria-labelledby="pick-up">
                        <h2 id="pick-up">Pick up the Hippey’s first</h2>
                        <img src="/assets/products/${pack}.webp" alt="Hippey’s ${meat}" width="${w}" height="${h}" loading="lazy" class="max-h-48 w-auto max-w-full object-contain">
                        <a href="https://pageneralstore.com/collections/hippeys-meats" class="btn btn-nav mt-4"><span>Shop at PA General Store</span></a>
                        <p class="mt-2 side-links"><a href="/where-to-buy.html" class="side-link">Find a store</a> <a href="${link}" class="side-link">See the ${meat.toLowerCase()}</a></p>
                    </aside>
                </div>
            </div>
        </article>`,
    }));
}

// For the phone on the front page (js/blog-phone.js)
writeFileSync(new URL("data/recipes.json", root), JSON.stringify(starred.map(r =>
    ({ slug: r.slug, name: r.name, facts: facts(r).replace(/&middot;/g, "·"), photo: r.photo[0] })), null, 4) + "\n");
console.log(`${RECIPES.length} recipes, ${starred.length} with their own page`);
