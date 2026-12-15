
document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("open");

        const menuIsOpen = navLinks.classList.contains("open");

        menuButton.setAttribute("aria-expanded", menuIsOpen);

        menuButton.textContent = menuIsOpen ? "✕" : "☰";

    });

    const yearElement = document.querySelector("#year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
