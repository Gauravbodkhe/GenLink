// Story Reels Data
const reelsData = [
    {
        id: 1,
        title: "My First Day at School in 1955",
        author: "Margaret Thompson",
        age: 72,
        type: "memory",
        description: "I remember walking 3 miles to school with my siblings. The excitement and nervousness of that first day still feels fresh.",
        likes: 234,
        duration: "45s",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        emoji: "👵"
    },
    {
        id: 2,
        title: "The Secret to a Happy Marriage",
        author: "Robert Williams",
        age: 68,
        type: "wisdom",
        description: "After 45 years of marriage, I've learned that listening is more important than being right.",
        likes: 567,
        duration: "30s",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        emoji: "👴"
    },
    {
        id: 3,
        title: "How to Make Traditional Bread",
        author: "Maria Rodriguez",
        age: 75,
        type: "skill",
        description: "My grandmother taught me this recipe 60 years ago. Let me show you the technique that's been passed down for generations.",
        likes: 892,
        duration: "60s",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        emoji: "👵"
    },
    {
        id: 4,
        title: "When I Met My Best Friend",
        author: "James Chen",
        age: 70,
        type: "memory",
        description: "We met during the war, and 50 years later, we still talk every week. True friendship never ages.",
        likes: 445,
        duration: "42s",
        gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        emoji: "👴"
    },
    {
        id: 5,
        title: "Life Advice for Young People",
        author: "Dorothy Chen",
        age: 71,
        type: "wisdom",
        description: "Don't wait for the perfect moment. Take the moment and make it perfect. That's what I learned in my 71 years.",
        likes: 1023,
        duration: "35s",
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        emoji: "👵"
    },
    {
        id: 6,
        title: "The Day I Learned to Drive",
        author: "Thomas Anderson",
        age: 73,
        type: "humor",
        description: "I crashed into my neighbor's fence on my first try! We laugh about it now, but back then... not so much!",
        likes: 678,
        duration: "50s",
        gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
        emoji: "👴"
    },
    {
        id: 7,
        title: "Traditional Embroidery Technique",
        author: "Priya Patel",
        age: 69,
        type: "skill",
        description: "This embroidery pattern has been in my family for 200 years. Each stitch tells a story.",
        likes: 534,
        duration: "55s",
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        emoji: "👵"
    },
    {
        id: 8,
        title: "Overcoming Life's Challenges",
        author: "Samuel Johnson",
        age: 76,
        type: "wisdom",
        description: "I've faced many storms in life. The key is to dance in the rain, not wait for it to pass.",
        likes: 789,
        duration: "40s",
        gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
        emoji: "👴"
    },
    {
        id: 9,
        title: "My Granddaughter's First Words",
        author: "Elizabeth Brown",
        age: 68,
        type: "memory",
        description: "She called me 'Nana' for the first time yesterday. My heart melted. Being a grandparent is the greatest gift.",
        likes: 923,
        duration: "38s",
        gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
        emoji: "👵"
    },
    {
        id: 10,
        title: "The Time I Forgot My Anniversary",
        author: "Henry Davis",
        age: 74,
        type: "humor",
        description: "I forgot our 30th anniversary. My wife still reminds me 10 years later! Learn from my mistake, young folks!",
        likes: 1245,
        duration: "48s",
        gradient: "linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)",
        emoji: "👴"
    },
    {
        id: 11,
        title: "How to Plant a Garden",
        author: "Rajesh Kumar",
        age: 69,
        type: "skill",
        description: "Gardening taught me patience and respect for nature. Let me share the wisdom of the soil.",
        likes: 612,
        duration: "58s",
        gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
        emoji: "👴"
    },
    {
        id: 12,
        title: "Finding Joy in Simple Things",
        author: "Lisa Wong",
        age: 67,
        type: "wisdom",
        description: "A cup of tea, a good book, and sunshine through the window. That's all you need for happiness.",
        likes: 856,
        duration: "32s",
        gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
        emoji: "👵"
    }
];

let currentReelIndex = 0;
let filteredReels = [...reelsData];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderReels(reelsData);
    setupFilters();
    setupUploadArea();
});

