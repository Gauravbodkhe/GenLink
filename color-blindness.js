// Color Blindness Mode Toggle for Elder People

// Check for saved color blindness mode preference
const currentColorMode = localStorage.getItem('colorBlindMode') || 'normal';

// Apply color blind mode on page load
document.addEventListener('DOMContentLoaded', function() {
    if (currentColorMode === 'enabled') {
        document.body.classList.add('color-blind-mode');
        updateColorBlindToggleIcon();
    }
    
    // Create color blind mode toggle button if it doesn't exist
    if (!document.querySelector('.color-blind-toggle')) {
        createColorBlindToggle();
    }
});

// Create color blind mode toggle button
function createColorBlindToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'color-blind-toggle';
    toggle.setAttribute('aria-label', 'Toggle color blindness friendly mode');
    toggle.setAttribute('title', 'Color Blindness Friendly Mode');
    toggle.innerHTML = document.body.classList.contains('color-blind-mode') ? '👁️✓' : '👁️';
    toggle.onclick = toggleColorBlindMode;
    document.body.appendChild(toggle);
}

// Toggle color blind mode
function toggleColorBlindMode() {
    document.body.classList.toggle('color-blind-mode');
    
    // Save preference
    const mode = document.body.classList.contains('color-blind-mode') ? 'enabled' : 'normal';
    localStorage.setItem('colorBlindMode', mode);
    
    // Update toggle icon
    updateColorBlindToggleIcon();
    
    // Announce to screen readers
    announceColorModeChange(mode);
    
    // Show confirmation message
    showColorModeMessage(mode);
}

// Update toggle icon
function updateColorBlindToggleIcon() {
    const toggle = document.querySelector('.color-blind-toggle');
    if (toggle) {
        toggle.innerHTML = document.body.classList.contains('color-blind-mode') ? '👁️✓' : '👁️';
    }
}

// Announce color mode change for accessibility
function announceColorModeChange(mode) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.textContent = `${mode === 'enabled' ? 'Color blindness friendly' : 'Normal color'} mode activated`;
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Show confirmation message
function showColorModeMessage(mode) {
    // Remove existing message if any
    const existingMessage = document.querySelector('.color-mode-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const message = document.createElement('div');
    message.className = 'color-mode-message';
    message.innerHTML = `
        <div class="message-content">
            <span class="message-icon">${mode === 'enabled' ? '👁️✓' : '👁️'}</span>
            <span class="message-text">
                ${mode === 'enabled' 
                    ? 'Color Blindness Friendly Mode Activated<br><small>Using blue-yellow color scheme for better visibility</small>' 
                    : 'Normal Color Mode Activated'}
            </span>
        </div>
    `;
    
    document.body.appendChild(message);
    
    // Fade in
    setTimeout(() => {
        message.classList.add('show');
    }, 10);
    
    // Remove after 4 seconds
    setTimeout(() => {
        message.classList.remove('show');
        setTimeout(() => {
            message.remove();
        }, 300);
    }, 4000);
}

// Add styles for the toggle button and message
const style = document.createElement('style');
style.textContent = `
    .color-blind-toggle {
        position: fixed;
        bottom: 2rem;
        left: 6rem;
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, #9C27B0, #7B1FA2);
        border: none;
        border-radius: 50%;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(156, 39, 176, 0.4);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.8rem;
        transition: all 0.3s ease;
    }
    
    .color-blind-toggle:hover {
        transform: scale(1.1) rotate(-10deg);
        box-shadow: 0 6px 24px rgba(156, 39, 176, 0.6);
    }
    
    body.color-blind-mode .color-blind-toggle {
        background: linear-gradient(135deg, #0066CC, #004C99);
        box-shadow: 0 4px 20px rgba(0, 102, 204, 0.4);
    }
    
    .color-mode-message {
        position: fixed;
        top: 5rem;
        left: 50%;
        transform: translateX(-50%) translateY(-20px);
        background: white;
        padding: 1.5rem 2rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        z-index: 10001;
        opacity: 0;
        transition: all 0.3s ease;
        border: 3px solid #9C27B0;
        max-width: 400px;
    }
    
    body.color-blind-mode .color-mode-message {
        border-color: #0066CC;
    }
    
    .color-mode-message.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
    }
    
    .message-content {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .message-icon {
        font-size: 2rem;
        flex-shrink: 0;
    }
    
    .message-text {
        font-size: 1rem;
        font-weight: 600;
        color: #2C3E50;
        line-height: 1.4;
    }
    
    .message-text small {
        font-size: 0.85rem;
        font-weight: 400;
        color: #6C757D;
    }
    
    @media (max-width: 768px) {
        .color-blind-toggle {
            bottom: 1rem;
            left: 5rem;
            width: 50px;
            height: 50px;
            font-size: 1.5rem;
        }
        
        .color-mode-message {
            max-width: 90%;
            padding: 1rem 1.5rem;
        }
        
        .message-text {
            font-size: 0.9rem;
        }
    }
    
    /* Ensure dark mode toggle doesn't overlap */
    .dark-mode-toggle {
        left: 2rem;
    }
`;
document.head.appendChild(style);

// Keyboard shortcut: Alt + C to toggle color blind mode
document.addEventListener('keydown', function(e) {
    if (e.altKey && e.key === 'c') {
        e.preventDefault();
        toggleColorBlindMode();
    }
});

// Help tooltip on first visit
if (!localStorage.getItem('colorBlindModeTooltipShown')) {
    setTimeout(() => {
        const tooltip = document.createElement('div');
        tooltip.className = 'color-mode-message show';
        tooltip.innerHTML = `
            <div class="message-content">
                <span class="message-icon">💡</span>
                <span class="message-text">
                    New Feature: Color Blindness Friendly Mode<br>
                    <small>Click the eye icon (bottom-left) for better color visibility</small>
                </span>
            </div>
        `;
        document.body.appendChild(tooltip);
        
        setTimeout(() => {
            tooltip.classList.remove('show');
            setTimeout(() => tooltip.remove(), 300);
        }, 6000);
        
        localStorage.setItem('colorBlindModeTooltipShown', 'true');
    }, 2000);
}
