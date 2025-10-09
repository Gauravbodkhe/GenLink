// ===========================
// Dashboard AI-Based Smart Matching
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    loadPersonalizedDashboard();
    loadAIMatches();
});

/**
 * Load personalized dashboard based on user profile
 */
function loadPersonalizedDashboard() {
    const userProfile = getCurrentUserProfile();
    
    if (!userProfile || !userProfile.email) {
        // Redirect to login if no profile
        window.location.href = 'index.html';
        return;
    }
    
    // Personalized welcome message
    const welcomeEl = document.getElementById('personalizedWelcome');
    const subtitleEl = document.getElementById('personalizedSubtitle');
    
    if (welcomeEl) {
        const name = userProfile.name || userProfile.email.split('@')[0];
        const userType = userProfile.userType || 'member';
        const emoji = userType === 'senior' ? '👴' : '👨‍🎓';
        
        welcomeEl.innerHTML = `${emoji} Welcome back, ${name}!`;
        
        // Personalized subtitle based on user type and goals
        let subtitle = '';
        if (userType === 'senior') {
            if (userProfile.goal === 'tech') {
                subtitle = 'Ready to learn some new technology skills today?';
            } else {
                subtitle = 'Ready to share your wisdom and experiences?';
            }
        } else {
            if (userProfile.goal === 'experience') {
                subtitle = 'Discover life lessons from experienced mentors today!';
            } else {
                subtitle = 'Help seniors navigate technology and make connections!';
            }
        }
        
        if (subtitleEl) {
            subtitleEl.textContent = subtitle;
        }
    }
    
    // Load profile quick view
    loadProfileQuickView(userProfile);
}

/**
 * Load profile quick view summary
 */
function loadProfileQuickView(userProfile) {
    const quickViewEl = document.getElementById('profileQuickView');
    
    if (!quickViewEl) return;
    
    const interests = userProfile.interests || [];
    const interestsText = interests.length > 0 ? interests.slice(0, 3).join(', ') : 'Not set';
    
    quickViewEl.innerHTML = `
        <div class="profile-summary">
            <div class="profile-avatar">
                ${userProfile.userType === 'senior' ? '👴' : '👨‍🎓'}
            </div>
            <div class="profile-info">
                <h3>${userProfile.name || 'User'}</h3>
                <p class="profile-type">${userProfile.userType === 'senior' ? 'Senior Member' : 'Youth Member'} • Age ${userProfile.age || 'N/A'}</p>
                <p class="profile-interests">
                    <strong>Interests:</strong> ${interestsText}
                </p>
                <a href="profile.html" class="btn btn-sm">Edit Profile</a>
            </div>
        </div>
    `;
}

/**
 * Load AI-based smart matches
 */
function loadAIMatches() {
    const userProfile = getCurrentUserProfile();
    const matchesGrid = document.getElementById('aiMatchesGrid');
    
    if (!matchesGrid) return;
    
    // Show loading
    matchesGrid.innerHTML = `
        <div class="loading">
            <div class="loading-spinner"></div>
            <p>🤖 AI is analyzing your profile and finding perfect matches...</p>
        </div>
    `;
    
    // Simulate AI processing time
    setTimeout(() => {
        // Get AI-recommended matches
        const aiMatches = getAIRecommendedMatchesForDashboard(userProfile);
        
        if (aiMatches.length === 0) {
            matchesGrid.innerHTML = `
                <div class="no-matches">
                    <p>No matches found yet. Complete your profile to get better recommendations!</p>
                    <a href="profile.html" class="btn btn-primary">Complete Profile</a>
                </div>
            `;
            return;
        }
        
        // Display top 3 matches
        matchesGrid.innerHTML = aiMatches.slice(0, 3).map(match => `
            <div class="ai-match-card">
                <div class="match-badge-ai">🤖 ${match.compatibilityScore}% Match</div>
                <div class="match-avatar-large">${match.emoji}</div>
                <h3>${match.name}</h3>
                <p class="match-type">${match.userType === 'senior' ? '👴 Senior' : '👨‍🎓 Youth'} • Age ${match.age}</p>
                
                <div class="match-highlights">
                    <h4>Why this match?</h4>
                    <ul>
                        ${getMatchReasonsHTML(match, userProfile)}
                    </ul>
                </div>
                
                <div class="match-interests-compact">
                    ${match.interests.slice(0, 3).map(interest => 
                        `<span class="interest-tag-small">${interest}</span>`
                    ).join('')}
                </div>
                
                <div class="match-actions-compact">
                    <button class="btn btn-primary" onclick="connectWithMatch(${match.id})">
                        💬 Connect
                    </button>
                    <button class="btn btn-secondary" onclick="viewProfile(${match.id})">
                        👁️ View
                    </button>
                </div>
            </div>
        `).join('');
        
        // Add animation
        const cards = document.querySelectorAll('.ai-match-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'all 0.5s ease';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            }, index * 150);
        });
        
    }, 1500); // Simulate AI processing
}

/**
 * Get AI-recommended matches for dashboard
 */
function getAIRecommendedMatchesForDashboard(userProfile) {
    // Use the matching algorithm from matching.js
    if (typeof sampleMatches === 'undefined') {
        return [];
    }
    
    // Calculate compatibility scores
    const matchesWithScores = sampleMatches.map(match => ({
        ...match,
        compatibilityScore: calculateCompatibilityScore(userProfile, match)
    }));
    
    // Sort by compatibility score
    matchesWithScores.sort((a, b) => b.compatibilityScore - a.compatibilityScore);
    
    return matchesWithScores;
}

/**
 * Get match reasons as HTML
 */
function getMatchReasonsHTML(match, userProfile) {
    const reasons = [];
    
    // Check common interests
    const commonInterests = (userProfile.interests || []).filter(interest => 
        match.interests.some(i => i.toLowerCase() === interest.toLowerCase())
    );
    
    if (commonInterests.length > 0) {
        reasons.push(`<li>✓ Shared interests: ${commonInterests.slice(0, 2).join(', ')}</li>`);
    }
    
    // Check goal compatibility
    if (userProfile.goal === 'tech' && match.userType === 'youth') {
        reasons.push('<li>✓ Can help you learn technology</li>');
    } else if (userProfile.goal === 'experience' && match.userType === 'senior') {
        reasons.push('<li>✓ Has valuable life experience</li>');
    }
    
    // Check age difference
    const ageDiff = Math.abs((userProfile.age || 25) - match.age);
    if (ageDiff >= 40) {
        reasons.push('<li>✓ Perfect age gap for learning</li>');
    }
    
    // Check connection type
    if (match.connectionType === 'grandparent') {
        reasons.push('<li>✓ Grandparent-style mentorship</li>');
    } else if (match.connectionType === 'companionship') {
        reasons.push('<li>✓ Great for emotional support</li>');
    }
    
    return reasons.length > 0 ? reasons.join('') : '<li>✓ Compatible profile</li>';
}

/**
 * Refresh AI matches
 */
function refreshAIMatches() {
    showNotification('🔄 Refreshing your AI matches...', 'info');
    loadAIMatches();
}

// Export functions
window.loadPersonalizedDashboard = loadPersonalizedDashboard;
window.loadAIMatches = loadAIMatches;
window.refreshAIMatches = refreshAIMatches;
