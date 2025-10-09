// ===========================
// Global Variables
// ===========================
let currentUserType = '';

// ===========================
// Mobile Menu Toggle
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinkItems = document.querySelectorAll('.nav-links a');
    navLinkItems.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#home') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Active nav link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinkItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Login button handler
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal('loginModal');
        });
    }
    
    // Modal close handlers
    const modalCloses = document.querySelectorAll('.modal-close');
    modalCloses.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
    
    // Form submissions
    const joinForm = document.getElementById('joinForm');
    if (joinForm) {
        joinForm.addEventListener('submit', handleJoinSubmit);
    }
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
    
    // Add animation on scroll
    observeElements();
});

// ===========================
// Modal Functions
// ===========================
function openJoinModal(userType) {
    currentUserType = userType;
    const modal = document.getElementById('joinModal');
    const modalTitle = document.getElementById('modalTitle');
    const seniorSkillsGroup = document.getElementById('seniorSkillsGroup');
    const youthSkillsGroup = document.getElementById('youthSkillsGroup');
    
    if (userType === 'senior') {
        modalTitle.textContent = 'Join as a Senior';
        seniorSkillsGroup.style.display = 'flex';
        youthSkillsGroup.style.display = 'none';
    } else {
        modalTitle.textContent = 'Join as a Youth';
        seniorSkillsGroup.style.display = 'none';
        youthSkillsGroup.style.display = 'flex';
    }
    
    openModal('joinModal');
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Reset form if it exists
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
        }
    }
}

// ===========================
// Form Handlers
// ===========================
function handleJoinSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        userType: currentUserType,
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        age: parseInt(formData.get('age')),
        interests: formData.get('interests').split(',').map(i => i.trim()),
        skills: currentUserType === 'senior' ? formData.get('seniorSkills') : formData.get('youthSkills'),
        bio: formData.get('bio')
    };
    
    // Store in localStorage (mock database)
    const users = JSON.parse(localStorage.getItem('intergenUsers') || '[]');
    users.push({
        ...data,
        id: Date.now(),
        createdAt: new Date().toISOString()
    });
    localStorage.setItem('intergenUsers', JSON.stringify(users));
    
    // Set login state
    localStorage.setItem('genlink_logged_in', 'true');
    localStorage.setItem('genlink_user_email', data.email);
    localStorage.setItem('intergenLoggedIn', 'true');
    localStorage.setItem('intergenUserEmail', data.email);
    
    // Create user profile
    const userProfile = {
        email: data.email,
        name: data.fullName,
        userType: data.userType,
        age: data.age,
        interests: data.interests,
        skills: data.skills ? data.skills.split(',').map(s => s.trim()) : [],
        bio: data.bio,
        joinDate: new Date().toISOString(),
        goal: data.userType === 'senior' ? 'tech' : 'experience',
        connectionType: 'mentorship',
        location: 'urban'
    };
    localStorage.setItem('genlink_user_profile', JSON.stringify(userProfile));
    
    // Show success message
    showNotification('✅ Success! Your profile has been created. Welcome to GenLink!', 'success');
    
    // Close modal and reset form
    closeModal('joinModal');
    e.target.reset();
    
    // Check if there's a redirect URL
    const redirectUrl = localStorage.getItem('redirect_after_login');
    
    // Redirect to appropriate page
    setTimeout(() => {
        if (redirectUrl) {
            localStorage.removeItem('redirect_after_login');
            window.location.href = redirectUrl;
        } else {
            window.location.href = 'dashboard.html';
        }
    }, 2000);
}

function handleLoginSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('loginEmail');
    const password = formData.get('loginPassword');
    
    // Mock authentication
    if (email && password) {
        // Store login state (use genlink_ prefix for consistency)
        localStorage.setItem('genlink_logged_in', 'true');
        localStorage.setItem('genlink_user_email', email);
        localStorage.setItem('intergenLoggedIn', 'true'); // Keep for backward compatibility
        localStorage.setItem('intergenUserEmail', email);
        
        // Create user profile if doesn't exist
        let userProfile = JSON.parse(localStorage.getItem('genlink_user_profile') || '{}');
        if (!userProfile.email) {
            userProfile = {
                email: email,
                name: email.split('@')[0],
                userType: 'youth',
                joinDate: new Date().toISOString(),
                interests: ['Technology', 'Learning'],
                skills: [],
                age: 25,
                goal: 'experience',
                connectionType: 'mentorship',
                location: 'urban'
            };
            localStorage.setItem('genlink_user_profile', JSON.stringify(userProfile));
        }
        
        showNotification('✅ Welcome back! Login successful.', 'success');
        closeModal('loginModal');
        e.target.reset();
        
        // Check if there's a redirect URL
        const redirectUrl = localStorage.getItem('redirect_after_login');
        
        setTimeout(() => {
            if (redirectUrl) {
                localStorage.removeItem('redirect_after_login');
                window.location.href = redirectUrl;
            } else {
                window.location.href = 'dashboard.html';
            }
        }, 1500);
    } else {
        showNotification('Please enter valid credentials.', 'error');
    }
}

// ===========================
// Notification System
// ===========================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#66BB6A' : type === 'error' ? '#EF5350' : '#4A90E2'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        font-size: 16px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .notification-icon {
        font-size: 1.5rem;
        font-weight: bold;
    }
    
    @media (max-width: 768px) {
        .notification {
            right: 10px;
            left: 10px;
            max-width: calc(100% - 20px);
        }
    }
