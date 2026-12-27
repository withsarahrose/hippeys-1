// Recipes: search and filters on the main page, the print button on a recipe, and the hot dog
const find = selector => document.querySelector(selector);

const tools = find("#recipe-tools");
if (tools) {
    const search = find("#recipe-search");
    const buttons = [...tools.querySelectorAll("[data-show]")];
    const recipes = [...document.querySelectorAll("[data-recipe]")];
    let show = "";

    const update = () => {
        const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
        let found = 0;
        for (const recipe of recipes) {
            const fits = (!show || recipe.dataset.cats.split(" ").includes(show)) &&
                words.every(word => recipe.dataset.words.includes(word));
            recipe.hidden = !fits;
            found += fits;
        }
        for (const group of document.querySelectorAll("[data-group]")) group.hidden = !group.querySelector("[data-recipe]:not([hidden])");
        for (const button of buttons) button.setAttribute("aria-pressed", button.dataset.show === show);
        find("#recipe-count").textContent = !show && !words.length ? ""
            : found ? `${found} ${found === 1 ? "recipe" : "recipes"}`
            : "Nothing cooking here yet. Try another word, or pick All.";
    };

    // Links such as /recipes?show=ring open on that kind
    const asked = new URLSearchParams(location.search).get("show");
    if (buttons.some(button => button.dataset.show === asked)) show = asked;

    tools.addEventListener("click", event => {
        const button = event.target.closest("[data-show]");
        if (!button) return;
        show = button.dataset.show;
        if (!show) search.value = "";
        update();
    });
    search.addEventListener("input", update);
    tools.hidden = false;
    update();
}

const print = find("#recipe-print");
if (print) {
    print.hidden = false;
    print.addEventListener("click", () => window.print());
}

const dog = find(".recipes-dog");
if (dog) {
    dog.innerHTML = window.drawHotDog?.([dog.dataset.sign, 46], 0) ?? "";
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) dog.classList.add("hd-go");
}
