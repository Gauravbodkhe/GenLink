// Cultural Storytelling Hub JavaScript

const sampleStories = [
    {
        id: 1,
        title: "My Journey from Farm to City",
        author: "Robert Williams, 68",
        category: "life-lessons",
        region: "rural",
        excerpt: "Growing up on a farm taught me the value of hard work and patience. When I moved to the city at 25...",
        content: "Growing up on a farm in rural Kansas taught me the value of hard work and patience. Every morning started before sunrise, tending to animals and crops. When I moved to the city at 25 to pursue engineering, I carried those lessons with me. The transition wasn't easy, but the discipline I learned on the farm helped me succeed in my career. Now, I want to share these values with the younger generation and help them understand where their food comes from.",
        date: "2025-01-15",
        likes: 45,
        hasAudio: true
    },
    {
        id: 2,
        title: "Traditional Chinese New Year Celebrations",
        author: "Dorothy Chen, 75",
        category: "traditions",
        region: "international",
        excerpt: "In my childhood in Beijing, Chinese New Year was the most magical time of year...",
        content: "In my childhood in Beijing, Chinese New Year was the most magical time of year. We would spend weeks preparing - cleaning every corner of the house, making dumplings together as a family, and writing calligraphy on red paper. The reunion dinner on New Year's Eve was sacred; no matter where family members were, they would return home. I remember the sound of firecrackers, the smell of incense, and my grandmother's stories about the zodiac animals. These traditions connect us to our ancestors and remind us of what truly matters - family, respect, and gratitude.",
        date: "2025-01-20",
        likes: 67,
        hasAudio: true
    },
    {
        id: 3,
        title: "Surviving the Great Recession",
        author: "Margaret Thompson, 72",
        category: "history",
        region: "urban",
        excerpt: "The 2008 financial crisis taught me resilience I never knew I had...",
        content: "The 2008 financial crisis hit our family hard. My husband lost his job, and we had to make difficult choices. But we learned to live with less, to appreciate what we had, and to support each other. We started a community garden in our neighborhood, sharing vegetables with families in need. That experience taught me that true wealth isn't in your bank account - it's in your relationships and your ability to adapt. Young people today face their own economic challenges, and I want them to know that resilience and community can get you through anything.",
        date: "2025-01-10",
        likes: 52,
        hasAudio: false
    },
    {
        id: 4,
        title: "My Grandmother's Secret Pasta Recipe",
        author: "Maria Rodriguez, 73",
        category: "recipes",
        region: "international",
        excerpt: "This recipe has been passed down through four generations of Italian women in my family...",
        content: "This pasta recipe has been passed down through four generations of Italian women in my family. My grandmother taught me when I was just 10 years old, and now I'm teaching my great-grandchildren. The secret isn't just in the ingredients - it's in the love and patience you put into making it. You knead the dough for exactly 10 minutes, let it rest for 30, and roll it thin enough to see your hand through it. But more importantly, you make it with people you love, sharing stories and laughter. That's what makes it taste like home.",
        date: "2025-01-25",
        likes: 89,
        hasAudio: true
    },
    {
        id: 5,
        title: "40 Years as a Teacher",
        author: "James Patterson, 70",
        category: "career",
        region: "urban",
        excerpt: "Teaching wasn't just my job - it was my calling. Over four decades, I watched education transform...",
        content: "Teaching wasn't just my job - it was my calling. Over four decades in the classroom, I watched education transform from chalkboards to smartboards, from encyclopedias to the internet. But one thing never changed: the look in a student's eyes when they finally understand something difficult. I've taught thousands of students, and many still write to me. The key to good teaching isn't just knowledge - it's patience, empathy, and believing in every student's potential. To young teachers today: don't let standardized tests make you forget why you started. Every child deserves a teacher who believes in them.",
        date: "2025-01-18",
        likes: 73,
        hasAudio: false
    },
    {
        id: 6,
        title: "Traditional Quilting Patterns",
        author: "Helen Baker, 70",
        category: "traditions",
        region: "rural",
        excerpt: "Each quilt tells a story. My mother taught me to quilt when I was seven...",
        content: "Each quilt tells a story. My mother taught me to quilt when I was seven, and her mother taught her. We would sit together on the porch, stitching patterns that had been passed down for generations. The 'Log Cabin' pattern represented home and warmth. The 'Wedding Ring' symbolized love and unity. These weren't just blankets - they were family histories sewn in fabric. I've made quilts for all my grandchildren, each one unique, each one carrying our family's story. In today's fast-paced world, this slow, deliberate craft reminds us to take our time and create something meaningful.",
        date: "2025-01-12",
        likes: 61,
        hasAudio: true
    }
];

