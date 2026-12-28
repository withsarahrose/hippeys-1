// <blog-phone></blog-phone>: a phone on the front page to scroll the newest blog
// posts and the recipes. data/posts.json and data/recipes.json are made by
// npm run build:blog and npm run build:recipes. The plain links inside the tag
// stay if the lists cannot load. The phone pops up when it is first seen.
const read = async name => {
    const response = await fetch(new URL(`../data/${name}.json`, import.meta.url));
    if (!response.ok) throw new Error(`${name} answered ${response.status}.`);
    return response.json();
};

function item({ href, photo, title, note }, first) {
    const link = document.createElement("a");
    link.className = first ? "bp-first" : "mini";
    link.href = href;
    link.innerHTML = `<img alt="" width="600" height="400" loading="lazy"><span><strong></strong><small></small></span>`;
    link.querySelector("img").src = photo;
    link.querySelector("strong").textContent = title;
    link.querySelector("small").textContent = note;
    return link;
}

customElements.define("blog-phone", class extends HTMLElement {
    async connectedCallback() {
        let posts, recipes;
        try {
            [posts, recipes] = await Promise.all([read("posts"), read("recipes")]);
        } catch (error) {
            console.error("Blog phone:", error);
            return;
        }
        this.innerHTML = `
            <img src="./assets/products/ring-regular-whole.webp" alt="" width="520" height="860" loading="lazy" class="bp-food bp-ring">
            <img src="./assets/products/sticks-smoked.webp" alt="" width="554" height="860" loading="lazy" class="bp-food bp-sticks">
            <div class="bp-body">
                <div class="bp-screen">
                    <div class="bp-top"><img src="./assets/photos/logo.webp" alt="" width="1842" height="854" loading="lazy"></div>
                    <div class="bp-list" id="bp-blog"></div>
                    <div class="bp-list" id="bp-recipes" hidden></div>
                    <div class="bp-tabs" role="group" aria-label="Show on the phone">
                        <button type="button" aria-pressed="true" aria-controls="bp-blog">Blog</button>
                        <button type="button" aria-pressed="false" aria-controls="bp-recipes">Recipes</button>
                    </div>
                </div>
            </div>`;
        const fill = (id, items, all, words) => {
            const more = document.createElement("a");
            more.className = "side-link mt-3";
            more.href = all;
            more.textContent = words;
            this.querySelector(id).append(...items, more);
        };
        fill("#bp-blog", posts.map((post, i) =>
            item({ href: `./blog/${post.slug}.html`, photo: post.photo, title: post.title, note: post.month }, !i)), "./blog.html", "See all posts");
        fill("#bp-recipes", recipes.map(recipe =>
            item({ href: `./recipes/${recipe.slug}.html`, photo: recipe.photo, title: recipe.name, note: recipe.facts }, true)), "./recipes.html", "See all recipes");

        const buttons = [...this.querySelectorAll("button")];
        for (const button of buttons) button.addEventListener("click", () => {
            for (const other of buttons) {
                other.setAttribute("aria-pressed", other === button);
                this.querySelector(`#${other.getAttribute("aria-controls")}`).hidden = other !== button;
            }
        });

        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        this.classList.add("bp-wait");
        new IntersectionObserver((entries, observer) => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            observer.disconnect();
            this.classList.replace("bp-wait", "bp-in");
        }, { threshold: 0.25 }).observe(this);
    }
});
