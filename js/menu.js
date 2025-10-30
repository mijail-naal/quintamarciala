/* -------------------- */
/* --- MOBILE NAVIGATION (ACCESSIBLE) --- */
/* -------------------- */

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
    const navLinks = document.querySelectorAll(".nav-link");

    const toggleMobileMenu = () => {
        const isMenuOpen = hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");

        hamburger.setAttribute("aria-expanded", isMenuOpen);
        hamburger.setAttribute("aria-label", isMenuOpen ? "Close navigation menu" : "Open navigation menu");
    };

    const closeMobileMenu = () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");
    };

    hamburger.addEventListener("click", toggleMobileMenu);
    // navLinks.forEach(link => link.addEventListener("click", closeMobileMenu));
    
    // Add click event listeners to each nav link
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            // Check if the clicked link is a dropdown toggle.
            // If it is, we do NOT want to close the main mobile menu.
            if (link.classList.contains('dropdown-toggle')) {
                return; // Stop the function here
            }

            // If it's a regular link, close the mobile menu as normal.
            closeMobileMenu();
        });
    });
}