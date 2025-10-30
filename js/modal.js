/* ==========================================================================
   MODAL SCRIPT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Find all buttons that are meant to open a modal
    const openModalButtons = document.querySelectorAll("[data-modal-target]");
    
    // Find all buttons that are meant to close a modal
    const closeModalButtons = document.querySelectorAll(".modal-close-btn");

    const openModal = (modal) => {
        if (modal == null) return;
        modal.classList.add("active");
        document.body.classList.add("modal-open");
    };

    const closeModal = (modal) => {
        if (modal == null) return;
        modal.classList.remove("active");
        document.body.classList.remove("modal-open");
    };

    // Add click listeners to all modal-opening buttons
    openModalButtons.forEach(button => {
        button.addEventListener("click", () => {
            const modal = document.querySelector(button.dataset.modalTarget);
            openModal(modal);
        });
    });

    // Add click listeners to all modal-closing buttons
    closeModalButtons.forEach(button => {
        button.addEventListener("click", () => {
            const modal = button.closest(".modal-overlay");
            closeModal(modal);
        });
    });

    // Allow closing the modal by clicking on the overlay background
    document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                closeModal(overlay);
            }
        });
    });

    // Allow closing the modal with the "Escape" key for accessibility
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            const activeModal = document.querySelector(".modal-overlay.active");
            closeModal(activeModal);
        }
    });
});