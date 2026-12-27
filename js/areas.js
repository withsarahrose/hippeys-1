// Service area pages: the hot dog with a town's sign, and
// <area-map town="ronks"></area-map>, a map of Lancaster County. He flies from
// the smokehouse to the page's town, or to each town in turn without one, and
// to any town that is pointed at. With reduced motion on he just stands there.
// Outlines: US Census Bureau, public domain. "at" is where he lands and "label"
// is the middle of the name, both in the map's own units (VIEW).
const VIEW = { x: 0, y: -90, width: 640, height: 690 };
const PLANT = [435.8, 98.9];
const AREAS = {
    "lancaster-county": { name: "Lancaster County", at: [365.8, 299.8], label: [262, 330],
        d: "M14.0 204.4L18.1 193.7L25.0 190.1L22.3 188.4L25.5 182.8L26.9 181.5L29.7 180.9L30.4 177.7L32.4 176.1L32.8 172.4L31.3 170.3L35.1 169.3L36.2 170.4L35.6 172.5L36.9 174.1L36.5 177.8L41.8 174.6L43.4 175.3L43.6 177.1L46.0 177.3L46.6 173.4L48.2 172.1L50.8 172.0L49.2 169.2L53.6 165.6L53.9 164.0L57.0 163.6L57.7 162.0L62.3 163.0L63.4 161.1L69.9 162.2L72.4 160.0L74.0 160.5L75.8 157.3L78.6 156.8L82.8 149.6L90.2 147.4L92.9 144.3L92.4 142.9L97.0 138.6L101.8 140.2L110.5 138.0L111.6 139.0L114.2 137.7L115.7 134.1L122.5 134.4L125.5 133.3L126.0 132.3L220.5 93.1L312.6 77.3L425.5 19.9L626.0 188.4L613.7 195.5L575.8 214.6L580.7 243.6L580.7 256.0L582.0 272.7L580.9 282.3L544.2 348.4L544.8 351.0L538.5 362.4L541.1 367.0L540.2 368.4L541.7 369.2L543.3 374.5L547.5 378.2L548.4 380.2L548.1 383.7L545.7 381.5L543.8 383.7L540.8 384.4L541.0 386.1L540.0 386.7L536.8 384.7L536.6 386.3L537.7 388.6L536.7 391.0L538.3 396.1L537.5 398.1L537.9 401.1L536.4 402.4L537.5 408.2L538.6 409.4L538.2 412.8L538.7 413.4L539.5 412.7L543.4 416.7L544.1 419.1L542.3 420.6L540.9 423.5L540.8 425.7L541.4 426.3L540.2 428.6L543.0 432.3L544.2 435.6L543.7 437.7L541.5 439.1L540.9 441.2L535.8 438.1L536.4 436.6L533.4 435.6L531.7 437.3L531.4 441.1L530.4 443.2L529.2 456.7L528.5 457.0L526.3 455.9L524.3 456.2L521.1 455.0L518.2 459.0L518.4 460.2L519.5 459.4L519.7 463.6L521.1 467.8L520.3 468.5L521.8 470.0L522.8 476.3L522.1 477.1L518.2 477.0L517.5 480.4L515.1 483.2L512.8 483.4L510.8 481.5L507.5 480.6L508.4 484.0L512.2 489.5L512.2 492.1L513.3 493.7L509.2 494.8L509.3 498.3L506.4 504.9L501.7 502.4L499.8 502.2L498.8 503.7L501.6 505.0L503.3 508.0L504.9 508.9L502.1 512.5L503.2 514.2L499.6 516.1L498.8 521.3L494.7 524.6L492.5 525.0L491.0 529.5L488.1 533.1L489.5 539.4L486.5 543.7L484.5 543.8L479.5 542.0L475.6 542.4L472.7 547.5L475.0 550.2L473.8 554.6L471.1 557.9L467.6 559.8L464.7 559.6L463.5 557.3L462.2 557.1L461.0 562.6L462.9 564.4L465.2 565.1L467.8 568.0L464.8 572.8L462.6 574.3L461.2 577.3L458.7 577.6L454.4 573.3L456.3 567.4L452.7 565.2L448.1 565.9L447.8 572.1L449.3 576.2L448.6 578.1L446.4 578.1L444.7 575.1L442.6 574.2L437.7 574.7L436.0 576.4L436.8 579.9L361.6 580.1L362.4 575.7L359.9 569.2L357.5 565.2L354.6 562.5L349.5 553.0L346.6 551.2L341.7 544.3L333.8 526.2L329.6 524.2L325.3 520.1L310.6 503.1L307.9 499.1L309.2 500.3L308.6 498.5L306.9 496.5L297.7 492.0L290.6 485.2L288.7 480.7L281.7 470.4L281.6 461.6L280.6 459.8L273.7 452.2L267.9 449.1L262.0 442.7L259.2 431.5L260.4 428.8L260.6 423.2L257.8 417.8L256.5 406.4L252.9 400.7L249.6 398.6L242.4 397.3L230.1 387.4L210.7 379.4L202.9 372.9L197.3 371.2L189.8 363.1L190.0 364.8L189.6 363.1L189.9 361.9L183.0 353.2L177.3 340.0L175.4 322.7L173.5 317.0L167.0 308.7L164.2 303.1L159.2 298.7L154.5 292.9L152.5 288.4L150.7 281.5L151.1 274.1L149.5 269.7L144.0 269.5L133.6 273.9L122.5 274.5L104.8 269.0L92.1 266.2L86.9 266.0L72.1 261.5L70.1 261.5L69.6 262.9L63.7 261.4L55.7 258.0L47.3 248.2L43.7 239.2L34.5 224.5L21.7 210.3Z" },
    "cocalico": { name: "Cocalico", at: [412.3, 90.3], label: [235, -22],
        d: "M490.7 74.5L498.9 81.4L494.8 84.7L480.8 84.7L479.6 85.3L479.5 94.3L480.3 94.0L480.5 95.7L482.1 98.1L483.2 95.1L485.3 95.9L485.9 95.0L489.8 96.5L487.7 101.4L487.6 100.9L486.5 102.4L485.9 107.1L486.4 108.3L483.4 114.6L482.3 115.1L482.6 116.5L481.4 120.5L476.9 125.4L473.5 124.5L470.9 126.1L469.1 126.3L459.9 134.2L463.6 139.6L462.8 139.8L463.7 141.4L462.6 147.9L469.6 147.7L471.6 148.9L471.9 150.7L466.8 160.8L458.8 155.3L458.0 157.8L454.7 152.5L450.0 150.6L446.0 147.3L445.3 145.2L438.6 140.6L437.0 137.7L432.0 137.2L428.7 133.5L425.1 132.7L417.1 120.2L414.4 118.4L402.2 122.2L401.8 118.8L400.4 118.7L400.8 118.0L399.8 115.5L400.9 110.3L400.1 109.3L397.3 109.6L395.2 106.4L394.0 102.3L392.3 102.5L390.3 101.2L388.7 95.0L390.1 93.6L388.5 90.7L387.1 89.6L383.6 90.4L381.7 87.7L380.4 87.0L379.9 84.2L378.3 83.4L379.5 80.9L378.8 75.5L383.6 70.9L382.2 41.8L425.5 19.9ZM430.2 107.1L433.8 102.6L435.1 104.3L438.7 101.9L440.7 104.3L444.3 102.2L443.4 99.6L444.2 98.4L443.9 95.4L442.9 94.4L440.9 94.0L440.0 95.5L439.2 95.3L443.5 89.3L442.2 87.7L440.5 89.2L434.9 85.0L434.6 88.9L437.6 89.0L436.3 90.7L431.3 90.8L431.3 93.8L429.2 97.2L429.8 98.0L426.8 101.5L420.8 103.8L420.2 105.3L421.3 107.7L423.4 109.1L426.4 107.0L427.5 107.9Z" },
    "ephrata": { name: "Ephrata", at: [410.9, 146.9], label: [215, 150],
        d: "M384.3 130.5L386.6 128.0L388.4 130.3L392.3 130.4L391.5 133.5L392.6 133.5L395.6 136.2L399.2 134.7L399.4 132.8L399.9 136.4L402.8 138.2L402.2 136.2L404.3 139.3L403.5 139.9L407.1 139.4L406.7 137.3L410.3 134.2L413.0 133.1L413.7 134.0L411.8 134.6L411.6 137.4L412.6 140.4L411.9 141.6L413.6 142.4L416.3 140.9L418.5 142.8L419.8 145.7L425.5 144.4L427.3 144.7L428.1 148.5L425.1 149.5L425.4 150.2L420.2 153.1L419.0 148.9L416.9 149.5L412.7 153.7L412.0 155.8L414.0 155.9L414.8 156.9L413.5 158.4L416.2 158.9L413.0 161.8L411.4 161.5L410.1 158.6L409.1 159.3L406.9 155.8L404.1 156.3L404.6 157.2L404.0 158.1L406.5 156.9L407.0 157.8L406.0 158.3L406.4 159.7L404.3 159.4L403.5 157.8L402.4 158.4L402.0 157.6L400.2 157.4L398.5 158.6L396.9 157.7L397.8 156.9L397.7 155.2L394.7 156.5L394.2 158.5L395.8 158.8L393.3 161.1L391.2 162.0L393.0 164.3L390.5 164.7L389.8 163.3L390.7 162.8L389.8 162.5L391.7 158.5L388.8 158.1L389.0 155.7L390.5 152.2L392.2 152.1L392.1 149.9L394.1 149.6L394.8 148.0L393.7 147.6L394.6 145.8L391.4 146.1L391.7 144.5L390.1 144.5L390.2 140.8L389.3 140.5L389.8 138.3L386.2 135.3L387.6 133.5L386.9 132.2L387.8 131.5L385.8 129.4Z" },
    "stevens": { name: "Stevens", at: [416.3, 116.4], label: [560, 130],
        d: "M404.1 116.8L407.2 114.4L410.9 106.9L411.8 108.3L414.2 108.7L417.3 111.0L417.8 109.9L421.3 107.7L423.4 109.1L426.4 107.0L428.5 109.2L427.6 116.1L428.4 116.9L427.7 117.8L431.7 122.2L427.1 123.4L421.1 126.3L417.1 120.2L414.4 118.4L406.6 120.8Z" },
    "denver": { name: "Denver", at: [435.8, 98.9], label: [556, -10],
        d: "M420.8 103.8L426.8 101.5L429.8 98.0L429.2 97.2L431.3 93.8L431.3 90.8L436.3 90.7L437.6 89.0L434.6 88.9L434.9 85.0L440.5 89.2L442.2 87.7L443.5 89.3L439.2 95.3L440.0 95.5L440.9 94.0L442.9 94.4L443.9 95.4L444.2 98.4L443.4 99.6L444.3 102.2L440.7 104.3L438.7 101.9L435.1 104.3L433.8 102.6L430.2 107.1L427.5 107.9L426.4 107.0L423.4 109.1L421.3 107.7L420.2 105.3Z" },
    "ronks": { name: "Ronks", at: [412.4, 292.7], label: [545, 325],
        d: "M403.0 287.1L410.8 285.5L419.9 293.7L413.9 296.1L415.5 301.6L409.2 299.9L411.7 297.9L407.7 294.5Z" },
};
const still = matchMedia("(prefers-reduced-motion: reduce)");
const wait = ms => new Promise(done => setTimeout(done, ms));
const place = ({ lat, lng }) => [(lng - -76.74102) * 721.49, (40.33708 - lat) * 942.1];
const percent = ([x, y]) => `left:${((x - VIEW.x) / VIEW.width * 100).toFixed(2)}%;top:${((y - VIEW.y) / VIEW.height * 100).toFixed(2)}%`;

