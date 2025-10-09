// Memory Wall Data
const memoriesData = [
    {
        id: 1,
        title: "First Video Call Success!",
        category: "learning",
        description: "After three sessions, Mrs. Chen successfully video called her grandson in Australia! The joy on her face was priceless.",
        author: "Sarah Johnson",
        authorEmoji: "👩‍🎓",
        date: "2025-10-05",
        likes: 156,
        comments: 23,
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
        id: 2,
        title: "Traditional Bread Making Workshop",
        category: "activities",
        description: "Maria taught us her grandmother's 100-year-old bread recipe. The aroma filled the entire community center!",
        author: "Alex Chen",
        authorEmoji: "👨‍🎓",
        date: "2025-10-03",
        likes: 234,
        comments: 45,
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
        id: 3,
        title: "Community Garden Project Complete",
        category: "projects",
        description: "Six months of work by seniors and youth together. Our intergenerational garden is now thriving with vegetables and flowers!",
        author: "Robert Williams",
        authorEmoji: "👴",
        date: "2025-10-01",
        likes: 389,
        comments: 67,
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
        id: 4,
        title: "Margaret's 75th Birthday Celebration",
        category: "celebrations",
        description: "The whole GenLink community came together to celebrate Margaret's birthday. She was so touched by everyone's love!",
        author: "Community Team",
        authorEmoji: "🎉",
        date: "2025-09-28",
        likes: 512,
        comments: 89,
        gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    },
    {
        id: 5,
        title: "Woodworking Class with Mr. Davis",
        category: "learning",
        description: "Learning traditional woodworking techniques from a master craftsman. Made my first birdhouse today!",
        author: "Michael Brown",
        authorEmoji: "👨‍🎓",
        date: "2025-09-25",
        likes: 198,
        comments: 34,
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    },
    {
        id: 6,
        title: "Storytelling Night Success",
        category: "activities",
        description: "Amazing evening listening to stories from the 1960s. History came alive through personal experiences!",
        author: "Priya Patel",
        authorEmoji: "👩‍🎓",
        date: "2025-09-22",
        likes: 276,
        comments: 52,
        gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)"
    },
    {
        id: 7,
        title: "Digital Art Created Together",
        category: "projects",
        description: "Dorothy learned digital art on iPad while teaching me watercolor techniques. This is our collaborative piece!",
        author: "Lisa Wong",
        authorEmoji: "👩‍🎓",
        date: "2025-09-20",
        likes: 445,
        comments: 71,
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
    },
    {
        id: 8,
        title: "Family Recipe Book Published",
        category: "projects",
        description: "After 6 months of collaboration, we published a book with 50 traditional family recipes from our senior members!",
        author: "Maria Rodriguez",
        authorEmoji: "👵",
        date: "2025-09-18",
        likes: 623,
        comments: 98,
        gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)"
    },
    {
        id: 9,
        title: "Tech Help Session at Library",
        category: "learning",
        description: "Helped 15 seniors set up email and social media accounts. So rewarding to see their excitement!",
        author: "David Kim",
        authorEmoji: "👨‍💻",
        date: "2025-09-15",
        likes: 187,
        comments: 29,
        gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)"
    },
    {
        id: 10,
        title: "Knitting Circle Meetup",
        category: "activities",
        description: "Learning to knit from expert hands. Made scarves for the local shelter together!",
        author: "Emma Wilson",
        authorEmoji: "👩‍🎓",
        date: "2025-09-12",
        likes: 298,
        comments: 43,
        gradient: "linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)"
    },
    {
        id: 11,
        title: "Grandparents Day Special Event",
        category: "celebrations",
        description: "Beautiful celebration connecting youth without grandparents with senior volunteers. Tears of joy all around!",
        author: "Thomas Anderson",
        authorEmoji: "👴",
        date: "2025-09-10",
        likes: 734,
        comments: 112,
        gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)"
    },
    {
        id: 12,
        title: "Pottery Workshop Success",
        category: "learning",
        description: "Rajesh taught us traditional pottery techniques. My first clay pot is wonky but I'm proud!",
        author: "Sophie Martinez",
        authorEmoji: "👩‍🎓",
        date: "2025-09-08",
        likes: 356,
        comments: 58,
        gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)"
    },
    {
        id: 13,
        title: "Intergenerational Book Club",
        category: "activities",
        description: "First meeting of our book club! Discussing classics with fresh perspectives from both generations.",
        author: "James Chen",
        authorEmoji: "👴",
        date: "2025-09-05",
        likes: 223,
        comments: 41,
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
        id: 14,
        title: "Community Mural Completed",
        category: "projects",
        description: "Our intergenerational mural is finished! It tells the story of our community through art.",
        author: "Community Team",
        authorEmoji: "🎨",
        date: "2025-09-02",
        likes: 567,
        comments: 87,
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
        id: 15,
        title: "First Smartphone Purchase",
        category: "learning",
        description: "Helped Mr. Johnson buy and set up his first smartphone at age 78. He's already sending emojis!",
        author: "Rachel Green",
        authorEmoji: "👩‍🎓",
        date: "2025-08-30",
        likes: 412,
        comments: 64,
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    }
];

