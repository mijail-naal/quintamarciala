/* -------------------- */
/* --- 1. MOBILE NAVIGATION (ACCESSIBLE) --- */
/* -------------------- */

// Select the DOM elements we need to work with
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Function to toggle the mobile menu
const toggleMobileMenu = () => {
    const isMenuOpen = hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");

    if (isMenuOpen) {
        hamburger.setAttribute("aria-expanded", "true");
        hamburger.setAttribute("aria-label", "Close navigation menu");
    } else {
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");
    }
};

// Add a click event listener to the hamburger icon
hamburger.addEventListener("click", toggleMobileMenu);

// Function to close the mobile menu
const closeMobileMenu = () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open navigation menu");
};

// Add click event listeners to each nav link to close the menu when a link is clicked
navLinks.forEach(link => link.addEventListener("click", closeMobileMenu));


/* -------------------- */
/* --- 2. STICKY NAVIGATION ON SCROLL (OPTIMIZED) --- */
/* -------------------- */

const header = document.querySelector(".header");
// Select the first section of the main content on any page
const firstSection = document.querySelector("main > section:first-of-type");

// Set up the observer options
const observerOptions = {
    root: null, // Use the viewport as the container
    threshold: 0,
    // Trigger when the top of the section is 100px above the viewport top
    rootMargin: "-100px 0px 0px 0px" 
};

// Create the observer
const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // If the section is NOT intersecting (i.e., it's scrolled up out of view),
        // add the 'scrolled' class. Otherwise, remove it.
        if (!entry.isIntersecting) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}, observerOptions);

// Start observing the first section
if (firstSection) {
    headerObserver.observe(firstSection);
}

// Add a scroll event listener to the window
// window.addEventListener("scroll", handleScroll);  // No deja renderizar la imagenes pues  handleScroll no existe en el nuevo código optimizado


/* -------------------- */
/* --- 3. LAZY LOADING FOR IMAGES --- */
/* -------------------- */

document.addEventListener("DOMContentLoaded", () => {
    // Select all images with the 'lazy' class
    const lazyImages = document.querySelectorAll('img.lazy');

    // Set up the Intersection Observer
    const lazyImageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Check if the image is intersecting the viewport
            if (entry.isIntersecting) {
                const lazyImage = entry.target;
                // Replace src with data-src
                lazyImage.src = lazyImage.dataset.src;
                // Remove the lazy class to prevent re-observing
                lazyImage.classList.remove('lazy');
                // Stop observing this image
                observer.unobserve(lazyImage);
            }
        });
    });

    // Observe each lazy image
    lazyImages.forEach(image => {
        lazyImageObserver.observe(image);
    });
});