/* ==========================================================================
   ROOM SLIDER SCRIPT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const sliders = document.querySelectorAll(".room-slider-container");

    sliders.forEach(slider => {
        const wrapper = slider.querySelector(".room-slider-wrapper");
        const slides = slider.querySelectorAll(".room-slide");
        const prevBtn = slider.querySelector(".slider-nav.prev");
        const nextBtn = slider.querySelector(".slider-nav.next");
        const paginationContainer = slider.querySelector(".slider-pagination");

        if (slides.length <= 1) return; // Don't initialize slider if there's only one slide

        let currentIndex = 0;
        let dots = [];

        // Create pagination dots
        slides.forEach((_, i) => {
            const dot = document.createElement("button");
            dot.classList.add("pagination-dot");
            dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
            if (i === 0) dot.classList.add("active");
            
            dot.addEventListener("click", () => {
                goToSlide(i);
            });

            paginationContainer.appendChild(dot);
            dots.push(dot);
        });

        const goToSlide = (index) => {
            currentIndex = index;
            wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
            updatePagination();
        };

        const updatePagination = () => {
            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === currentIndex);
            });
        };

        prevBtn.addEventListener("click", () => {
            const newIndex = (currentIndex - 1 + slides.length) % slides.length;
            goToSlide(newIndex);
        });

        nextBtn.addEventListener("click", () => {
            const newIndex = (currentIndex + 1) % slides.length;
            goToSlide(newIndex);
        });
    });
});