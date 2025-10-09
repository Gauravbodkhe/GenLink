// Profile Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadProfile();
    setupEditForm();
});

function loadProfile() {
    const users = JSON.parse(localStorage.getItem('intergenUsers') || '[]');
    
    // For demo purposes, load the most recent user or create a demo profile
    let currentUser = users[users.length - 1];
    
    if (!currentUser) {
        // Create a demo profile for viewing
        currentUser = {
            fullName: 'Demo User',
            email: 'demo@intergenconnect.com',
            age: 65,
            userType: 'senior',
            interests: 'Gardening, Cooking, History',
            skills: 'Traditional recipes, Storytelling, Life advice',
            bio: 'I love sharing my experiences and learning new things. Looking forward to connecting with young people!',
            createdAt: new Date().toISOString()
        };
    }
    
    // Update profile display
    document.getElementById('profileName').textContent = currentUser.fullName;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('profileAge').textContent = currentUser.age;
    document.getElementById('profileBio').textContent = currentUser.bio || 'No bio provided yet.';
    
    // Set profile type badge
    const profileType = document.getElementById('profileType');
    if (currentUser.userType === 'senior') {
        profileType.textContent = '👴 Senior Member';
        document.getElementById('profileEmoji').textContent = '👴';
        document.getElementById('skillsTitle').textContent = 'Skills I Share';
    } else {
        profileType.textContent = '👨‍🎓 Youth Member';
        document.getElementById('profileEmoji').textContent = '👨‍🎓';
        document.getElementById('skillsTitle').textContent = 'Tech Skills I Offer';
    }
    
    // Display interests
    const interestsContainer = document.getElementById('profileInterests');
    if (currentUser.interests) {
        const interests = currentUser.interests.split(',').map(i => i.trim());
        interestsContainer.innerHTML = interests.map(interest => 
            `<span class="tag">${interest}</span>`
        ).join('');
    } else {
        interestsContainer.innerHTML = '<p style="color: var(--text-light);">No interests added yet.</p>';
    }
    
    // Display skills
    const skillsContainer = document.getElementById('profileSkills');
    if (currentUser.skills) {
        const skills = currentUser.skills.split(',').map(s => s.trim());
        skillsContainer.innerHTML = skills.map(skill => 
            `<span class="tag">${skill}</span>`
        ).join('');
    } else {
        skillsContainer.innerHTML = '<p style="color: var(--text-light);">No skills added yet.</p>';
    }
    
    // Format join date
    const joinDate = new Date(currentUser.createdAt);
    document.getElementById('profileJoined').textContent = joinDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Store current user for editing
    window.currentProfileUser = currentUser;
}

function editProfile() {
    const modal = document.getElementById('editModal');
    const user = window.currentProfileUser;
    
    // Pre-fill form with current data
    document.getElementById('editName').value = user.fullName || '';
    document.getElementById('editAge').value = user.age || '';
    document.getElementById('editInterests').value = user.interests || '';
    document.getElementById('editSkills').value = user.skills || '';
    document.getElementById('editBio').value = user.bio || '';
    
    openModal('editModal');
}

function setupEditForm() {
    const editForm = document.getElementById('editForm');
    if (editForm) {
        editForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const updatedUser = {
                ...window.currentProfileUser,
                fullName: formData.get('editName'),
                age: formData.get('editAge'),
                interests: formData.get('editInterests'),
                skills: formData.get('editSkills'),
                bio: formData.get('editBio')
            };
            
            // Update in localStorage
            const users = JSON.parse(localStorage.getItem('intergenUsers') || '[]');
            const userIndex = users.findIndex(u => u.email === updatedUser.email);
            
            if (userIndex !== -1) {
                users[userIndex] = updatedUser;
            } else {
                users.push(updatedUser);
            }
            
            localStorage.setItem('intergenUsers', JSON.stringify(users));
            
            // Update display
            window.currentProfileUser = updatedUser;
            loadProfile();
            
            showNotification('Profile updated successfully!', 'success');
            closeModal('editModal');
        });
    }
    
    // Modal close handler
    const closeBtn = document.querySelector('#editModal .modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            closeModal('editModal');
        });
    }
}

// Export for global use
window.editProfile = editProfile;
