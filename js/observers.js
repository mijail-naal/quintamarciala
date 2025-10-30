/* -------------------- */
/* --- OBSERVERS FOR PERFORMANCE --- */
/* -------------------- */

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. STICKY NAVIGATION OBSERVER ---
    const header = document.querySelector(".header");
    const firstSection = document.querySelector("main > section:first-of-type");

    if (header && firstSection) {
        const observerOptions = {
            root: null,
            threshold: 0,
            rootMargin: "-100px 0px 0px 0px" 
        };

        const headerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                header.classList.toggle('scrolled', !entry.isIntersecting);
            });
        }, observerOptions);

        headerObserver.observe(firstSection);
    }

 
});