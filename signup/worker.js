// Sends factory sale sign-ups to a Google Sheet. Runs on Cloudflare.
// Browser side: js/signup.js. Setup: signup/README.md
import comments, { Comments } from "../comments/worker.js";
export { Comments };

const reply = (body, status = 200) =>
    Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

const EMAIL = /^[a-z0-9][\w.%+'-]*@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

async function readBody(request) {
    if (Number(request.headers.get("Content-Length") ?? Infinity) > 2000) return null;
    try { return await request.json(); } catch { return null; }
}

async function signUp(request, env) {
    // The forms only show once the sheet is connected
    if (request.method === "GET") return reply({ open: Boolean(env.SIGNUP_SHEET_URL) });
    if (request.method !== "POST") return reply({ error: "Not found" }, 404);
    // Only pages on this site may sign people up
    if (request.headers.get("Origin") !== new URL(request.url).origin) return reply({ error: "Not allowed" }, 403);
    if (!env.SIGNUP_SHEET_URL) return reply({ error: "Not connected" }, 503);

    const visitor = request.headers.get("CF-Connecting-IP") ?? "local";
    if (env.SIGNUP_LIMIT && !(await env.SIGNUP_LIMIT.limit({ key: visitor })).success) return reply({ error: "Too many" }, 429);

    const body = await readBody(request);
    if (body?.website) return reply({ ok: true }); // a field people cannot see: only bots fill it in
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const name = typeof body?.first_name === "string" ? body.first_name.trim().slice(0, 60) : "";
    if (email.length > 254 || !EMAIL.test(email)) return reply({ error: "Check the email address" }, 400);

    try {
        const answer = await fetch(env.SIGNUP_SHEET_URL, {
            method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, name }),
            signal: AbortSignal.timeout(15000),
        });
        if ((await answer.json()).ok === true) return reply({ ok: true }, 201);
        throw new Error("The sheet did not save it.");
    } catch (error) {
        console.error("Sign-up:", error.message); // never the email address
        return reply({ error: "Not saved" }, 502);
    }
}

export default {
    fetch(request, env, ctx) {
        if (new URL(request.url).pathname === "/api/signup") return signUp(request, env);
        return comments.fetch(request, env, ctx);
    },
};
