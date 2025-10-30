/* ==========================================================================
   SIMPLE REVIEW SLIDER
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const slider = document.querySelector(".review-slider");
    if (!slider) return; // Don't run if the slider isn't on the page

    const slides = document.querySelectorAll(".review-slide");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    let currentIndex = 0;

    const showSlide = (index) => {
        // Check for bounds
        if (index >= slides.length) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = slides.length - 1;
        } else {
            currentIndex = index;
        }
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    nextBtn.addEventListener("click", () => {
        showSlide(currentIndex + 1);
    });

    prevBtn.addEventListener("click", () => {
        showSlide(currentIndex - 1);
    });
});