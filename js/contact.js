// The contact form opens an email with the details filled in
// The shared layout rebuilds the page content before DOMContentLoaded.
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    form.addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(form);
        const body = [
            "Name: " + data.get("name"),
            "Email: " + data.get("email"),
            "Phone: " + (data.get("phone") || "Not provided"),
            "",
            data.get("message")
        ].join("\r\n");
        location.href = form.action + "?subject=" + encodeURIComponent(data.get("reason"))
            + "&body=" + encodeURIComponent(body);
    });
});
