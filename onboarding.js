// Onboarding Wizard Logic

let currentStep = 1;
const totalSteps = 5;
let selectedRole = '';
let selectedInterests = [];
let selectedGoals = [];

// Update progress
function updateProgress() {
    const progress = (currentStep / totalSteps) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = `Step ${currentStep} of ${totalSteps}`;
}

// Next step
function nextStep() {
    // Validation
    if (currentStep === 2 && !selectedRole) {
        alert('Please select your role to continue');
        return;
    }
    
    if (currentStep === 3 && selectedInterests.length < 3) {
        alert('Please select at least 3 interests');
        return;
    }
    
    // Hide current step
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    // Show next step
    currentStep++;
    if (currentStep <= totalSteps) {
        document.getElementById(`step${currentStep}`).classList.add('active');
        updateProgress();
        
        // Show/hide back button
        document.getElementById('prevBtn').style.display = currentStep > 1 ? 'block' : 'none';
        
        // Update completion summary
        if (currentStep === 5) {
            updateCompletionSummary();
        }
    }
}

// Previous step
function prevStep() {
    // Hide current step
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    // Show previous step
    currentStep--;
    if (currentStep >= 1) {
        document.getElementById(`step${currentStep}`).classList.add('active');
        updateProgress();
        
        // Show/hide back button
        document.getElementById('prevBtn').style.display = currentStep > 1 ? 'block' : 'none';
    }
}

// Select role
function selectRole(role) {
    selectedRole = role;
    
    // Remove selected class from all cards
    document.querySelectorAll('.role-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected class to clicked card
    event.currentTarget.classList.add('selected');
    
    // Auto-advance after selection
    setTimeout(() => {
        nextStep();
    }, 500);
}

// Toggle interest
function toggleInterest(element) {
    const interest = element.querySelector('span:last-child').textContent;
    
    if (element.classList.contains('selected')) {
        element.classList.remove('selected');
        selectedInterests = selectedInterests.filter(i => i !== interest);
    } else {
        element.classList.add('selected');
        selectedInterests.push(interest);
    }
    
    // Enable/disable next button
    const nextBtn = document.getElementById('interestsNextBtn');
    nextBtn.disabled = selectedInterests.length < 3;
}

// Toggle goal
function toggleGoal(element) {
    const goal = element.querySelector('h3').textContent;
    
    if (element.classList.contains('selected')) {
        element.classList.remove('selected');
        selectedGoals = selectedGoals.filter(g => g !== goal);
    } else {
        element.classList.add('selected');
        selectedGoals.push(goal);
    }
}

// Update completion summary
function updateCompletionSummary() {
    document.getElementById('roleDisplay').textContent = selectedRole === 'senior' ? 'Senior Member' : 'Youth Member';
    document.getElementById('interestsCount').textContent = `${selectedInterests.length} interests selected`;
    document.getElementById('goalsCount').textContent = `${selectedGoals.length} goals set`;
}

// Complete onboarding
function completeOnboarding() {
    // Save onboarding data
    const onboardingData = {
        role: selectedRole,
        interests: selectedInterests,
        goals: selectedGoals,
        completed: true,
        completedAt: new Date().toISOString()
    };
    
    localStorage.setItem('onboardingData', JSON.stringify(onboardingData));
    localStorage.setItem('onboardingCompleted', 'true');
    
    // Redirect to dashboard
    window.location.href = 'dashboard.html';
}

// Skip onboarding
function skipOnboarding() {
    if (confirm('Are you sure you want to skip the onboarding? You can always complete it later from your profile.')) {
        localStorage.setItem('onboardingSkipped', 'true');
        window.location.href = 'index.html';
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    
    // Check if onboarding already completed
    if (localStorage.getItem('onboardingCompleted') === 'true') {
        window.location.href = 'dashboard.html';
    }
});
