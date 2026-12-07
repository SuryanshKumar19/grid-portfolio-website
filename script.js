// Wait until the HTML page is ready before selecting elements.
document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE MENU: open or close the navigation links.
    const menuButton = document.getElementById("menuButton");
    const navbar = document.getElementById("navbar");

    menuButton.addEventListener("click", function () {
        navbar.classList.toggle("show");

        // Update accessibility information for screen readers.
        const menuIsOpen = navbar.classList.contains("show");
        menuButton.setAttribute("aria-expanded", menuIsOpen);

        // Change the icon to make the current state clear.
        menuButton.textContent = menuIsOpen ? "✕" : "☰";
    });

    // Close the mobile menu after the visitor selects a navigation link.
    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navbar.classList.remove("show");
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        });
    });

    // 2. THEME SWITCH: change between dark and light appearance.
    const themeButton = document.getElementById("themeButton");

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("light-theme");

        const lightModeIsOn = document.body.classList.contains("light-theme");
        themeButton.textContent = lightModeIsOn ? "☾ Dark" : "☀ Light";
    });

    // 3. CURRENT YEAR: update the footer automatically.
    const yearElement = document.getElementById("currentYear");
    yearElement.textContent = new Date().getFullYear();

});
