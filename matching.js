// ===========================
// AI-Based Smart Matching System
// ===========================

// Sample matches data with AI compatibility scores
const sampleMatches = [
    {
        id: 1,
        name: 'Margaret Thompson',
        age: 72,
        userType: 'senior',
        emoji: '👵',
        interests: ['Cooking', 'Gardening', 'History'],
        skills: ['Traditional recipes', 'Knitting', 'Storytelling'],
        bio: 'Retired teacher who loves sharing stories and traditional cooking techniques. Looking to learn how to use video calling apps.',
        goal: 'tech',
        connectionType: 'mentorship',
        location: 'urban'
    },
    {
        id: 2,
        name: 'Alex Chen',
        age: 19,
        userType: 'youth',
        emoji: '👨‍🎓',
        interests: ['Technology', 'Photography', 'Music'],
        skills: ['Smartphone setup', 'Social media', 'Video editing'],
        bio: 'Computer science student passionate about helping seniors navigate technology. Love learning about history and different cultures.',
        goal: 'experience',
        connectionType: 'mentorship',
        location: 'urban'
    },
    {
        id: 3,
        name: 'Robert Williams',
        age: 68,
        userType: 'senior',
        emoji: '👴',
        interests: ['Woodworking', 'Fishing', 'Photography'],
        skills: ['Carpentry', 'Life advice', 'Career mentorship'],
        bio: 'Retired engineer with 40 years of experience. Want to learn about online banking and digital payments.',
        goal: 'tech',
        connectionType: 'mentorship',
        location: 'suburban'
    },
    {
        id: 4,
        name: 'Sarah Martinez',
        age: 22,
        userType: 'youth',
        emoji: '👩‍🎓',
        interests: ['Cooking', 'Arts', 'Language'],
        skills: ['App navigation', 'Online shopping', 'Email setup'],
        bio: 'Nursing student who wants to learn traditional cooking and hear life stories from experienced individuals.',
        goal: 'hobby',
        connectionType: 'companionship',
        location: 'urban'
    },
    {
        id: 5,
        name: 'Dorothy Chen',
        age: 75,
        userType: 'senior',
        emoji: '👵',
        interests: ['Calligraphy', 'Cooking', 'Language'],
        skills: ['Chinese calligraphy', 'Traditional Chinese cooking', 'Mandarin'],
        bio: 'Former calligraphy teacher. Would love to learn how to use messaging apps to stay in touch with family.',
        goal: 'tech',
        connectionType: 'rural-urban',
        location: 'rural'
    },
    {
        id: 6,
        name: 'Michael Johnson',
        age: 20,
        userType: 'youth',
        emoji: '👨‍🎓',
        interests: ['History', 'Sports', 'Technology'],
        skills: ['Smartphone basics', 'Social media safety', 'Video calling'],
        bio: 'History major interested in learning from people who lived through historical events. Tech-savvy and patient.',
        goal: 'experience',
        connectionType: 'grandparent',
        location: 'urban'
    },
    {
        id: 7,
        name: 'Helen Baker',
        age: 70,
        userType: 'senior',
        emoji: '👵',
        interests: ['Baking', 'Gardening', 'Reading'],
        skills: ['Baking traditional desserts', 'Gardening tips', 'Book recommendations'],
        bio: 'Passionate baker and avid reader. Need help setting up a tablet and learning to use e-readers.',
        goal: 'tech',
        connectionType: 'companionship',
        location: 'suburban'
    },
    {
        id: 8,
        name: 'Emma Davis',
        age: 21,
        userType: 'youth',
        emoji: '👩‍🎓',
        interests: ['Gardening', 'Cooking', 'Arts'],
        skills: ['Digital photography', 'Online communication', 'App tutorials'],
        bio: 'Environmental science student who loves gardening and wants to learn traditional sustainable practices.',
        goal: 'hobby',
        connectionType: 'rural-urban',
        location: 'urban'
    },
    {
        id: 9,
        name: 'Thomas Anderson',
        age: 73,
        userType: 'senior',
        emoji: '👴',
        interests: ['History', 'Music', 'Storytelling'],
        skills: ['WWII stories', 'Classical music', 'Life wisdom'],
        bio: 'Veteran looking to share experiences and provide guidance to young people who need a grandfather figure. Open to emotional support conversations.',
        goal: 'experience',
        connectionType: 'grandparent',
        location: 'urban'
    },
    {
        id: 10,
        name: 'Priya Patel',
        age: 18,
        userType: 'youth',
        emoji: '👩‍🎓',
        interests: ['Technology', 'Reading', 'Volunteering'],
        skills: ['Tech support', 'Online safety', 'Digital literacy'],
        bio: 'College student seeking mentorship and life guidance. Lost my grandparents early and would love to connect with someone who can share wisdom.',
        goal: 'experience',
        connectionType: 'grandparent',
        location: 'urban'
    },
    {
        id: 11,
        name: 'Rajesh Kumar',
        age: 69,
        userType: 'senior',
        emoji: '👴',
        interests: ['Traditional crafts', 'Farming', 'Folk music'],
        skills: ['Pottery', 'Organic farming', 'Traditional songs'],
        bio: 'Rural artisan wanting to share traditional pottery techniques and learn about modern marketing to sell crafts online.',
        goal: 'tech',
        connectionType: 'rural-urban',
        location: 'rural'
    },
    {
        id: 12,
        name: 'Lisa Wong',
        age: 67,
        userType: 'senior',
        emoji: '👵',
        interests: ['Meditation', 'Yoga', 'Counseling'],
        skills: ['Life coaching', 'Stress management', 'Mindfulness'],
        bio: 'Former therapist offering emotional support and companionship. Experienced in helping people through difficult times.',
        goal: 'experience',
        connectionType: 'companionship',
        location: 'suburban'
    }
];

