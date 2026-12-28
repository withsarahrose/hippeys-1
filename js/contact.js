// The contact form. Once the Google Sheet is connected (signup/README.md), a
// message is saved there and emailed to us. Until then it opens the visitor's
// email app with the details filled in.
const form = document.getElementById("contact-form");
const how = document.getElementById("contact-how");
const note = document.getElementById("contact-note");
const button = form.querySelector("[type=submit]");

// Buttons for stores and restaurants open the form with "Wholesale" chosen
if (new URLSearchParams(location.search).get("reason") === "wholesale") form.elements.reason.value = "Wholesale";

const connected = fetch("/api/signup")
    .then(response => response.ok ? response.json() : {})
    .then(({ open }) => { if (open) how.hidden = true; return Boolean(open); })
    .catch(() => false);

// People never see this field; bots fill it in
const trap = document.createElement("input");
Object.assign(trap, { name: "website", hidden: true, tabIndex: -1, autocomplete: "off" });
form.append(trap);

function openEmail(data) {
    const body = [
        `Name: ${data.name}`, `Email: ${data.email}`, `Phone: ${data.phone || "Not provided"}`,
        `Product: ${data.product || "No particular one"}`, "", data.message,
    ].join("\r\n");
    location.href = `${form.action}?subject=${encodeURIComponent(data.reason)}&body=${encodeURIComponent(body)}`;
}

form.addEventListener("submit", async event => {
    event.preventDefault();
    if (button.disabled) return;
    const data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    try {
        if (!await connected) return openEmail(data);
        note.textContent = "Sending…";
        const response = await fetch("/api/contact", {
            method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
        });
        if (!response.ok) throw Object.assign(new Error(`Contact answered ${response.status}.`), { status: response.status });
        form.hidden = true;
        note.textContent = "Thanks, we got your message. We’ll get back to you.";
    } catch (error) {
        console.error("Contact:", error);
        note.textContent = error.status === 400 ? "Please check your name, email address and message."
            : error.status === 429 ? "Too many tries. Wait a minute, then try again."
            : "That didn’t go through. Your words are still here. Try again, or call us at 717-336-6577.";
    } finally {
        button.disabled = false;
    }
});

// The packs drop in and the hot dog (js/dogs.js) jumps up and waves, then again
// on hover or tap. With reduced motion on they just stand there.
const lineUp = document.querySelector(".line-up");
const dog = lineUp.querySelector(".line-dog");
dog.innerHTML = window.drawHotDog?.("dance", 0) ?? "";

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const perform = () => {
        if (lineUp.getAnimations({ subtree: true }).some(a => a.playState === "running")) return;
        lineUp.classList.remove("line-wait", "line-go");
        dog.classList.remove("hd-go");
        lineUp.getBoundingClientRect(); // restarts the animations
        lineUp.classList.add("line-go");
        dog.classList.add("hd-go");
    };
    lineUp.classList.add("line-wait");
    // Wait for the loading curtain to lift
    const root = document.documentElement;
    const start = () => {
        if (root.classList.contains("hd-wait")) return setTimeout(start, 100);
        perform();
        for (const type of ["mouseenter", "click"]) lineUp.addEventListener(type, perform);
    };
    start();
}