let allStories = [...sampleStories];
let filteredStories = [...sampleStories];

document.addEventListener('DOMContentLoaded', function() {
    loadStories();
    setupUploadForm();
    setupModalHandlers();
});

function loadStories() {
    const storiesGrid = document.getElementById('storiesGrid');
    
    if (filteredStories.length === 0) {
        storiesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <p style="font-size: 1.2rem; color: var(--text-light);">
                    No stories found. Try adjusting your filters or be the first to share!
                </p>
            </div>
        `;
        return;
    }
    
    storiesGrid.innerHTML = filteredStories.map(story => `
        <div class="story-card" onclick="viewStory(${story.id})">
            <div class="story-header">
                <span class="story-category">${getCategoryLabel(story.category)}</span>
                ${story.hasAudio ? '<span class="story-audio-badge">🎙️ Audio</span>' : ''}
            </div>
            <h3>${story.title}</h3>
            <p class="story-author">By ${story.author}</p>
            <p class="story-excerpt">${story.excerpt}</p>
            <div class="story-footer">
                <span class="story-date">${formatDate(story.date)}</span>
                <span class="story-likes">❤️ ${story.likes}</span>
            </div>
        </div>
    `).join('');
}

function filterStories() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const regionFilter = document.getElementById('regionFilter').value;
    
    filteredStories = allStories.filter(story => {
        if (categoryFilter !== 'all' && story.category !== categoryFilter) {
            return false;
        }
        if (regionFilter !== 'all' && story.region !== regionFilter) {
            return false;
        }
        return true;
    });
    
    loadStories();
}

function viewStory(storyId) {
    const story = allStories.find(s => s.id === storyId);
    if (!story) return;
    
    const storyDetail = document.getElementById('storyDetail');
    storyDetail.innerHTML = `
        <div class="story-detail">
            <span class="story-category">${getCategoryLabel(story.category)}</span>
            <h2>${story.title}</h2>
            <p class="story-author">By ${story.author}</p>
            <p class="story-date">${formatDate(story.date)}</p>
            
            ${story.hasAudio ? `
                <div class="story-audio-player">
                    <button class="btn btn-primary" onclick="playStoryAudio(${story.id})">
                        <span class="btn-icon">▶️</span>
                        Listen to Audio Version
                    </button>
                </div>
            ` : ''}
            
            <div class="story-content">
                <p>${story.content}</p>
            </div>
            
            <div class="story-actions">
                <button class="btn btn-secondary" onclick="likeStory(${story.id})">
                    ❤️ Like (${story.likes})
                </button>
                <button class="btn btn-secondary" onclick="shareStory(${story.id})">
                    📤 Share
                </button>
            </div>
        </div>
    `;
    
    openModal('storyModal');
}

function playStoryAudio(storyId) {
    showNotification('🎙️ Audio playback feature coming soon!', 'info');
}

function likeStory(storyId) {
    const story = allStories.find(s => s.id === storyId);
    if (story) {
        story.likes++;
        showNotification('Story liked! ❤️', 'success');
        viewStory(storyId); // Refresh the view
        loadStories(); // Update the grid
    }
}

function shareStory(storyId) {
    showNotification('📤 Story link copied to clipboard!', 'success');
}

function openUploadModal() {
    openModal('uploadModal');
}

function setupUploadForm() {
    const uploadForm = document.getElementById('uploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const newStory = {
                id: allStories.length + 1,
                title: formData.get('storyTitle'),
                author: 'You',
                category: formData.get('storyCategory'),
                region: 'urban',
                excerpt: formData.get('storyContent').substring(0, 100) + '...',
                content: formData.get('storyContent'),
                date: new Date().toISOString().split('T')[0],
                likes: 0,
                hasAudio: formData.get('storyAudio') && formData.get('storyAudio').size > 0
            };
            
            allStories.unshift(newStory);
            filteredStories = [...allStories];
            
            showNotification('✨ Your story has been published!', 'success');
            closeModal('uploadModal');
            e.target.reset();
            loadStories();
        });
    }
}

function setupModalHandlers() {
    // Close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) closeModal(modal.id);
        });
    });
}

function getCategoryLabel(category) {
    const labels = {
        'life-lessons': 'Life Lessons',
        'traditions': 'Traditions & Culture',
        'history': 'Historical Events',
        'family': 'Family Stories',
        'career': 'Career & Work',
        'recipes': 'Recipes & Cooking'
    };
    return labels[category] || category;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Export functions
window.filterStories = filterStories;
window.viewStory = viewStory;
window.playStoryAudio = playStoryAudio;
window.likeStory = likeStory;
window.shareStory = shareStory;
window.openUploadModal = openUploadModal;