`;
document.head.appendChild(style);

// ===========================
// Intersection Observer for Animations
// ===========================
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements
    const elementsToAnimate = document.querySelectorAll('.step-card, .testimonial-card, .skills-column, .value-item');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===========================
// Utility Functions
// ===========================
function getStoredUsers() {
    return JSON.parse(localStorage.getItem('intergenUsers') || '[]');
}

function isLoggedIn() {
    return localStorage.getItem('intergenLoggedIn') === 'true';
}

function getCurrentUser() {
    const email = localStorage.getItem('intergenUserEmail');
    if (!email) return null;
    
    const users = getStoredUsers();
    return users.find(user => user.email === email);
}

function logout() {
    localStorage.removeItem('intergenLoggedIn');
    localStorage.removeItem('intergenUserEmail');
    showNotification('You have been logged out.', 'info');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// ===========================
// Keyboard Navigation
// ===========================
document.addEventListener('keydown', function(e) {
    // Close modal on Escape key
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal[style*="display: block"]');
        openModals.forEach(modal => {
            closeModal(modal.id);
        });
    }
});

// ===========================
// Daily Wisdom Feature
// ===========================
const wisdomQuotes = [
    {
        quote: "The best time to plant a tree was 20 years ago. The second best time is now.",
        author: "Margaret, 72",
        category: "Life Wisdom"
    },
    {
        quote: "Listen more than you speak. Every person you meet knows something you don't.",
        author: "Robert, 68",
        category: "Communication"
    },
    {
        quote: "Technology is just a tool. What matters is how we use it to connect with others.",
        author: "Dorothy, 75",
        category: "Technology"
    },
    {
        quote: "Patience is not about waiting, but how you act while you're waiting.",
        author: "James, 70",
        category: "Patience"
    },
    {
        quote: "The secret to a long life is to keep learning, keep laughing, and keep loving.",
        author: "Helen, 78",
        category: "Life Lessons"
    },
    {
        quote: "Don't fear making mistakes. Fear not learning from them.",
        author: "William, 65",
        category: "Growth"
    },
    {
        quote: "Family is not just blood. It's the people who accept you for who you are.",
        author: "Maria, 73",
        category: "Family"
    },
    {
        quote: "Every wrinkle tells a story. Embrace your journey.",
        author: "Elizabeth, 80",
        category: "Aging"
    }
];

let currentWisdomIndex = 0;

function loadDailyWisdom() {
    // Get wisdom for today (based on day of year)
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    currentWisdomIndex = dayOfYear % wisdomQuotes.length;
    updateWisdomDisplay();
}

function updateWisdomDisplay() {
    const wisdom = wisdomQuotes[currentWisdomIndex];
    const quoteEl = document.getElementById('wisdomQuote');
    const authorEl = document.getElementById('wisdomAuthor');
    
    if (quoteEl && authorEl) {
        quoteEl.textContent = `"${wisdom.quote}"`;
        authorEl.textContent = `— ${wisdom.author}`;
    }
}

function playWisdom() {
    showNotification('🎙️ Audio playback feature coming soon! For now, enjoy reading the wisdom.', 'info');
    // In a real implementation, this would play an audio file
}

function previousWisdom() {
    currentWisdomIndex = (currentWisdomIndex - 1 + wisdomQuotes.length) % wisdomQuotes.length;
    updateWisdomDisplay();
    showNotification('Previous wisdom loaded', 'info');
}

function nextWisdom() {
    currentWisdomIndex = (currentWisdomIndex + 1) % wisdomQuotes.length;
    updateWisdomDisplay();
    showNotification('Next wisdom loaded', 'info');
}

// Load daily wisdom on page load
if (document.getElementById('wisdomQuote')) {
    loadDailyWisdom();
}

// ===========================
// Feature Category Filtering
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const categoryFilters = document.querySelectorAll('.category-filter');
    const featureCards = document.querySelectorAll('.feature-card');
    
    if (categoryFilters.length > 0) {
        categoryFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                
                // Update active state
                categoryFilters.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Count visible cards
                let visibleCount = 0;
                
                // Filter cards with staggered animation
                featureCards.forEach((card, index) => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (category === 'all' || cardCategory === category) {
                        visibleCount++;
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, index * 50); // Staggered animation
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.8) translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
                
                // Show notification with count
                const categoryName = category === 'all' ? 'All Features' : 
                                   category.charAt(0).toUpperCase() + category.slice(1);
                showNotification(`✨ Showing ${visibleCount} ${categoryName} features`, 'info');
                
                // Add sparkle effect
                createSparkles(this);
            });
        });
        
        // Add transition styles to cards
        featureCards.forEach(card => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    }
    
    // Add hover effects to feature cards
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // Create floating particles in features section
    createFloatingParticles();
});

// ===========================
// Sparkle Effect
// ===========================
function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const sparkleCount = 8;
    
    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: white;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            box-shadow: 0 0 10px white;
        `;
        
        document.body.appendChild(sparkle);
        
        const angle = (Math.PI * 2 * i) / sparkleCount;
        const velocity = 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0, 0.9, 0.3, 1)'
        }).onfinish = () => sparkle.remove();
    }
}