let currentMemoryIndex = 0;
let filteredMemories = [...memoriesData];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderMemories(memoriesData);
    setupFilters();
    setupUploadArea();
});

// Render memories grid
function renderMemories(memories) {
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    
    memories.forEach((memory, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.onclick = () => openMemoryModal(index);
        
        card.innerHTML = `
            <div class="memory-card-image" style="background: ${memory.gradient}">
                <div class="memory-placeholder-icon">📷</div>
                <div class="memory-card-overlay">
                    <span class="memory-card-category">${getCategoryLabel(memory.category)}</span>
                    <div class="memory-card-title">${memory.title}</div>
                </div>
            </div>
            <div class="memory-card-info">
                <div class="memory-card-author">
                    <div class="memory-card-avatar">${memory.authorEmoji}</div>
                    <div>
                        <div class="memory-card-author-name">${memory.author}</div>
                        <div class="memory-card-date">${formatDate(memory.date)}</div>
                    </div>
                </div>
                <p class="memory-card-description">${memory.description}</p>
                <div class="memory-card-stats">
                    <span>❤️ ${memory.likes}</span>
                    <span>💬 ${memory.comments}</span>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Get category label
function getCategoryLabel(category) {
    const labels = {
        activities: '🎯 Activity',
        projects: '🎨 Project',
        celebrations: '🎉 Celebration',
        learning: '📚 Learning'
    };
    return labels[category] || category;
}

// Format date
function formatDate(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Setup filters
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            if (filter === 'all') {
                filteredMemories = [...memoriesData];
            } else {
                filteredMemories = memoriesData.filter(memory => memory.category === filter);
            }
            
            renderMemories(filteredMemories);
        });
    });
}

// Open memory modal
function openMemoryModal(index) {
    currentMemoryIndex = index;
    const modal = document.getElementById('memoryModal');
    const memory = filteredMemories[index];
    
    // Update modal content
    const imageContainer = document.getElementById('memoryImageContainer');
    imageContainer.style.background = memory.gradient;
    imageContainer.innerHTML = `
        <div style="text-align: center; color: white;">
            <div style="font-size: 8rem; margin-bottom: 1rem;">📷</div>
            <p style="font-size: 1.2rem; opacity: 0.9;">Photo placeholder</p>
        </div>
    `;
    
    document.getElementById('memoryAuthorAvatar').innerHTML = memory.authorEmoji;
    document.getElementById('memoryAuthorName').textContent = memory.author;
    document.getElementById('memoryDate').textContent = formatDate(memory.date);
    document.getElementById('memoryCategoryBadge').textContent = getCategoryLabel(memory.category);
    document.getElementById('memoryTitle').textContent = memory.title;
    document.getElementById('memoryDescription').textContent = memory.description;
    document.getElementById('memoryLikes').textContent = memory.likes;
    document.getElementById('memoryComments').textContent = memory.comments;
    
    // Load comments
    loadComments(memory);
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close memory modal
function closeMemoryModal() {
    const modal = document.getElementById('memoryModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Navigate memories
function navigateMemory(direction) {
    currentMemoryIndex += direction;
    
    if (currentMemoryIndex < 0) {
        currentMemoryIndex = filteredMemories.length - 1;
    } else if (currentMemoryIndex >= filteredMemories.length) {
        currentMemoryIndex = 0;
    }
    
    openMemoryModal(currentMemoryIndex);
}

// Load comments
function loadComments(memory) {
    const commentsSection = document.getElementById('memoryCommentsSection');
    
    const sampleComments = [
        { author: "Margaret Thompson", text: "This is so beautiful! What a wonderful memory to share." },
        { author: "Alex Chen", text: "I was there! Such an amazing experience 💕" },
        { author: "Robert Williams", text: "Keep up the great work everyone!" }
    ];
    
    commentsSection.innerHTML = `
        <h3>Comments (${memory.comments})</h3>
        ${sampleComments.map(comment => `
            <div class="comment">
                <div class="comment-author">${comment.author}</div>
                <div class="comment-text">${comment.text}</div>
            </div>
        `).join('')}
    `;
}

// Like memory
function likeMemory() {
    const memory = filteredMemories[currentMemoryIndex];
    memory.likes++;
    document.getElementById('memoryLikes').textContent = memory.likes;
    
    // Add animation
    const likeBtn = event.currentTarget;
    likeBtn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        likeBtn.style.transform = 'scale(1)';
    }, 200);
}

// Comment on memory
function commentMemory() {
    const comment = prompt('Add a comment:');
    if (comment) {
        const memory = filteredMemories[currentMemoryIndex];
        memory.comments++;
        document.getElementById('memoryComments').textContent = memory.comments;
        alert('Comment added successfully!');
        loadComments(memory);
    }
}

// Share memory
function shareMemory() {
    const memory = filteredMemories[currentMemoryIndex];
    alert(`Sharing: "${memory.title}"\n\nShare functionality would be implemented here!`);
}

// Setup upload area
function setupUploadArea() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('memoryFile');
    
    if (!uploadArea || !fileInput) return;
    
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            uploadArea.innerHTML = `
                <div class="upload-icon">✅</div>
                <p><strong>${file.name}</strong></p>
                <p class="upload-hint">Click to change photo</p>
            `;
        }
    });
    
    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.background = '#F8BBD0';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.background = '#FCE4EC';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.background = '#FCE4EC';
        
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            fileInput.files = e.dataTransfer.files;
            uploadArea.innerHTML = `
                <div class="upload-icon">✅</div>
                <p><strong>${file.name}</strong></p>
                <p class="upload-hint">Click to change photo</p>
            `;
        }
    });
}

// Open upload modal
function openUploadModal() {
    document.getElementById('uploadModal').style.display = 'flex';
}

// Close upload modal
function closeUploadModal() {
    document.getElementById('uploadModal').style.display = 'none';
}

// Handle upload form
document.getElementById('uploadMemoryForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const title = document.getElementById('memoryTitleInput').value;
    
    alert(`Memory "${title}" shared successfully!\n\nYour memory has been added to the wall.`);
    closeUploadModal();
    this.reset();
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('memoryModal');
    if (modal && modal.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            navigateMemory(-1);
        } else if (e.key === 'ArrowRight') {
            navigateMemory(1);
        } else if (e.key === 'Escape') {
            closeMemoryModal();
        }
    }
});

// Close modal on outside click
window.addEventListener('click', function(e) {
    if (e.target.id === 'memoryModal') {
        closeMemoryModal();
    }
    if (e.target.id === 'uploadModal') {
        closeUploadModal();
    }
});
