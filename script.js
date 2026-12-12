const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
});

nav.addEventListener("click", function () {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", false);
});

const form = document.querySelector("#contact-form");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();
        const status = document.querySelector("#form-status");

        if (name === "" || email === "" || message === "") {
            status.textContent = "Please fill in all the fields.";
        } else if (!document.querySelector("#email").checkValidity()) {
            status.textContent = "Please enter a valid email address.";
        } else {
            status.textContent = "Opening your email app...";
            const body = message + "\n\nFrom: " + name + " (" + email + ")";
            window.location.href = "mailto:libitailabs@gmail.com?subject=Portfolio message&body=" + encodeURIComponent(body);
        }
    });
}