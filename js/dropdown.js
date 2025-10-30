document.addEventListener('DOMContentLoaded', function () {
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');

    if (dropdownToggle && dropdownMenu) {
        dropdownToggle.addEventListener('click', function (e) {
            // Prevent link from navigating
            e.preventDefault(); 
            
            // Toggle the menu's visibility
            const isExpanded = dropdownMenu.classList.toggle('active');
            dropdownToggle.setAttribute('aria-expanded', isExpanded);
        });

        // Close the dropdown if clicking outside of it
        document.addEventListener('click', function (e) {
            if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.classList.remove('active');
                dropdownToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
});