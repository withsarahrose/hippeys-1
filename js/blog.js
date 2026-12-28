// <latest-posts></latest-posts>: the three newest blog posts, above the footer
// of every page (placed once, in js/layout.js). data/posts.json is made by
// tools/blog/build.mjs. Blog pages and the front page show posts
// their own way, so it skips them.
function card(post) {
    const link = document.createElement("a");
    link.className = "post";
    link.href = `/blog/${post.slug}.html`;
    link.innerHTML = `
        <img alt="" width="600" height="400" loading="lazy">
        <span class="post-text">
            <span class="text-small"></span>
            <strong class="post-title"></strong>
        </span>`;
    link.querySelector("img").src = post.photo;
    link.querySelector(".text-small").textContent = post.month;
    link.querySelector(".post-title").textContent = post.title;
    return link;
}

customElements.define("latest-posts", class extends HTMLElement {
    async connectedCallback() {
        if (/^\/blog(\/|\.html$|$)/.test(location.pathname) || document.querySelector("blog-phone")) return;
        try {
            const response = await fetch(new URL("../data/posts.json", import.meta.url));
            if (!response.ok) throw new Error(`The list answered ${response.status}.`);
            const posts = (await response.json()).slice(0, 3);
            this.innerHTML = `
                <section class="bg-cream py-8 lg:py-10" aria-labelledby="blog-title">
                    <div class="max-w-7xl mx-auto px-6 lg:px-12">
                        <div class="flex flex-wrap items-center justify-between gap-x-6 mb-5 md:mb-6">
                            <h2 id="blog-title" class="font-heading text-headline leading-tight text-navy">From the blog</h2>
                            <a href="/blog.html" class="inline-flex items-center min-h-11 text-body text-navy underline decoration-rust underline-offset-4">See all posts</a>
                        </div>
                        <div class="posts"></div>
                    </div>
                </section>`;
            this.querySelector(".posts").append(...posts.map(card));
        } catch (error) {
            console.error("Blog posts:", error); // the section stays away
        }
    }
});