let allMatches = [...sampleMatches];
let filteredMatches = [...sampleMatches];

document.addEventListener('DOMContentLoaded', function() {
    loadMatches();
});

function loadMatches() {
    const matchesGrid = document.getElementById('matchesGrid');
    
    if (filteredMatches.length === 0) {
        matchesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <p style="font-size: 1.2rem; color: var(--text-light);">
                    No matches found. Try adjusting your filters.
                </p>
            </div>
        `;
        return;
    }
    
    matchesGrid.innerHTML = filteredMatches.map(match => `
        <div class="match-card">
            <div class="match-avatar">${match.emoji}</div>
            <h3>${match.name}</h3>
            <p class="match-type">${match.userType === 'senior' ? '👴 Senior Member' : '👨‍🎓 Youth Member'} • Age ${match.age}</p>
            <p class="match-bio">${match.bio}</p>
            <div class="match-interests">
                ${match.interests.map(interest => `<span class="interest-tag">${interest}</span>`).join('')}
            </div>
            <div class="match-actions">
                <button class="btn btn-primary" onclick="viewProfile(${match.id})">
                    View Profile
                </button>
                <button class="btn btn-secondary" onclick="sendMessage(${match.id})">
                    Send Message
                </button>
            </div>
        </div>
    `).join('');
}

function filterMatches() {
    const typeFilter = document.getElementById('filterType').value;
    const interestFilter = document.getElementById('filterInterest').value.toLowerCase();
    const goalFilter = document.getElementById('filterGoal').value;
    const connectionFilter = document.getElementById('filterConnection').value;
    const locationFilter = document.getElementById('filterLocation').value;
    
    filteredMatches = allMatches.filter(match => {
        // Type filter
        if (typeFilter !== 'all' && match.userType !== typeFilter) {
            return false;
        }
        
        // Interest filter
        if (interestFilter !== 'all') {
            const hasInterest = match.interests.some(interest => 
                interest.toLowerCase().includes(interestFilter)
            );
            if (!hasInterest) return false;
        }
        
        // Goal filter
        if (goalFilter !== 'all' && match.goal !== goalFilter) {
            return false;
        }
        
        // Connection type filter
        if (connectionFilter !== 'all' && match.connectionType !== connectionFilter) {
            return false;
        }
        
        // Location filter
        if (locationFilter !== 'all' && match.location !== locationFilter) {
            return false;
        }
        
        return true;
    });
    
    loadMatches();
}

function viewProfile(matchId) {
    const match = allMatches.find(m => m.id === matchId);
    if (match) {
        showNotification(`Viewing ${match.name}'s profile...`, 'info');
        // In a real app, this would navigate to a detailed profile page
        setTimeout(() => {
            alert(`Profile: ${match.name}\n\nAge: ${match.age}\nType: ${match.userType}\n\nBio: ${match.bio}\n\nInterests: ${match.interests.join(', ')}\n\nSkills: ${match.skills.join(', ')}`);
        }, 500);
    }
}