// ===========================
// Floating Particles
// ===========================
function createFloatingParticles() {
    const featuresSection = document.querySelector('.main-features');
    if (!featuresSection) return;
    
    const particleCount = 20;
    const particles = [];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 3}px;
            height: ${Math.random() * 6 + 3}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatParticle ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        
        featuresSection.appendChild(particle);
        particles.push(particle);
    }
    
    // Add particle animation CSS
    if (!document.getElementById('particle-animation')) {
        const style = document.createElement('style');
        style.id = 'particle-animation';
        style.textContent = `
            @keyframes floatParticle {
                0% {
                    transform: translateY(0) translateX(0) scale(1);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===========================
// Console Welcome Message
// ===========================
console.log('%c🔗 Welcome to GenLink!', 'color: #4A90E2; font-size: 20px; font-weight: bold;');
console.log('%cTwo Generations, One Purpose — Learning, Sharing, and Growing Together.', 'color: #7CB342; font-size: 14px;');
console.log('%cVersion 2.0.0', 'color: #6C757D; font-size: 12px;');

// ===========================
// 3D Tilt Effect for Feature Cards
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02) translateY(-15px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = '';
        });
    });
});

// ===========================
// Parallax Effect on Scroll
// ===========================
window.addEventListener('scroll', function() {
    const featuresSection = document.querySelector('.main-features');
    if (!featuresSection) return;
    
    const scrolled = window.pageYOffset;
    const sectionTop = featuresSection.offsetTop;
    const sectionHeight = featuresSection.offsetHeight;
    
    if (scrolled > sectionTop - window.innerHeight && scrolled < sectionTop + sectionHeight) {
        const particles = document.querySelectorAll('.floating-particle');
        particles.forEach((particle, index) => {
            const speed = (index % 3 + 1) * 0.5;
            particle.style.transform = `translateY(${(scrolled - sectionTop) * speed * 0.1}px)`;
        });
    }
});

// ===========================
// Confetti Effect on Feature Click
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const featureLinks = document.querySelectorAll('.feature-link');
    
    featureLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').includes('.html')) {
                return; // Let normal navigation happen
            }
            
            e.preventDefault();
            createConfetti(e.clientX, e.clientY);
            showNotification('🎉 Feature coming soon! Stay tuned for updates.', 'info');
        });
    });
});

function createConfetti(x, y) {
    const colors = ['#FF6B9D', '#4A90E2', '#7CB342', '#FFA726', '#9C27B0'];
    const confettiCount = 30;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${x}px;
            top: ${y}px;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            pointer-events: none;
            z-index: 9999;
        `;
        
        document.body.appendChild(confetti);
        
        const angle = (Math.PI * 2 * i) / confettiCount;
        const velocity = Math.random() * 200 + 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity - 100;
        
        confetti.animate([
            { 
                transform: 'translate(0, 0) rotate(0deg) scale(1)', 
                opacity: 1 
            },
            { 
                transform: `translate(${tx}px, ${ty}px) rotate(${Math.random() * 720}deg) scale(0)`, 
                opacity: 0 
            }
        ], {
            duration: 1000 + Math.random() * 500,
            easing: 'cubic-bezier(0, 0.9, 0.3, 1)',
            fill: 'forwards'
        }).onfinish = () => confetti.remove();
    }
}

// ===========================
// Intersection Observer for Card Animations
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.9)';
        cardObserver.observe(card);
    });
});

// ===========================
// Mouse Trail Effect
// ===========================
let mouseTrailEnabled = false;

document.addEventListener('DOMContentLoaded', function() {
    const featuresSection = document.querySelector('.main-features');
    
    if (featuresSection) {
        featuresSection.addEventListener('mouseenter', () => mouseTrailEnabled = true);
        featuresSection.addEventListener('mouseleave', () => mouseTrailEnabled = false);
    }
});

document.addEventListener('mousemove', function(e) {
    if (!mouseTrailEnabled) return;
    
    if (Math.random() > 0.9) { // Only create trail 10% of the time
        const trail = document.createElement('div');
        trail.className = 'mouse-trail';
        trail.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: radial-gradient(circle, rgba(255, 107, 157, 0.8), transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
        `;
        
        document.body.appendChild(trail);
        
        trail.animate([
            { transform: 'scale(1)', opacity: 1 },
            { transform: 'scale(0)', opacity: 0 }
        ], {
            duration: 800,
            easing: 'ease-out'
        }).onfinish = () => trail.remove();
    }
});

// ===========================
// Export functions for global use
// ===========================
window.openJoinModal = openJoinModal;
window.openModal = openModal;
window.closeModal = closeModal;
window.showNotification = showNotification;
window.logout = logout;
window.isLoggedIn = isLoggedIn;
window.getCurrentUser = getCurrentUser;
window.playWisdom = playWisdom;
window.previousWisdom = previousWisdom;
window.nextWisdom = nextWisdom;
