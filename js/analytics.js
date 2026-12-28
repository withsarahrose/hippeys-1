// Google Analytics, on denvermeats.com only: the draft and test copies are never
// counted. Loaded on every page by js/layout.js. The ID is the one the old
// WordPress site used, so the numbers carry on.
const ID = "G-S8HZT9NXVP";

if (/^(www\.)?denvermeats\.com$/.test(location.hostname)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag("js", new Date());
    // Visitor counts only: nothing is shared for ads
    gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    document.head.append(script);
}
