/* ==========================================================================
   ACCESSIBLE LIGHTBOX
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const galleryLinks = document.querySelectorAll('a[data-lightbox="gallery"]');
    if (galleryLinks.length === 0) return;

    const galleryImageSources = Array.from(galleryLinks).map(link => link.href);
    let currentIndex = 0;

    // Create the lightbox HTML structure once
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <img src="" alt="Gallery image">
        </div>
        <button class="lightbox-btn lightbox-close-btn" aria-label="Close image viewer">&times;</button>
        <button class="lightbox-btn lightbox-prev-btn" aria-label="Previous image">&lt;</button>
        <button class="lightbox-btn lightbox-next-btn" aria-label="Next image">&gt;</button>
    `;
    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector('img');
    const prevBtn = lightbox.querySelector('.lightbox-prev-btn');
    const nextBtn = lightbox.querySelector('.lightbox-next-btn');

    const showImage = (index) => {
        currentIndex = index;
        lightboxImage.src = galleryImageSources[currentIndex];
        lightbox.classList.add('active');
        document.body.classList.add('modal-open');
    };

    const hideImage = () => {
        lightbox.classList.remove('active');
        document.body.classList.remove('modal-open');
    };

    galleryLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showImage(index);
        });
    });

    prevBtn.addEventListener('click', () => {
        const newIndex = (currentIndex - 1 + galleryImageSources.length) % galleryImageSources.length;
        showImage(newIndex);
    });

    nextBtn.addEventListener('click', () => {
        const newIndex = (currentIndex + 1) % galleryImageSources.length;
        showImage(newIndex);
    });

    // Close listeners
    lightbox.querySelector('.lightbox-close-btn').addEventListener('click', hideImage);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) hideImage();
    });

    window.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') hideImage();
        if (e.key === 'ArrowLeft') prevBtn.click();
        if (e.key === 'ArrowRight') nextBtn.click();
    });
});