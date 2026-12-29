// Every page, for the side menu (the Menu button on phones, the "All pages" tab
// on larger screens). Add a new page here: [link, name, [pages under it]].
// A page under another can have a photo from assets/products, with its size
const MENU = [
    ["/products", "Our Meats", [
        ["/ring-bologna", "Ring Bologna", ["ring-regular-whole-thumb", 106, 176]],
        ["/franks", "Franks", ["franks-original-thumb", 176, 128]],
        ["/meat-sticks", "Meat Sticks", ["sticks-smoked-thumb", 113, 176]],
    ]],
    ["/recipes", "Recipes"],
    ["/blog", "Blog"],
    ["/where-to-buy", "Where to Buy", [["/factory-sale", "Factory Sale"]]],
    ["/how-we-make-it", "How We Make It", [["/how-we-make-franks", "How We Make Franks"]]],
    ["/our-story", "Our Story", [["/reviews", "Reviews"]]],
    ["/wholesale", "For Retailers"],
    ["/faqs", "FAQs"],
    ["/contact", "Contact"],
    ["/service-area", "Areas We Serve", [
        ["/service-area/denver", "Denver"], ["/service-area/ronks", "Ronks"], ["/service-area/lancaster-county", "Lancaster County"],
        ["/service-area/ephrata", "Ephrata"], ["/service-area/cocalico", "Cocalico"], ["/service-area/stevens", "Stevens"],
    ]],
];

const menuLink = ([href, name, photo], look) => `<a href="${href}.html" class="${look}">${photo
    ? `<img src="/assets/products/${photo[0]}.webp" alt="" width="${photo[1]}" height="${photo[2]}">` : ""}<span>${name}</span></a>`;
// Under a page: packs if they have photos, map labels if there are many, else a plain link beside it
const menuUnder = pages => {
    const look = pages[0][2] ? "pack" : pages.length > 3 ? "label" : "side";
    return `<ul class="menu-${look}s">${pages.map(page => `<li>${menuLink(page, `menu-${look}`)}</li>`).join("")}</ul>`;
};
const menuList = () => MENU.map(([href, name, under]) =>
    `<li>${menuLink([href, name], "menu-link")}${under ? menuUnder(under) : ""}</li>`).join("");

// Where shoppers order. Every PA General Store button in this file uses it
const SHOP = "https://pageneralstore.com/collections/hippeys-meats";
// Under every page: one way for businesses, one for shoppers. Contact, For Retailers (it ends with the same) and the legal pages skip it
const waysOut = () => /\/(contact|wholesale|privacy-policy|cookie-policy|terms[^/]*)(\.html)?$/.test(location.pathname) ? "" : `
            <section class="ways" aria-label="Contact us or shop">
                <div>
                    <h2>Want Hippey’s in your store or restaurant?</h2>
                    <a href="/contact.html?reason=wholesale" class="btn btn-accent"><span>Contact us</span></a>
                    <a href="/wholesale.html" class="side-link">How it works for retailers</a>
                </div>
                <div>
                    <h2>Want Hippey’s at your house?</h2>
                    <a href="${SHOP}" class="btn btn-nav"><span>Shop at PA General Store</span></a>
                    <a href="/where-to-buy.html" class="side-link">Or find a store near you</a>
                </div>
            </section>`;