function sendMessage(matchId) {
    const match = allMatches.find(m => m.id === matchId);
    if (match) {
        showNotification(`Opening chat with ${match.name}...`, 'success');
        // In a real app, this would open the chat interface
        setTimeout(() => {
            window.location.href = `chat.html?user=${match.id}`;
        }, 1000);
    }
}

// ===========================
// AI-Based Smart Matching Algorithm
// ===========================

/**
 * Calculate compatibility score between two users using AI-based algorithm
 * Factors considered:
 * 1. Interest overlap (30%)
 * 2. Goal compatibility (25%)
 * 3. Connection type match (20%)
 * 4. Age appropriateness (15%)
 * 5. Location proximity (10%)
 */
function calculateCompatibilityScore(user1, user2) {
    let score = 0;
    
    // 1. Interest Overlap (30 points)
    const commonInterests = user1.interests.filter(interest => 
        user2.interests.some(i => i.toLowerCase() === interest.toLowerCase())
    );
    score += (commonInterests.length / Math.max(user1.interests.length, user2.interests.length)) * 30;
    
    // 2. Goal Compatibility (25 points)
    if (user1.goal === user2.goal || 
        (user1.goal === 'tech' && user2.userType === 'youth') ||
        (user2.goal === 'tech' && user1.userType === 'youth')) {
        score += 25;
    } else if (user1.goal === 'experience' && user2.userType === 'senior') {
        score += 20;
    }
    
    // 3. Connection Type Match (20 points)
    if (user1.connectionType === user2.connectionType) {
        score += 20;
    } else if (
        (user1.connectionType === 'grandparent' && user2.userType === 'senior') ||
        (user2.connectionType === 'grandparent' && user1.userType === 'senior')
    ) {
        score += 18;
    }
    
    // 4. Age Appropriateness (15 points)
    const ageDiff = Math.abs(user1.age - user2.age);
    if (ageDiff >= 40) {
        score += 15; // Perfect for intergenerational
    } else if (ageDiff >= 30) {
        score += 12;
    } else if (ageDiff >= 20) {
        score += 8;
    }
    
    // 5. Location Proximity (10 points)
    if (user1.location === user2.location) {
        score += 10;
    } else if (
        (user1.location === 'rural' && user2.location === 'urban') ||
        (user1.location === 'urban' && user2.location === 'rural')
    ) {
        score += 8; // Good for rural-urban connect
    }
    
    return Math.round(score);
}

/**
 * Get AI-recommended matches for current user
 */
function getAIRecommendedMatches() {
    const currentUser = getCurrentUserProfile();
    
    // Calculate compatibility scores for all users
    const matchesWithScores = allMatches.map(match => ({
        ...match,
        compatibilityScore: calculateCompatibilityScore(currentUser, match),
        aiRecommended: false
    }));
    
    // Sort by compatibility score
    matchesWithScores.sort((a, b) => b.compatibilityScore - a.compatibilityScore);
    
    // Mark top 3 as AI recommended
    matchesWithScores.slice(0, 3).forEach(match => {
        match.aiRecommended = true;
    });
    
    return matchesWithScores;
}

/**
 * Apply AI-based smart matching
 */
