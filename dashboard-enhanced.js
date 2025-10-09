// Dashboard Enhanced Features

// Skill Tree Data
const skillsData = [
    { id: 1, name: "Digital Helper", icon: "💻", progress: 75, level: 3, unlocked: true, category: "shared" },
    { id: 2, name: "Storyteller", icon: "📖", progress: 100, level: 5, unlocked: true, category: "shared" },
    { id: 3, name: "Tech Learner", icon: "📱", progress: 60, level: 2, unlocked: true, category: "learned" },
    { id: 4, name: "Wisdom Seeker", icon: "🧠", progress: 40, level: 1, unlocked: true, category: "learned" },
    { id: 5, name: "Community Builder", icon: "🤝", progress: 85, level: 4, unlocked: true, category: "shared" },
    { id: 6, name: "Cultural Ambassador", icon: "🌍", progress: 30, level: 1, unlocked: true, category: "learned" },
    { id: 7, name: "Master Mentor", icon: "🎓", progress: 0, level: 0, unlocked: false, category: "shared" },
    { id: 8, name: "Life Coach", icon: "💡", progress: 0, level: 0, unlocked: false, category: "shared" }
];

// Badges Data
const badgesData = [
    { id: 1, name: "Digital Helper", icon: "💻", description: "Helped 10 seniors with tech", earned: true, progress: "10/10" },
    { id: 2, name: "Storyteller", icon: "📚", description: "Shared 5 life stories", earned: true, progress: "5/5" },
    { id: 3, name: "Empathy Star", icon: "⭐", description: "Provided emotional support", earned: true, progress: "Complete" },
    { id: 4, name: "First Connection", icon: "🤝", description: "Made your first match", earned: true, progress: "Complete" },
    { id: 5, name: "Conversation Starter", icon: "💬", description: "Sent 50 messages", earned: true, progress: "50/50" },
    { id: 6, name: "Event Organizer", icon: "📅", description: "Host 3 events", earned: false, progress: "1/3" },
    { id: 7, name: "Global Connector", icon: "🌐", description: "Connect with 5 countries", earned: false, progress: "2/5" },
    { id: 8, name: "Kindness Champion", icon: "❤️", description: "Receive 100 thank yous", earned: false, progress: "67/100" },
    { id: 9, name: "Mentor Master", icon: "🎯", description: "Mentor 20 people", earned: false, progress: "8/20" },
    { id: 10, name: "Community Hero", icon: "🦸", description: "Complete 50 activities", earned: false, progress: "32/50" }
];

// Countries Data
const countriesData = [
    { name: "United States", flag: "🇺🇸", users: 1234 },
    { name: "United Kingdom", flag: "🇬🇧", users: 856 },
    { name: "India", flag: "🇮🇳", users: 2341 },
    { name: "Japan", flag: "🇯🇵", users: 567 },
    { name: "Australia", flag: "🇦🇺", users: 432 },
    { name: "Canada", flag: "🇨🇦", users: 678 },
    { name: "Germany", flag: "🇩🇪", users: 543 },
    { name: "France", flag: "🇫🇷", users: 489 },
    { name: "Brazil", flag: "🇧🇷", users: 712 },
    { name: "Mexico", flag: "🇲🇽", users: 398 },
    { name: "Italy", flag: "🇮🇹", users: 345 },
    { name: "Spain", flag: "🇪🇸", users: 423 }
];

// Learning Circles Data
const learningCirclesData = [
    {
        id: 1,
        name: "Social Media 101",
        icon: "📱",
        description: "Learn Facebook, Instagram, and WhatsApp basics with patient instructors.",
        members: 15,
        schedule: "Mon & Wed, 3 PM"
    },
    {
        id: 2,
        name: "Life Lessons Cafe",
        icon: "☕",
        description: "Share and learn life wisdom over virtual coffee. Open discussions welcome.",
        members: 22,
        schedule: "Tue & Thu, 5 PM"
    },
    {
        id: 3,
        name: "Traditional Cooking",
        icon: "🍳",
        description: "Learn family recipes and cooking techniques passed down through generations.",
        members: 18,
        schedule: "Fri, 6 PM"
    },
    {
        id: 4,
        name: "Digital Photography",
        icon: "📸",
        description: "Master smartphone photography and photo editing for beautiful memories.",
        members: 12,
        schedule: "Sat, 2 PM"
    },
    {
        id: 5,
        name: "Storytelling Workshop",
        icon: "📖",
        description: "Learn to share your stories effectively and preserve family histories.",
        members: 20,
        schedule: "Sun, 4 PM"
    },
    {
        id: 6,
        name: "Online Banking & Safety",
        icon: "🏦",
        description: "Safe online banking, bill payments, and protecting yourself from scams.",
        members: 25,
        schedule: "Wed, 10 AM"
    }
];

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    renderSkillTree();
    renderBadges();
    renderCountries();
    renderLearningCircles();
});

// Render Skill Tree
function renderSkillTree() {
    const grid = document.getElementById('skillTreeGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    skillsData.forEach(skill => {
        const node = document.createElement('div');
        node.className = `skill-node ${skill.unlocked ? 'unlocked' : 'locked'}`;
        
        node.innerHTML = `
            <span class="skill-icon">${skill.icon}</span>
            <div class="skill-name">${skill.name}</div>
            <div class="skill-level">Level ${skill.level}</div>
            ${skill.unlocked ? `
                <div class="skill-progress">
                    <div class="skill-progress-bar">
                        <div class="skill-progress-fill" style="width: ${skill.progress}%"></div>
                    </div>
                    <div class="skill-level">${skill.progress}% Complete</div>
                </div>
            ` : '<div class="skill-level">🔒 Locked</div>'}
        `;
        
        if (skill.unlocked) {
            node.onclick = () => showSkillDetails(skill);
        }
        
        grid.appendChild(node);
    });
}