/* The hot dog beside the town's shape */
for (const spot of document.querySelectorAll(".area-dog")) {
    const words = spot.dataset.sign;
    spot.innerHTML = window.drawHotDog?.([words, Math.min(64, 330 / words.length)], 0) ?? "";
    if (still.matches) continue;
    const perform = () => {
        if (spot.getAnimations({ subtree: true }).some(a => a.playState === "running")) return;
        spot.classList.remove("area-wait", "hd-go");
        spot.getBoundingClientRect(); // restarts the animations
        spot.classList.add("hd-go");
    };
    spot.classList.add("area-wait");
    new IntersectionObserver((entries, observer) => {
        // The loading curtain covers him at first
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        const start = () => document.documentElement.classList.contains("hd-wait") ? setTimeout(start, 100) : perform();
        start();
        for (const type of ["mouseenter", "click"]) spot.parentElement.addEventListener(type, perform);
    }, { threshold: 0.3 }).observe(spot);
}

customElements.define("area-map", class extends HTMLElement {
    connectedCallback() {
        const town = this.getAttribute("town");
        const areas = Object.entries(AREAS);
        this.innerHTML = `
            <svg viewBox="${Object.values(VIEW).join(" ")}" aria-hidden="true">
                ${areas.map(([key, { d }]) => `<path data-area="${key}" class="area ${key === town ? "area-here" : ""}" fill-rule="evenodd" d="${d}"/>`).join("")}
                <g class="area-stores"></g>
                ${areas.filter(([key]) => key !== "lancaster-county").map(([, { at, label }]) => `<path class="area-lead" d="M${label}L${at}"/>`).join("")}
                <circle class="area-plant" cx="${PLANT[0]}" cy="${PLANT[1]}" r="8"/>
            </svg>
            <div class="area-hero" aria-hidden="true"><div class="area-hop">${window.drawHotDog?.("dance", 0) ?? ""}</div></div>
            <nav aria-label="Areas on the map">${areas.map(([key, { name, label }]) =>
                `<a href="/service-area/${key}.html" data-area="${key}" style="${percent(label)}" ${key === town ? 'aria-current="page"' : ""}>${name}</a>`).join("")}</nav>
            <p class="area-key">Blue dot: our smokehouse. White dots: stores that sell Hippey’s.</p>`;

        this.hero = this.querySelector(".area-hero");
        this.hop = this.querySelector(".area-hop");
        this.at = PLANT;
        this.flight = 0;
        this.stand(PLANT);
        this.addStores();

        for (const link of this.querySelectorAll("a")) {
            const go = () => this.flyTo(link.dataset.area);
            link.addEventListener("pointerenter", go);
            link.addEventListener("focus", go);
        }
        for (const shape of this.querySelectorAll("path[data-area]")) {
            shape.addEventListener("click", () => this.querySelector(`a[data-area="${shape.dataset.area}"]`).click());
            shape.addEventListener("pointerenter", () => this.flyTo(shape.dataset.area));
        }

        if (still.matches) return void this.flyTo(town ?? "denver");
        new IntersectionObserver(async (entries, observer) => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            observer.disconnect();
            while (document.documentElement.classList.contains("hd-wait")) await wait(100);
            await wait(500);
            if (this.flight) return; // someone is already pointing at a town
            for (const key of town ? [town] : ["ronks", "lancaster-county", "ephrata", "denver"]) {
                if (!await this.flyTo(key)) return;
                const mine = this.flight;
                await wait(500);
                if (mine !== this.flight) return;
            }
        }, { threshold: 0.4 }).observe(this);
    }

    stand([x, y]) {
        this.hero.style.transform = `translate(${(x - VIEW.x) / VIEW.width * 100}cqw, ${(y - VIEW.y) / VIEW.width * 100}cqw)`;
    }

    async addStores() {
        try {
            const response = await fetch(new URL("../data/stores.json", import.meta.url));
            if (!response.ok) throw new Error("Unable to load stores.");
            const county = this.querySelector('path[data-area="lancaster-county"]');
            const svg = this.querySelector("svg");
            const dots = (await response.json()).map(place).filter(([x, y]) =>
                county.isPointInFill(Object.assign(svg.createSVGPoint(), { x, y })));
            this.querySelector(".area-stores").innerHTML = dots.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/>`).join("");
        } catch (error) {
            console.error("Error loading the area map's stores:", error); // the map still works
        }
    }

    async flyTo(key) {
        const mine = ++this.flight;
        for (const part of this.querySelectorAll("[data-area]")) part.classList.toggle("area-on", part.dataset.area === key);
        // Pointing elsewhere mid-flight turns him around from where he is
        const width = this.hero.offsetParent.getBoundingClientRect().width;
        const now = new DOMMatrix(getComputedStyle(this.hero).transform);
        const from = [now.e / width * VIEW.width + VIEW.x, now.f / width * VIEW.width + VIEW.y];
        const to = AREAS[key].at;
        for (const part of [this.hero, this.hop]) part.getAnimations().forEach(a => a.cancel());
        const before = `translate(${now.e}px, ${now.f}px)`;
        this.stand(to);
        this.classList.remove("hd-go");
        if (still.matches) return true;

        const far = Math.hypot(from[0] - to[0], from[1] - to[1]) / VIEW.width * 100;
        if (far > 0.5) {
            const side = to[0] > from[0] ? -1 : 1; // his cape trails right, so he faces left
            const time = { duration: 420 + far * 14, easing: "ease-in-out" };
            this.hero.classList.add("map-flying");
            this.hop.style.transform = `scaleX(${side})`;
            this.hop.animate([
                { transform: `scaleX(${side}) rotate(0deg)` },
                { transform: `translateY(${-4 - far * 0.16}cqw) scaleX(${side}) rotate(${-Math.min(48, 14 + far)}deg)`, offset: 0.4 },
                { transform: `scaleX(${side}) rotate(0deg)` },
            ], time);
            await this.hero.animate([{ transform: before }, { transform: this.hero.style.transform }], time).finished.catch(() => {});
            if (mine !== this.flight) return false;
            this.hero.classList.remove("map-flying");
        }
        this.getBoundingClientRect();
        this.classList.add("hd-go"); // a dance where he lands
        return true;
    }
});
