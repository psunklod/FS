const themeBtn = document.getElementById('themeBtn');
const htmlElement = document.documentElement;
const bodyElement = document.body;

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        bodyElement.classList.add('dark-mode');
        themeBtn.textContent = 'Light Mode';
    } else {
        bodyElement.classList.remove('dark-mode');
        themeBtn.textContent = 'Dark Mode';
    }
}

function toggleTheme() {
    bodyElement.classList.toggle('dark-mode');
    
    const isDarkMode = bodyElement.classList.contains('dark-mode');
    
    if (isDarkMode) {
        localStorage.setItem('theme', 'dark');
        themeBtn.textContent = 'Light Mode';
    } else {
        localStorage.setItem('theme', 'light');
        themeBtn.textContent = 'Dark Mode';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadTheme();
    themeBtn.addEventListener('click', toggleTheme);
});
