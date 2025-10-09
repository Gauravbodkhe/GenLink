// Joint Projects JavaScript

const sampleProjects = [
    {
        id: 1,
        title: "The Johnson Family Tree",
        type: "family-tree",
        status: "active",
        description: "Creating a comprehensive digital family tree spanning 5 generations with photos, stories, and historical documents.",
        creator: "Margaret Thompson, 72",
        participants: ["Alex Chen, 19", "Sarah Martinez, 22"],
        lookingFor: "Tech help with genealogy software, scanning old photos",
        progress: 65,
        startDate: "2024-12-01"
    },
    {
        id: 2,
        title: "Community Garden Initiative",
        type: "community",
        status: "active",
        description: "Building a community garden where seniors teach traditional farming methods while youth help with modern irrigation systems and social media promotion.",
        creator: "Robert Williams, 68",
        participants: ["Michael Johnson, 20", "Emma Davis, 21"],
        lookingFor: "More volunteers, gardening enthusiasts, social media help",
        progress: 40,
        startDate: "2025-01-05"
    },
    {
        id: 3,
        title: "Grandma's Recipe Book",
        type: "book",
        status: "planning",
        description: "Compiling traditional family recipes from multiple cultures into a beautifully designed cookbook with stories behind each dish.",
        creator: "Dorothy Chen, 75",
        participants: ["Sarah Martinez, 22"],
        lookingFor: "Graphic designers, photographers, more recipe contributors",
        progress: 20,
        startDate: "2025-01-20"
    },
    {
        id: 4,
        title: "World War II Memories Archive",
        type: "digital-archive",
        status: "active",
        description: "Recording and preserving first-hand accounts and memories from WWII veterans and their families for educational purposes.",
        creator: "James Patterson, 70",
        participants: ["Michael Johnson, 20", "Alex Chen, 19"],
        lookingFor: "Video editing skills, transcription help, web development",
        progress: 55,
        startDate: "2024-11-15"
    },
    {
        id: 5,
        title: "Traditional Quilting Workshop",
        type: "art",
        status: "active",
        description: "Teaching traditional quilting patterns while creating a community quilt that tells the story of our neighborhood.",
        creator: "Helen Baker, 70",
        participants: ["Emma Davis, 21", "Sarah Martinez, 22"],
        lookingFor: "More participants, fabric donations, exhibition space",
        progress: 75,
        startDate: "2024-10-01"
    },
    {
        id: 6,
        title: "Digital Literacy Program",
        type: "education",
        status: "active",
        description: "Youth teaching seniors smartphone basics, online safety, and social media in weekly sessions at the community center.",
        creator: "Alex Chen, 19",
        participants: ["Margaret Thompson, 72", "Dorothy Chen, 75", "Robert Williams, 68"],
        lookingFor: "More youth volunteers, teaching materials, venue support",
        progress: 80,
        startDate: "2024-09-01"
    },
    {
        id: 7,
        title: "Neighborhood History Book",
        type: "book",
        status: "planning",
        description: "Documenting the history of our neighborhood through interviews, old photographs, and personal stories from long-time residents.",
        creator: "James Patterson, 70",
        participants: ["Michael Johnson, 20"],
        lookingFor: "Writers, photographers, historians, old photos",
        progress: 15,
        startDate: "2025-02-01"
    },
    {
        id: 8,
        title: "Intergenerational Art Exhibition",
        type: "art",
        status: "completed",
        description: "A collaborative art exhibition featuring works created by senior-youth pairs, exploring themes of time, memory, and connection.",
        creator: "Maria Rodriguez, 73",
        participants: ["Emma Davis, 21", "Sarah Martinez, 22", "Alex Chen, 19"],
        lookingFor: "Project completed! View the gallery online.",
        progress: 100,
        startDate: "2024-06-01"
    }
];

let allProjects = [...sampleProjects];
let filteredProjects = [...sampleProjects];

document.addEventListener('DOMContentLoaded', function() {
    loadProjects();
    setupCreateProjectForm();
    setupModalHandlers();
});

function loadProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    if (filteredProjects.length === 0) {
        projectsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <p style="font-size: 1.2rem; color: var(--text-light);">
                    No projects found. Try adjusting your filters or create a new project!
                </p>
            </div>
        `;
        return;
    }
    
    projectsGrid.innerHTML = filteredProjects.map(project => `
        <div class="project-card" onclick="viewProject(${project.id})">
            <div class="project-icon">${getProjectIcon(project.type)}</div>
            <h3>${project.title}</h3>
            <p style="color: var(--text-light); font-size: var(--font-size-base); margin-bottom: var(--spacing-sm);">
                ${project.description.substring(0, 120)}...
            </p>
            <div class="project-participants">
                <span>👥 ${project.participants.length + 1} participants</span>
            </div>
            <div style="margin: var(--spacing-sm) 0;">
                <div style="background-color: var(--bg-light); border-radius: var(--radius-sm); height: 8px; overflow: hidden;">
                    <div style="background: linear-gradient(90deg, var(--primary-color), var(--secondary-color)); height: 100%; width: ${project.progress}%; transition: width 0.3s ease;"></div>
                </div>
                <p style="font-size: var(--font-size-small); color: var(--text-light); margin-top: 0.25rem;">
                    ${project.progress}% Complete
                </p>
            </div>
            <span class="project-status status-${project.status}">${getStatusLabel(project.status)}</span>
        </div>
    `).join('');
}

function filterProjects() {
    const typeFilter = document.getElementById('projectTypeFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    filteredProjects = allProjects.filter(project => {
        if (typeFilter !== 'all' && project.type !== typeFilter) {
            return false;
        }
        if (statusFilter !== 'all' && project.status !== statusFilter) {
            return false;
        }
        return true;
    });
    
    loadProjects();
}

function viewProject(projectId) {
    const project = allProjects.find(p => p.id === projectId);
    if (!project) return;
    
    const projectDetail = document.getElementById('projectDetail');
    projectDetail.innerHTML = `
        <div class="story-detail">
            <div style="text-align: center; margin-bottom: var(--spacing-md);">
                <div style="font-size: 4rem;">${getProjectIcon(project.type)}</div>
            </div>
            <h2>${project.title}</h2>
            <span class="project-status status-${project.status}">${getStatusLabel(project.status)}</span>
            
            <div style="margin: var(--spacing-lg) 0;">
                <h3 style="font-size: var(--font-size-large); margin-bottom: var(--spacing-sm);">About This Project</h3>
                <p style="color: var(--text-dark); line-height: 1.7;">${project.description}</p>
            </div>
            
            <div style="margin: var(--spacing-lg) 0;">
                <h3 style="font-size: var(--font-size-large); margin-bottom: var(--spacing-sm);">Project Creator</h3>
                <p style="color: var(--primary-color); font-weight: 600;">${project.creator}</p>
            </div>
            
            <div style="margin: var(--spacing-lg) 0;">
                <h3 style="font-size: var(--font-size-large); margin-bottom: var(--spacing-sm);">Current Participants</h3>
                <ul style="list-style: none; padding: 0;">
                    ${project.participants.map(p => `<li style="padding: var(--spacing-xs) 0; color: var(--text-dark);">✓ ${p}</li>`).join('')}
                </ul>
            </div>
            
            <div style="margin: var(--spacing-lg) 0;">
                <h3 style="font-size: var(--font-size-large); margin-bottom: var(--spacing-sm);">Looking For</h3>
                <p style="color: var(--text-dark); line-height: 1.7;">${project.lookingFor}</p>
            </div>
            
            <div style="margin: var(--spacing-lg) 0;">
                <h3 style="font-size: var(--font-size-large); margin-bottom: var(--spacing-sm);">Progress</h3>
                <div style="background-color: var(--bg-light); border-radius: var(--radius-sm); height: 12px; overflow: hidden; margin-bottom: var(--spacing-xs);">
                    <div style="background: linear-gradient(90deg, var(--primary-color), var(--secondary-color)); height: 100%; width: ${project.progress}%; transition: width 0.3s ease;"></div>
                </div>
                <p style="font-size: var(--font-size-base); color: var(--text-light);">${project.progress}% Complete</p>
            </div>
            
            <div class="story-actions">
                <button class="btn btn-primary" onclick="joinProject(${project.id})">
                    🤝 Join This Project
                </button>
                <button class="btn btn-secondary" onclick="contactCreator(${project.id})">
                    💬 Contact Creator
                </button>
                <button class="btn btn-secondary" onclick="shareProject(${project.id})">
                    📤 Share
                </button>
            </div>
        </div>
    `;
    
    openModal('projectModal');
}

function joinProject(projectId) {
    const project = allProjects.find(p => p.id === projectId);
    if (project) {
        showNotification(`🎉 You've joined "${project.title}"! The creator will contact you soon.`, 'success');
        closeModal('projectModal');
    }
}

function contactCreator(projectId) {
    const project = allProjects.find(p => p.id === projectId);
    if (project) {
        showNotification(`Opening chat with ${project.creator.split(',')[0]}...`, 'info');
        setTimeout(() => {
            window.location.href = 'chat.html';
        }, 1000);
    }
}

function shareProject(projectId) {
    showNotification('📤 Project link copied to clipboard!', 'success');
}

function openCreateProjectModal() {
    openModal('createProjectModal');
}

function setupCreateProjectForm() {
    const createForm = document.getElementById('createProjectForm');
    if (createForm) {
        createForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const newProject = {
                id: allProjects.length + 1,
                title: formData.get('projectTitle'),
                type: formData.get('projectType'),
                status: 'planning',
                description: formData.get('projectDescription'),
                creator: 'You',
                participants: [],
                lookingFor: formData.get('lookingFor') || 'Looking for collaborators',
                progress: 5,
                startDate: new Date().toISOString().split('T')[0]
            };
            
            allProjects.unshift(newProject);
            filteredProjects = [...allProjects];
            
            showNotification('✨ Your project has been created! Start inviting collaborators.', 'success');
            closeModal('createProjectModal');
            e.target.reset();
            loadProjects();
        });
    }
}

function setupModalHandlers() {
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) closeModal(modal.id);
        });
    });
}

function getProjectIcon(type) {
    const icons = {
        'family-tree': '🌳',
        'community': '🏘️',
        'book': '📖',
        'digital-archive': '💾',
        'art': '🎨',
        'education': '📚'
    };
    return icons[type] || '📁';
}

function getStatusLabel(status) {
    const labels = {
        'active': 'Active',
        'planning': 'Planning',
        'completed': 'Completed'
    };
    return labels[status] || status;
}

// Export functions
window.filterProjects = filterProjects;
window.viewProject = viewProject;
window.joinProject = joinProject;
window.contactCreator = contactCreator;
window.shareProject = shareProject;
window.openCreateProjectModal = openCreateProjectModal;
