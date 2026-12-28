// The page around every recipe and blog post, used by recipes/build.mjs and blog/build.mjs
export const SITE = "https://denvermeats.com";
export const esc = text => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export const page = ({ made, path, title, search = `${title} | Hippey’s`, about, image, scripts = [], data = "", body }) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- ${made} -->
    <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/alfa-slab-one.woff2" crossorigin>
    <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/rokkitt.woff2" crossorigin>
    <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/unna.woff2" crossorigin>
    <link rel="stylesheet" href="/tailwind.css">
    <link rel="preload" as="image" href="/assets/photos/mascot.webp">
    <script src="/js/dogs.js" defer blocking="render"></script>
    <script src="/js/layout.js" defer blocking="render"></script>
    <script src="/js/motion.js" type="module"></script>
${scripts.map(name => `    <script src="/js/${name}.js" type="module"></script>\n`).join("")}    <title>${esc(search)}</title>
    <meta name="description" content="${esc(about)}">
    <meta property="og:type" content="${data ? "article" : "website"}">
    <meta property="og:site_name" content="Hippey’s">
    <meta property="og:title" content="${esc(search)}">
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
