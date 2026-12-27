// Sends factory sale sign-ups and contact messages to a Google Sheet. Runs on
// Cloudflare. Browser side: js/signup.js, js/contact.js. Setup: signup/README.md
import comments, { Comments } from "../comments/worker.js";
export { Comments };

const reply = (body, status = 200) =>
    Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

const EMAIL = /^[a-z0-9][\w.%+'-]*@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

const PRODUCTS = ["", "Ring Bologna", "Franks", "Meat Sticks"];
const REASONS = ["Question", "Wholesale", "Factory sale", "Other"];

const text = (value, most) => typeof value === "string" ? value.trim().slice(0, most) : "";

async function readBody(request) {
    if (Number(request.headers.get("Content-Length") ?? Infinity) > 15000) return null;
    try { return await request.json(); } catch { return null; }
}

// What goes to the sheet, or null if something needed is missing
function readForm(path, body) {
    const email = text(body?.email, 300);
    if (email.length > 254 || !EMAIL.test(email)) return null;
    if (path === "/api/signup") return { type: "signup", email, name: text(body.first_name, 60) };
    const name = text(body.name, 80), message = text(body.message, 3000);
    if (!name || !message || !REASONS.includes(body.reason) || !PRODUCTS.includes(body.product ?? "")) return null;
    return { type: "message", email, name, message, reason: body.reason, product: body.product ?? "", phone: text(body.phone, 40) };
}

async function receive(path, request, env) {
    // The pages ask this first: the forms only send once the sheet is connected
    if (request.method === "GET" && path === "/api/signup") return reply({ open: Boolean(env.SIGNUP_SHEET_URL) });
    if (request.method !== "POST") return reply({ error: "Not found" }, 404);
    // Only pages on this site may send
    if (request.headers.get("Origin") !== new URL(request.url).origin) return reply({ error: "Not allowed" }, 403);
    if (!env.SIGNUP_SHEET_URL) return reply({ error: "Not connected" }, 503);

    const visitor = request.headers.get("CF-Connecting-IP") ?? "local";
    if (env.SIGNUP_LIMIT && !(await env.SIGNUP_LIMIT.limit({ key: visitor })).success) return reply({ error: "Too many" }, 429);

    const body = await readBody(request);
    if (body?.website) return reply({ ok: true }); // a field people cannot see: only bots fill it in
    const entry = readForm(path, body);
    if (!entry) return reply({ error: "Check the form" }, 400);

    try {
        const answer = await fetch(env.SIGNUP_SHEET_URL, {
            method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry),
            signal: AbortSignal.timeout(15000),
        });
        if ((await answer.json()).ok === true) return reply({ ok: true }, 201);
        throw new Error("The sheet did not save it.");
    } catch (error) {
        console.error(`${path}:`, error.message); // never what the person typed
        return reply({ error: "Not saved" }, 502);
    }
}

export default {
    fetch(request, env, ctx) {
        const { pathname } = new URL(request.url);
        if (pathname === "/api/signup" || pathname === "/api/contact") return receive(pathname, request, env);
        return comments.fetch(request, env, ctx);
    },
};
