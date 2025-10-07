// Hamburger Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Toggle menu function
    window.toggleMenu = function() {
        const menu = document.querySelector('.side-menu');
        const overlay = document.querySelector('.side-menu-overlay');
        if (menu && overlay) {
            menu.classList.toggle('active');
            overlay.classList.toggle('active');
        }
    };

    // Close menu when clicking the overlay
    const overlay = document.querySelector('.side-menu-overlay');
    if (overlay) {
        overlay.addEventListener('click', function() {
            const menu = document.querySelector('.side-menu');
            if (menu) {
                menu.classList.remove('active');
                overlay.classList.remove('active');
            }
        });
    }

    // Close menu when clicking on a menu item
    const menuLinks = document.querySelectorAll('.side-menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            const menu = document.querySelector('.side-menu');
            const overlay = document.querySelector('.side-menu-overlay');
            if (menu && overlay) {
                menu.classList.remove('active');
                overlay.classList.remove('active');
            }
        });
    });
});
