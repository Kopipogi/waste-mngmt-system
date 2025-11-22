// This script handles the navigation menu toggle.
document.addEventListener('DOMContentLoaded', function() {
    const menuIcon = document.querySelector('.menu-icon');
    const navMenu = document.getElementById('nav-menu');

    if (menuIcon && navMenu) {
        menuIcon.addEventListener('click', function(event) {
            // Stop the click from propagating to the window listener
            event.stopPropagation();
            navMenu.classList.toggle('show');
        });
    }

    // Close menu if clicking outside of it
    window.addEventListener('click', function(e) {
        if (navMenu && navMenu.classList.contains('show')) {
            navMenu.classList.remove('show');
        }
    });

    // Prevent clicks inside the menu from closing it
    if (navMenu) {
        navMenu.addEventListener('click', function(event) {
            event.stopPropagation();
        });
    }
});