// Render reels grid
function renderReels(reels) {
    const grid = document.getElementById('reelsGrid');
    grid.innerHTML = '';
    
    reels.forEach((reel, index) => {
        const card = document.createElement('div');
        card.className = 'reel-card';
        card.onclick = () => openReelModal(index);
        
        card.innerHTML = `
            <div class="reel-thumbnail" style="background: ${reel.gradient}">
                <div class="reel-play-icon">▶️</div>
                <div class="reel-type-badge">${getTypeBadge(reel.type)}</div>
            </div>
            <div class="reel-card-info">
                <div class="reel-card-author">
                    <div class="reel-card-author-img">${reel.emoji}</div>
                    <div class="reel-card-author-name">${reel.author}, ${reel.age}</div>
                </div>
                <div class="reel-card-title">${reel.title}</div>
                <div class="reel-card-stats">
                    <span>❤️ ${reel.likes}</span>
                    <span>⏱️ ${reel.duration}</span>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Get type badge
function getTypeBadge(type) {
    const badges = {
        memory: '💭 Memory',
        wisdom: '💡 Wisdom',
        skill: '🎯 Skill',
        humor: '😄 Humor'
    };
    return badges[type] || type;
}

// Setup filters
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter reels
            const filter = this.dataset.filter;
            if (filter === 'all') {
                filteredReels = [...reelsData];
            } else {
                filteredReels = reelsData.filter(reel => reel.type === filter);
            }
            
            renderReels(filteredReels);
        });
    });
}

// Open reel modal
function openReelModal(index) {
    currentReelIndex = index;
    const modal = document.getElementById('reelModal');
    const reel = filteredReels[index];
    
    // Update modal content
    document.getElementById('reelAuthorImg').src = '';
    document.getElementById('reelAuthorImg').style.background = reel.gradient;
    document.getElementById('reelAuthorImg').innerHTML = reel.emoji;
    document.getElementById('reelAuthorName').textContent = reel.author;
    document.getElementById('reelAuthorAge').textContent = `${reel.age} years old`;
    document.getElementById('reelDescription').textContent = reel.description;
    document.getElementById('reelLikes').textContent = reel.likes;
    
    // Update video container
    const videoContainer = document.getElementById('reelVideoContainer');
    videoContainer.style.background = reel.gradient;
    videoContainer.innerHTML = `
        <div class="reel-placeholder">
            <div class="reel-placeholder-icon">🎥</div>
            <h3>${reel.title}</h3>
            <p>Audio/Video player would appear here</p>
            <button class="btn btn-primary" style="margin-top: 1rem;">▶️ Play Story</button>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close reel modal
function closeReelModal() {
    const modal = document.getElementById('reelModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Navigate reels
function navigateReel(direction) {
    currentReelIndex += direction;
    
    if (currentReelIndex < 0) {
        currentReelIndex = filteredReels.length - 1;
    } else if (currentReelIndex >= filteredReels.length) {
        currentReelIndex = 0;
    }
    
    openReelModal(currentReelIndex);
}

// Like reel
function likeReel() {
    const reel = filteredReels[currentReelIndex];
    reel.likes++;
    document.getElementById('reelLikes').textContent = reel.likes;
    
    // Add animation
    const likeBtn = event.currentTarget;
    likeBtn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        likeBtn.style.transform = 'scale(1)';
    }, 200);
}

// Share reel
function shareReel() {
    const reel = filteredReels[currentReelIndex];
    alert(`Sharing: "${reel.title}" by ${reel.author}\n\nShare functionality would be implemented here!`);
}

// Remix reel
function remixReel() {
    const reel = filteredReels[currentReelIndex];
    alert(`Create your response to: "${reel.title}"\n\nRemix/Response feature would be implemented here!`);
}

// Setup upload area
function setupUploadArea() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('reelFile');
    
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            uploadArea.innerHTML = `
                <div class="upload-icon">✅</div>
                <p><strong>${file.name}</strong></p>
                <p class="upload-hint">Click to change file</p>
            `;
        }
    });
    
    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.background = '#FFE0B2';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.background = '#FFF8E1';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.background = '#FFF8E1';
        
        const file = e.dataTransfer.files[0];
        if (file) {
            fileInput.files = e.dataTransfer.files;
            uploadArea.innerHTML = `
                <div class="upload-icon">✅</div>
                <p><strong>${file.name}</strong></p>
                <p class="upload-hint">Click to change file</p>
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
document.getElementById('uploadReelForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const title = document.getElementById('reelTitle').value;
    const type = document.getElementById('reelType').value;
    
    alert(`Story Reel "${title}" uploaded successfully!\n\nYour story will be reviewed and published soon.`);
    closeUploadModal();
    this.reset();
});

// Close modal handlers
document.querySelector('.reel-close')?.addEventListener('click', closeReelModal);

document.getElementById('reelModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeReelModal();
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('reelModal');
    if (modal.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            navigateReel(-1);
        } else if (e.key === 'ArrowRight') {
            navigateReel(1);
        } else if (e.key === 'Escape') {
            closeReelModal();
        }
    }
});
