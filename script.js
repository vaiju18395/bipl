document.addEventListener('DOMContentLoaded', () => {
    // Header scrolled state handler
    const header = document.getElementById('site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile nav menu toggling
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open-menu');
            navMenu.classList.toggle('open-menu');
        });
    }

    // Mobile Dropdowns click handlers
    const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');
    dropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = trigger.parentElement;
                const dropdownMenu = parent.querySelector('.dropdown-menu');
                if (dropdownMenu) {
                    dropdownMenu.classList.toggle('mobile-show');
                }
            }
        });
    });

    // Mobile Subdropdowns click handlers
    const subdropdownTriggers = document.querySelectorAll('.subdropdown-trigger');
    subdropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = trigger.parentElement;
                const subMenu = parent.querySelector('.subdropdown-menu');
                if (subMenu) {
                    subMenu.classList.toggle('mobile-show');
                }
            }
        });
    });

    // Auto close mobile menu when standard link clicked
    const navLinks = document.querySelectorAll('.nav-list a:not(.dropdown-trigger)');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navToggle.classList.remove('open-menu');
                navMenu.classList.remove('open-menu');
                document.querySelectorAll('.dropdown-menu').forEach(menu => {
                    menu.classList.remove('mobile-show');
                });
            }
        });
    });
});
