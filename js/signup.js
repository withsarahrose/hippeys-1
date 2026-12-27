// Factory sale sign-up forms: <form data-signup> inside a hidden [data-signup-on].
// They take the place of [data-signup-off] once the Google Sheet is connected.
// See signup/README.md
const API = "/api/signup";

function setUp(form) {
    // People never see this field; bots fill it in
    const trap = document.createElement("input");
    trap.name = "website";
    trap.hidden = true;
    trap.tabIndex = -1;
    trap.autocomplete = "off";
    const note = document.createElement("p");
    note.className = "signup-note";
    note.setAttribute("role", "status");
    form.append(trap);
    form.after(note);
    const button = form.querySelector("[type=submit]");

    form.addEventListener("submit", async event => {
        event.preventDefault();
        if (button.disabled) return;
        button.disabled = true;
        note.textContent = "Sending…";
        try {
            const response = await fetch(API, {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
            });
            if (!response.ok) throw Object.assign(new Error(`Sign-up answered ${response.status}.`), { status: response.status });
            form.hidden = true;
            note.textContent = "You’re on the list. We’ll email you the next sale date.";
        } catch (error) {
            console.error("Sign-up:", error);
            button.disabled = false;
            note.textContent = error.status === 400 ? "That email address doesn’t look right. Please check it."
                : error.status === 429 ? "Too many tries. Wait a minute, then try again."
                : "That didn’t go through. Please try again, or call us at 717-336-6577.";
        }
    });
}

async function start() {
    const response = await fetch(API);
    if (!response.ok || !(await response.json()).open) return;
    document.querySelectorAll("form[data-signup]").forEach(setUp);
    document.querySelectorAll("[data-signup-off]").forEach(part => { part.hidden = true; });
    document.querySelectorAll("[data-signup-on]").forEach(part => { part.hidden = false; });
}

start().catch(() => { /* the Facebook button stays */ });
