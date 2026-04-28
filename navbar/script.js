const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const servicesDropdown = document.getElementById('servicesDropdown');
const dropdownItems = document.querySelectorAll('.dropdown');

menuToggle.addEventListener('click', function() {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

dropdownItems.forEach(item => {
    const toggle = item.querySelector('.dropdown-toggle');
    
    toggle.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (window.innerWidth <= 768) {
            item.classList.toggle('active');
        }
    });
});

document.addEventListener('click', function(event) {
    if (!event.target.closest('.dropdown') && !event.target.closest('.dropdown-toggle')) {
        dropdownItems.forEach(item => {
            if (window.innerWidth <= 768) {
                item.classList.remove('active');
            }
        });
    }
});

const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle)');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});
