// ===========================
// Authentication System
// ===========================

// Check if user is logged in
function checkAuth() {
    const isLoggedIn = localStorage.getItem('genlink_logged_in') === 'true';
    const currentPage = window.location.pathname.split('/').pop();
    
    // Pages that require authentication
    const protectedPages = [
        'features.html',
        'matching.html',
        'dashboard.html',
        'profile.html',
        'chat.html',
        'events.html',
        'stories.html',
        'projects.html',
        'memory-wall.html',
        'wellness.html',
        'fitness.html',
        'tutoring.html',
        'skills.html',
        'language.html',
        'arts.html',
        'gifts.html',
        'recipes.html',
        'family-tree.html',
        'bookclub.html',
        'games.html',
        'reels.html'
    ];
    
    if (protectedPages.includes(currentPage) && !isLoggedIn) {
        // Redirect to home with message
        localStorage.setItem('redirect_after_login', currentPage);
        window.location.href = 'index.html';
        setTimeout(() => {
            showNotification('🔒 Please login or sign up first to access this feature', 'warning');
        }, 500);
        return false;
    }
    
    return true;
}

// Check authentication for navigation links
function checkAuthForLink(event, targetPage) {
    const isLoggedIn = localStorage.getItem('genlink_logged_in') === 'true';
    
    if (!isLoggedIn) {
        event.preventDefault();
        localStorage.setItem('redirect_after_login', targetPage);
        showNotification('🔒 Please login or sign up first to access this feature', 'warning');
        
        // Open login modal after a short delay
        setTimeout(() => {
            openModal('loginModal');
        }, 1000);
        
        return false;
    }
    
    return true;
}

// Login function
function performLogin(email, password) {
    // Simulate API call - In production, this would be a real API
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Mock validation
            if (email && password) {
                // Get or create user profile
                let userProfile = JSON.parse(localStorage.getItem('genlink_user_profile') || '{}');
                
                if (!userProfile.email) {
                    // Create new profile
                    userProfile = {
                        email: email,
                        name: email.split('@')[0],
                        userType: 'youth', // Default
                        joinDate: new Date().toISOString(),
                        interests: [],
                        skills: [],
                        matchScore: 0,
                        connections: []
                    };
                }
                
                // Set login state
                localStorage.setItem('genlink_logged_in', 'true');
                localStorage.setItem('genlink_user_email', email);
                localStorage.setItem('genlink_user_profile', JSON.stringify(userProfile));
                
                resolve(userProfile);
            } else {
                reject(new Error('Invalid credentials'));
            }
        }, 1000);
    });
}

// Logout function
function performLogout() {
    localStorage.removeItem('genlink_logged_in');
    localStorage.removeItem('genlink_user_email');
    showNotification('👋 Logged out successfully', 'info');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Get current user profile
function getCurrentUserProfile() {
    return JSON.parse(localStorage.getItem('genlink_user_profile') || '{}');
}

// Update user profile
function updateUserProfile(updates) {
    const profile = getCurrentUserProfile();
    const updatedProfile = { ...profile, ...updates };
    localStorage.setItem('genlink_user_profile', JSON.stringify(updatedProfile));
    return updatedProfile;
}

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    
    // Update UI based on login state
    updateAuthUI();
});

// Update UI elements based on authentication state
function updateAuthUI() {
    const isLoggedIn = localStorage.getItem('genlink_logged_in') === 'true';
    const loginBtn = document.querySelector('.btn-login');
    
    if (loginBtn && isLoggedIn) {
        const profile = getCurrentUserProfile();
        loginBtn.textContent = profile.name || 'Profile';
        loginBtn.onclick = () => window.location.href = 'profile.html';
    }
}

// Export functions
window.checkAuth = checkAuth;
window.checkAuthForLink = checkAuthForLink;
window.performLogin = performLogin;
window.performLogout = performLogout;
window.getCurrentUserProfile = getCurrentUserProfile;
window.updateUserProfile = updateUserProfile;
