function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    const toggleButton = document.querySelector(".menu-toggle");

    if (!navLinks || !toggleButton) {
        return;
    }

    const isExpanded = navLinks.classList.toggle("active");
    toggleButton.setAttribute("aria-expanded", isExpanded.toString());
}

const navLinks = document.getElementById("navLinks");
const toggleButton = document.querySelector(".menu-toggle");

if (navLinks && toggleButton) {
    toggleButton.addEventListener("click", toggleMenu);

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            toggleButton.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && navLinks.classList.contains("active")) {
            navLinks.classList.remove("active");
            toggleButton.setAttribute("aria-expanded", "false");
            toggleButton.focus();
        }
    });
}