function applySmartMatching() {
    const aiMatches = getAIRecommendedMatches();
    filteredMatches = aiMatches;
    loadMatchesWithAI();
    showNotification('🤖 AI Smart Matching applied! Showing best matches for you.', 'success');
}

/**
 * Load matches with AI scores and recommendations
 */
function loadMatchesWithAI() {
    const matchesGrid = document.getElementById('matchesGrid');
    
    if (filteredMatches.length === 0) {
        matchesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <p style="font-size: 1.2rem; color: var(--text-light);">
                    No matches found. Try adjusting your filters.
                </p>
            </div>
        `;
        return;
    }
    
    matchesGrid.innerHTML = filteredMatches.map(match => `
        <div class="match-card ${match.aiRecommended ? 'ai-recommended' : ''}">
            ${match.aiRecommended ? '<div class="ai-badge">🤖 AI Recommended</div>' : ''}
            ${match.compatibilityScore ? `<div class="compatibility-score">${match.compatibilityScore}% Match</div>` : ''}
            <div class="match-avatar">${match.emoji}</div>
            <h3>${match.name}</h3>
            <p class="match-type">${match.userType === 'senior' ? '👴 Senior Member' : '👨‍🎓 Youth Member'} • Age ${match.age}</p>
            <p class="match-bio">${match.bio}</p>
            <div class="match-interests">
                ${match.interests.map(interest => `<span class="interest-tag">${interest}</span>`).join('')}
            </div>
            ${match.compatibilityScore ? `
                <div class="match-reasons">
                    <strong>Why this match?</strong>
                    <ul>
                        ${getMatchReasons(match).map(reason => `<li>${reason}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
            <div class="match-actions">
                <button class="btn btn-primary" onclick="connectWithMatch(${match.id})">
                    <span>💬</span> Connect Now
                </button>
                <button class="btn btn-secondary" onclick="viewProfile(${match.id})">
                    <span>👁️</span> View Profile
                </button>
            </div>
        </div>
    `).join('');
}

/**
 * Get reasons why this is a good match
 */
function getMatchReasons(match) {
    const currentUser = getCurrentUserProfile();
    const reasons = [];
    
    // Check common interests
    const commonInterests = currentUser.interests?.filter(interest => 
        match.interests.some(i => i.toLowerCase() === interest.toLowerCase())
    ) || [];
    
    if (commonInterests.length > 0) {
        reasons.push(`Shared interests: ${commonInterests.join(', ')}`);
    }
    
    // Check goal compatibility
    if (currentUser.goal === 'tech' && match.userType === 'youth') {
        reasons.push('Can help you learn technology');
    } else if (currentUser.goal === 'experience' && match.userType === 'senior') {
        reasons.push('Has valuable life experience to share');
    }
    
    // Check connection type
    if (match.connectionType === 'grandparent') {
        reasons.push('Perfect for grandparent-style mentorship');
    } else if (match.connectionType === 'companionship') {
        reasons.push('Great for emotional support and companionship');
    }
    
    // Age difference
    const ageDiff = Math.abs((currentUser.age || 25) - match.age);
    if (ageDiff >= 40) {
        reasons.push('Ideal age gap for intergenerational learning');
    }
    
    return reasons.length > 0 ? reasons : ['Compatible profile and interests'];
}

/**
 * Connect with a match
 */
function connectWithMatch(matchId) {
    const match = allMatches.find(m => m.id === matchId);
    if (match) {
        showNotification(`🎉 Sending connection request to ${match.name}...`, 'success');
        
        // Simulate connection request
        setTimeout(() => {
            showNotification(`✅ Connected with ${match.name}! You can now start chatting.`, 'success');
            setTimeout(() => {
                window.location.href = `chat.html?user=${match.id}`;
            }, 1500);
        }, 1000);
    }
}

// Export functions for global use
window.filterMatches = filterMatches;
window.viewProfile = viewProfile;
window.sendMessage = sendMessage;
window.applySmartMatching = applySmartMatching;
window.connectWithMatch = connectWithMatch;