class MainLayout extends HTMLElement {
    connectedCallback() {
        const pageContent = this.innerHTML;
        // These pages have their own factory sale form, so the footer skips it
        const hasOwnForm = /^(index|factory-sale)?(\.html)?$/.test(location.pathname.split("/").pop());

        const isHome = pageContent.includes('id="hero"');

        this.innerHTML = `
            <a href="#main" class="skip-link">Skip to content</a>
            <header id="navbar" class="${isHome ? "quiet " : ""}sticky top-0 z-50 bg-parchment border-b border-navy/20">
                <div class="max-w-7xl mx-auto px-6 lg:px-12 min-h-(--header-height) py-2
                            flex flex-wrap items-center justify-between gap-x-3 xl:gap-x-8">
                    <!-- Logo -->
                    <a href="/index.html" class="shrink-0">
                        <img src="/assets/photos/logo.webp"
                            alt="Denver Meat Co. — Hippey's"
                            width="1842" height="854"
                            class="w-[min(6rem,26vw)] xs:w-28 lg:w-36 xl:w-41 h-auto">
                    </a>
                    <!-- Desktop navigation -->
                    <nav aria-label="Main"
                        class="hidden lg:flex items-center gap-x-4 xl:gap-x-8 ms-auto
                                font-secondary text-body text-navy">
                        <a href="/products.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">Our Meats</a>
                        <a href="/recipes.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">Recipes</a>
                        <a href="/how-we-make-it.html" class="nav-link inline-flex lg:max-xl:hidden items-center min-h-11 whitespace-nowrap">How We Make It</a>
                        <a href="/our-story.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">Our Story</a>
                        <a href="/where-to-buy.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">Where to Buy</a>
                    </nav>
                    <!-- Main actions, then the menu button. Phones have Contact in the menu -->
                    <div class="flex items-center gap-2 xs:gap-4 font-secondary text-navy">
                        <a href="/contact.html" class="bar-way btn btn-accent max-md:hidden min-h-11 px-3 xs:px-5 lg:px-4 xl:px-6 py-2 text-small lg:text-body whitespace-nowrap">
                            <span>Contact Us</span>
                        </a>
                        <a href="${SHOP}" class="bar-way btn btn-nav min-h-11 max-[22rem]:w-22 px-3 xs:px-5 lg:px-4 xl:px-6 py-2 text-small lg:text-body lg:whitespace-nowrap">
                            <span>PA General <br class="md:hidden">Store</span>
                        </a>
                        <button type="button" id="menu-open"
                            aria-haspopup="dialog" aria-controls="menu"
                            class="lg:hidden inline-flex items-center gap-2 min-h-11 ps-1
                                text-small font-bold cursor-pointer">
                            <svg class="w-6 h-6 shrink-0" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                stroke-width="2" aria-hidden="true">
                                <path d="M2 5H22M2 12H22M2 19H22"/>
                            </svg>
                            <span class="max-[18rem]:sr-only">Menu</span>
                        </button>
                    </div>
                </div>

                <!-- Every page. Phones: drops down like a curtain. Larger screens: slides in from the side -->
                <dialog id="menu" class="curtain" aria-label="All pages">
                    <div class="min-h-full flex flex-col">
                        <div class="menu-top torn">
                            <a href="/index.html" class="w-[min(8.5rem,38vw)] shrink-0">
                                <img src="/assets/photos/logo.webp"
                                    alt="Denver Meat Co. — Hippey's"
                                    width="1842" height="854"
                                    class="w-full h-auto">
                            </a>
                            <button type="button" id="menu-close" autofocus class="btn btn-nav gap-2">
                                <span>Close</span>
                                <svg class="size-5 shrink-0" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    stroke-width="3" aria-hidden="true">
                                    <path d="M5 5L19 19M19 5L5 19"/>
                                </svg>
                            </button>
                        </div>
                        <nav aria-label="All pages" class="px-6 pb-6">
                            <ul class="menu-list">${menuList()}</ul>
                            <a href="/contact.html" class="btn btn-accent w-full mt-6"><span>Contact us</span></a>
                            <a href="${SHOP}" class="btn btn-nav w-full mt-4"><span>Shop at PA General Store</span></a>
                            <a href="tel:+17173366577" class="side-link mt-3">Call 717-336-6577</a>
                        </nav>
                        <div class="menu-scene" aria-hidden="true">
                            ${window.drawHotDog?.("dance", 0) ?? ""}
                            <img src="/assets/scenes/truck.webp" alt="" width="458" height="290" loading="lazy">
                        </div>
                    </div>
                </dialog>
            </header>
            <button type="button" id="menu-tab" class="menu-tab" aria-haspopup="dialog" aria-controls="menu">All pages</button>
            <main id="main" tabindex="-1" class="flex-1 outline-none">
            ${pageContent}${waysOut()}
            </main>
            <!-- The three newest blog posts: js/blog.js -->
            <latest-posts></latest-posts>
            ${window.hotDogStage?.() ?? ""}
            <footer class="bg-navy text-parchment font-body">
                <!-- Licenses and memberships -->
                <div class="licenses">
                    <h2>Fully licensed &amp; registered</h2>
                    <ul>
                        <li><img src="/assets/licenses/usda.webp" alt="USDA" width="291" height="200"></li>
                        <li><img src="/assets/licenses/aamp.webp" alt="American Association of Meat Processors" width="451" height="200"></li>
                        <li><img src="/assets/licenses/pamp.webp" alt="Pennsylvania’s Meat Processors (PAMP)" width="367" height="240"></li>
                    </ul>
                </div>
                <div class="max-w-7xl mx-auto px-6 lg:px-12 pt-8 md:pt-10 pb-6">

                    <!-- Main footer -->
                    <div class="grid grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[1.4fr_0.8fr_1.1fr] gap-x-8 gap-y-8 lg:gap-12">

                        <!-- Brand statement -->
                        <div class="col-span-2 lg:col-span-1 flex items-center lg:items-start gap-4 lg:gap-6">
                            <a href="/index.html" class="w-28 md:w-44 shrink-0">
                                <img src="/assets/photos/logo.webp"
                                    alt="Denver Meat Co. — Hippey's"
                                    width="1842" height="854" loading="lazy"
                                    class="w-full h-auto">
                            </a>
                            <p class="font-heading text-cream text-subhead text-balance min-w-0">Smoked with wood. Made in Denver, PA.</p>
                        </div>
                        <!-- Explore -->
                        <nav aria-label="Footer">
                            <h2 class="font-secondary font-bold text-rust-light text-body uppercase tracking-wider mb-2">Explore</h2>
                            <ul class="text-body">
                                <li><a href="/where-to-buy.html" class="footer-link">Where to Buy</a></li>
                                <li><a href="/recipes.html" class="footer-link">Recipes</a></li>
                                <li><a href="/blog.html" class="footer-link">Blog</a></li>
                                <li><a href="/factory-sale.html" class="footer-link">Factory Sale</a></li>
                                <li><a href="/faqs.html" class="footer-link">FAQs</a></li>
                                <li><a href="/service-area.html" class="footer-link">Areas We Serve</a></li>
                                <li><a href="/reviews.html" class="footer-link">Reviews</a></li>
                                <li><a href="/wholesale.html" class="footer-link">For Retailers</a></li>
                                <li><a href="/contact.html" class="footer-link">Contact</a></li>
                            </ul>
                        </nav>
                        <!-- Contact information -->
                        <div id="contact">
                            <h2 class="font-secondary font-bold text-rust-light text-body uppercase tracking-wider mb-2">Come visit us</h2>
                            <address class="text-body not-italic">
                                <p>350 Railroad St.<br>Denver, PA 17517</p>
                                <p class="mt-2">
                                    <a href="tel:+17173366577" class="footer-link">717-336-6577</a><br class="pointer-coarse:hidden">
                                    <a href="mailto:mattf@hippeysmeats.com" class="footer-link wrap-anywhere">mattf@<wbr>hippeysmeats.com</a>
                                </p>
                            </address>
                        </div>
                    </div>
${hasOwnForm ? "" : `
                    <!-- Sign-up: js/signup.js shows the form once the Google Sheet is connected (signup/README.md) -->
                    <div class="mt-8 pt-6 border-t border-parchment/25">
                        <div data-signup-off class="flex flex-col md:flex-row md:items-center justify-between gap-x-10 gap-y-3">
                            <p class="font-heading text-cream text-subhead text-balance">Hear about our next factory sale</p>
                            <a href="https://www.facebook.com/HippeysMeats" class="btn btn-accent hover:border-cream shrink-0"><span>Follow us on Facebook</span></a>
                        </div>
                        <div data-signup-on hidden>
                            <form data-signup class="flex flex-col md:flex-row md:items-center justify-between gap-x-10 gap-y-3">
                                <label for="newsletter-email" class="font-heading text-cream text-subhead text-balance">Hear about our next factory sale</label>
                                <span class="flex flex-col xs:flex-row gap-3 xs:gap-0 md:w-[27rem]">
                                    <input
                                        id="newsletter-email"
                                        type="email"
                                        name="email"
                                        autocomplete="email"
                                        spellcheck="false"
                                        placeholder="name@example.com"
                                        required
                                        class="w-full min-w-0 px-4 py-3 bg-cream border border-cream
                                            text-navy font-body text-body placeholder:text-charcoal/75"
                                    >
                                    <button type="submit" class="btn btn-accent hover:border-cream shrink-0">
                                        <span>Notify me</span>
                                    </button>
                                </span>
                            </form>
                        </div>
                    </div>`}

                    <!-- TODO: add an Instagram link once its URL exists -->
                    <div class="mt-6 pt-4 border-t border-parchment/25 flex flex-col lg:flex-row justify-between lg:items-center gap-x-8 gap-y-2 text-small">
                        <p>Serving Denver, Pittsburgh, Philadelphia, Baltimore, Washington, D.C. and New York</p>
                        <p class="flex flex-wrap items-center gap-x-5">
                            <span>© 2026 Denver Meat Co.</span>
                            <a href="/privacy-policy.html" class="footer-link inline-flex items-center min-h-11">Privacy Policy</a>
                            <a href="/cookie-policy.html" class="footer-link inline-flex items-center min-h-11">Cookie Policy</a>
                            <a href="/terms-of-use.html" class="footer-link inline-flex items-center min-h-11">Terms of Use</a>
                            <a href="https://www.facebook.com/HippeysMeats" class="footer-link inline-flex items-center gap-2 min-h-11">
                                <svg class="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.6-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z"/></svg>
                                Facebook
                            </a>
                            <span class="font-secondary text-rust-light font-bold">#ILoveHippeys</span>
                        </p>
                    </div>

                </div>
            </footer>
        `;

        // Mark the current page in the header and the side menu
        // Cloudflare serves pages without ".html", so compare names without it
        const plain = path => path.replace(/\.html$/, "").replace(/\/$/, "") || "/index";
        const page = plain(location.pathname);

        this.querySelectorAll("header a").forEach(link => {
            if (plain(link.getAttribute("href")) === page) link.setAttribute("aria-current", "page");
        });

        // showModal() handles Escape, the focus trap and focus return
        // Home has its own big buttons: the two in the top bar show only while those are off screen
        if (isHome) {
            const bar = this.querySelector("#navbar"), seen = new Set();
            const watch = new IntersectionObserver(entries => {
                entries.forEach(({ target, isIntersecting }) => seen[isIntersecting ? "add" : "delete"](target));
                bar.classList.toggle("quiet", seen.size > 0);
            }, { rootMargin: `-${bar.offsetHeight}px 0px 0px` });
            this.querySelectorAll(".two-ways, .ways").forEach(ways => watch.observe(ways));
        }

        const menu = this.querySelector("#menu");

        this.querySelectorAll("#menu-open, #menu-tab").forEach(button => {
            button.addEventListener("click", () => menu.showModal());
        });

        // The hot dog waves each time he comes into view
        new IntersectionObserver(([entry]) => {
            entry.target.classList.toggle("hd-go", entry.isIntersecting);
        }, { root: menu, threshold: 0.4 }).observe(menu.querySelector(".menu-scene"));

        // A click on the menu itself is a click beside the panel
        menu.addEventListener("click", event => {
            if (event.target === menu || event.target.closest("#menu-close, a")) menu.close();
        });
    }
}

customElements.define('main-layout', MainLayout);
import("./blog.js");
import("./signup.js");
import("./analytics.js"); // counts visits, on denvermeats.com only
import("../comments/comments.js"); // review comments. To turn them off: comments/README.md
