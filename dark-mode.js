// Dark Mode Toggle

// Check for saved dark mode preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';

// Apply theme on page load
document.addEventListener('DOMContentLoaded', function() {
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        updateToggleIcon();
    }
    
    // Create dark mode toggle button if it doesn't exist
    if (!document.querySelector('.dark-mode-toggle')) {
        createDarkModeToggle();
    }
});

// Create dark mode toggle button
function createDarkModeToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'dark-mode-toggle';
    toggle.setAttribute('aria-label', 'Toggle dark mode');
    toggle.innerHTML = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    toggle.onclick = toggleDarkMode;
    document.body.appendChild(toggle);
}

// Toggle dark mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    
    // Save preference
    const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    
    // Update toggle icon
    updateToggleIcon();
    
    // Announce to screen readers
    announceThemeChange(theme);
}

// Update toggle icon
function updateToggleIcon() {
    const toggle = document.querySelector('.dark-mode-toggle');
    if (toggle) {
        toggle.innerHTML = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    }
}

// Announce theme change for accessibility
function announceThemeChange(theme) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.textContent = `${theme === 'dark' ? 'Dark' : 'Light'} mode activated`;
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Respect system preference
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches && !localStorage.getItem('theme')) {
    document.body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
}

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('theme')) {
        if (e.matches) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        updateToggleIcon();
    }
});