// Show skill details
function showSkillDetails(skill) {
    alert(`${skill.icon} ${skill.name}\n\nLevel: ${skill.level}\nProgress: ${skill.progress}%\n\nKeep up the great work!`);
}

// Render Badges
function renderBadges() {
    const grid = document.getElementById('badgesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    badgesData.forEach(badge => {
        const card = document.createElement('div');
        card.className = `badge-card ${badge.earned ? 'earned' : 'locked'}`;
        
        card.innerHTML = `
            <span class="badge-icon">${badge.icon}</span>
            <div class="badge-name">${badge.name}</div>
            <div class="badge-description">${badge.description}</div>
            ${!badge.earned ? `<div class="badge-progress">${badge.progress}</div>` : ''}
        `;
        
        card.onclick = () => showBadgeDetails(badge);
        
        grid.appendChild(card);
    });
}

// Show badge details
function showBadgeDetails(badge) {
    if (badge.earned) {
        alert(`🎉 ${badge.name}\n\n${badge.description}\n\nEarned! Congratulations!`);
    } else {
        alert(`${badge.icon} ${badge.name}\n\n${badge.description}\n\nProgress: ${badge.progress}\n\nKeep going!`);
    }
}

// Mood Check-in
function selectMood(mood) {
    const options = document.querySelectorAll('.mood-option');
    options.forEach(opt => opt.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    const messageDiv = document.getElementById('moodMessage');
    messageDiv.style.display = 'block';
    
    const messages = {
        amazing: "That's wonderful! 🎉 Keep spreading that positive energy!",
        good: "Great to hear! 😊 Have a fantastic day!",
        okay: "Thanks for sharing. Remember, we're here for you! 💙",
        sad: "We're here to support you. Would you like to talk to someone? 💙",
        lonely: "You're not alone. Let us connect you with caring community members. ❤️"
    };
    
    messageDiv.innerHTML = messages[mood];
    
    // If sad or lonely, offer support
    if (mood === 'sad' || mood === 'lonely') {
        setTimeout(() => {
            if (confirm('Would you like us to connect you with a caring community member for emotional support?')) {
                window.location.href = 'matching.html?type=emotional-support';
            }
        }, 1000);
    }
}

// Render Countries
function renderCountries() {
    const grid = document.getElementById('countriesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    countriesData.forEach(country => {
        const card = document.createElement('div');
        card.className = 'country-card';
        
        card.innerHTML = `
            <div class="country-flag">${country.flag}</div>
            <div class="country-name">${country.name}</div>
            <div class="country-users">${country.users} active users</div>
        `;
        
        card.onclick = () => connectToCountry(country);
        
        grid.appendChild(card);
    });
}

// Connect to country
function connectToCountry(country) {
    alert(`Connect with ${country.name} ${country.flag}\n\nDiscover ${country.users} users sharing their culture and traditions!\n\nFeature coming soon!`);
}

// Render Learning Circles
function renderLearningCircles() {
    const grid = document.getElementById('circlesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    learningCirclesData.forEach(circle => {
        const card = document.createElement('div');
        card.className = 'circle-card';
        
        card.innerHTML = `
            <div class="circle-icon">${circle.icon}</div>
            <div class="circle-name">${circle.name}</div>
            <div class="circle-description">${circle.description}</div>
            <div class="circle-meta">
                <div class="circle-members">
                    <span>👥</span>
                    <span>${circle.members} members</span>
                </div>
                <div class="circle-schedule">
                    <span>📅</span>
                    <span>${circle.schedule}</span>
                </div>
            </div>
        `;
        
        card.onclick = () => joinLearningCircle(circle);
        
        grid.appendChild(card);
    });
}

// Join learning circle
function joinLearningCircle(circle) {
    if (confirm(`Join "${circle.name}"?\n\n${circle.description}\n\nSchedule: ${circle.schedule}\nMembers: ${circle.members}\n\nWould you like to join this learning circle?`)) {
        alert(`Welcome to ${circle.name}! 🎉\n\nYou'll receive an email with the meeting link and details.`);
    }
}

// Voice Recording
let isRecording = false;
let recordingTimer = null;
let recordingSeconds = 0;

function toggleVoiceRecording() {
    const btn = document.getElementById('voiceRecordBtn');
    
    if (!isRecording) {
        // Start recording
        isRecording = true;
        btn.classList.add('recording');
        btn.innerHTML = '⏹️';
        recordingSeconds = 0;
        
        // Simulate recording
        recordingTimer = setInterval(() => {
            recordingSeconds++;
            if (recordingSeconds >= 60) {
                stopVoiceRecording();
            }
        }, 1000);
        
        alert('🎤 Recording started!\n\nSpeak your message. Click again to stop.');
    } else {
        stopVoiceRecording();
    }
}

function stopVoiceRecording() {
    isRecording = false;
    const btn = document.getElementById('voiceRecordBtn');
    btn.classList.remove('recording');
    btn.innerHTML = '🎤';
    
    if (recordingTimer) {
        clearInterval(recordingTimer);
        recordingTimer = null;
    }
    
    if (recordingSeconds > 0) {
        alert(`✅ Voice message recorded!\n\nDuration: ${recordingSeconds} seconds\n\nYour message is ready to send.`);
    }
    
    recordingSeconds = 0;
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        alert('You have been logged out successfully!');
        window.location.href = 'index.html';
    }
}
