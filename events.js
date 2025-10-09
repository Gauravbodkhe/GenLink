// Events Data
const eventsData = [
    {
        id: 1,
        title: "Digital Literacy Workshop: Smartphone Basics",
        type: "workshop",
        date: "2025-10-15",
        time: "14:00",
        duration: 90,
        description: "Learn how to use your smartphone effectively. We'll cover making calls, sending messages, taking photos, and using essential apps.",
        host: { name: "Sarah Johnson", age: 24, role: "Tech Instructor", emoji: "👩‍🎓" },
        capacity: 20,
        registered: 15,
        recording: true
    },
    {
        id: 2,
        title: "Storytelling Night: Tales from the 1960s",
        type: "storytelling",
        date: "2025-10-18",
        time: "19:00",
        duration: 120,
        description: "Join us for an evening of captivating stories from seniors who lived through the transformative 1960s. Share memories, music, and cultural moments.",
        host: { name: "Robert Williams", age: 68, role: "Community Elder", emoji: "👴" },
        capacity: 50,
        registered: 42,
        recording: true
    },
    {
        id: 3,
        title: "Life Lessons Cafe: Career & Purpose",
        type: "learning",
        date: "2025-10-20",
        time: "16:00",
        duration: 60,
        description: "An intimate discussion about finding purpose in your career and life. Seniors share their wisdom on navigating professional challenges.",
        host: { name: "Margaret Thompson", age: 72, role: "Retired Executive", emoji: "👵" },
        capacity: 15,
        registered: 12,
        recording: false
    },
    {
        id: 4,
        title: "Social Media 101: Facebook & Instagram",
        type: "workshop",
        date: "2025-10-22",
        time: "15:00",
        duration: 90,
        description: "Master the basics of Facebook and Instagram. Learn to connect with family, share photos, and stay safe online.",
        host: { name: "Alex Chen", age: 22, role: "Social Media Guide", emoji: "👨‍💻" },
        capacity: 25,
        registered: 18,
        recording: true
    },
    {
        id: 5,
        title: "Virtual Coffee Chat: Making New Friends",
        type: "social",
        date: "2025-10-25",
        time: "10:00",
        duration: 60,
        description: "A casual gathering to meet new people across generations. Bring your coffee and join us for friendly conversation.",
        host: { name: "Community Team", age: null, role: "GenLink Team", emoji: "☕" },
        capacity: 30,
        registered: 22,
        recording: false
    },
    {
        id: 6,
        title: "Traditional Cooking Class: Grandma's Recipes",
        type: "learning",
        date: "2025-10-28",
        time: "17:00",
        duration: 120,
        description: "Learn authentic family recipes passed down through generations. Cook along with experienced home chefs and share your own traditions.",
        host: { name: "Maria Rodriguez", age: 75, role: "Home Chef", emoji: "👵" },
        capacity: 20,
        registered: 20,
        recording: true
    },
    {
        id: 7,
        title: "Memory Lane: Sharing Family Histories",
        type: "storytelling",
        date: "2025-11-02",
        time: "18:00",
        duration: 90,
        description: "Discover how to preserve and share your family history. Learn storytelling techniques and create lasting memories together.",
        host: { name: "Dorothy Chen", age: 71, role: "Family Historian", emoji: "👵" },
        capacity: 25,
        registered: 16,
        recording: true
    },
    {
        id: 8,
        title: "Video Calling Made Easy: Zoom & WhatsApp",
        type: "workshop",
        date: "2025-11-05",
        time: "14:00",
        duration: 75,
        description: "Connect face-to-face with loved ones anywhere in the world. We'll practice using Zoom, WhatsApp, and FaceTime.",
        host: { name: "Priya Patel", age: 20, role: "Tech Volunteer", emoji: "👩‍💻" },
        capacity: 20,
        registered: 14,
        recording: true
    },
    {
        id: 9,
        title: "Wisdom Circle: Life's Greatest Lessons",
        type: "learning",
        date: "2025-11-08",
        time: "16:30",
        duration: 90,
        description: "A guided discussion where seniors share their most valuable life lessons. Open, honest conversations about what truly matters.",
        host: { name: "Thomas Anderson", age: 73, role: "Life Coach", emoji: "👴" },
        capacity: 15,
        registered: 11,
        recording: false
    },
    {
        id: 10,
        title: "Game Night: Bridging Generations",
        type: "social",
        date: "2025-11-12",
        time: "19:30",
        duration: 120,
        description: "Fun evening of games that everyone can enjoy. From classic board games to modern trivia - laughter guaranteed!",
        host: { name: "Community Team", age: null, role: "GenLink Team", emoji: "🎮" },
        capacity: 40,
        registered: 28,
        recording: false
    }
];

let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderCalendar();
    renderEvents(eventsData);
    setupEventFilters();
    setupCreateEventForm();
});

// Render calendar
function renderCalendar() {
    const grid = document.getElementById('calendarGrid');
    grid.innerHTML = '';
    
    // Update month display
    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];
    document.getElementById('currentMonth').textContent = `${monthNames[currentMonth]} ${currentYear}`;
    
    // Day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        const header = document.createElement('div');
        header.className = 'calendar-day-header';
        header.textContent = day;
        grid.appendChild(header);
    });
    
    // Get first day of month and number of days
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
    
    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = document.createElement('div');
        day.className = 'calendar-day other-month';
        day.innerHTML = `<div class="calendar-day-number">${daysInPrevMonth - i}</div>`;
        grid.appendChild(day);
    }
    
    // Current month days
    const today = new Date();
    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day';
        
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        const dayEvents = eventsData.filter(e => e.date === dateStr);
        
        if (dayEvents.length > 0) {
            day.classList.add('has-event');
        }
        
        if (today.getDate() === i && today.getMonth() === currentMonth && today.getFullYear() === currentYear) {
            day.classList.add('today');
        }
        
        day.innerHTML = `
            <div class="calendar-day-number">${i}</div>
            ${dayEvents.length > 0 ? `<div class="calendar-day-events">${dayEvents.length} event${dayEvents.length > 1 ? 's' : ''}</div>` : ''}
        `;
        
        if (dayEvents.length > 0) {
            day.onclick = () => showDayEvents(dateStr, dayEvents);
        }
        
        grid.appendChild(day);
    }
    
    // Next month days
    const totalCells = grid.children.length - 7; // Subtract headers
    const remainingCells = 42 - totalCells;
    for (let i = 1; i <= remainingCells; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day other-month';
        day.innerHTML = `<div class="calendar-day-number">${i}</div>`;
        grid.appendChild(day);
    }
}

// Change month
function changeMonth(direction) {
    currentMonth += direction;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    } else if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
}

// Show day events
function showDayEvents(date, events) {
    alert(`Events on ${date}:\n\n${events.map(e => `• ${e.title} at ${e.time}`).join('\n')}`);
}

// Render events list
function renderEvents(events) {
    const list = document.getElementById('eventsList');
    list.innerHTML = '';
    
    events.forEach(event => {
        const card = createEventCard(event);
        list.appendChild(card);
    });
}

// Create event card
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.onclick = () => openEventModal(event);
    
    const date = new Date(event.date + 'T' + event.time);
    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    
    const spotsLeft = event.capacity - event.registered;
    const isFull = spotsLeft === 0;
    
    card.innerHTML = `
        <div class="event-date-badge">
            <div class="event-date-month">${monthNames[date.getMonth()]}</div>
            <div class="event-date-day">${date.getDate()}</div>
        </div>
        <div class="event-info">
            <span class="event-type-badge">${getTypeLabel(event.type)}</span>
            <h3 class="event-title">${event.title}</h3>
            <div class="event-meta">
                <div class="event-meta-item">
                    <span>🕐</span>
                    <span>${event.time} (${event.duration} min)</span>
                </div>
                <div class="event-meta-item">
                    <span>👥</span>
                    <span>${event.registered}/${event.capacity} registered</span>
                </div>
                ${event.recording ? '<div class="event-meta-item"><span>📹</span><span>Recorded</span></div>' : ''}
            </div>
            <p class="event-description">${event.description}</p>
            <div class="event-footer">
                <div class="event-participants">
                    <span>Hosted by ${event.host.name}</span>
                    <div class="event-participants-avatars">
                        <div class="participant-avatar">${event.host.emoji}</div>
                    </div>
                </div>
                <div class="event-actions">
                    ${!isFull ? '<button class="event-btn event-btn-primary" onclick="registerEvent(event, ' + event.id + ')">Register</button>' : '<button class="event-btn event-btn-secondary" disabled>Full</button>'}
                    <button class="event-btn event-btn-secondary" onclick="shareEvent(event, ${event.id})">Share</button>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Get type label
function getTypeLabel(type) {
    const labels = {
        workshop: '🎓 Workshop',
        storytelling: '📖 Storytelling',
        social: '☕ Social',
        learning: '💡 Learning Circle'
    };
    return labels[type] || type;
}

// Setup event filters
function setupEventFilters() {
    const filterBtns = document.querySelectorAll('.event-filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            const filtered = filter === 'all' ? eventsData : eventsData.filter(e => e.type === filter);
            renderEvents(filtered);
        });
    });
}

// Open event modal
function openEventModal(event) {
    const modal = document.getElementById('eventModal');
    const header = document.getElementById('eventModalHeader');
    const body = document.getElementById('eventModalBody');
    
    const date = new Date(event.date + 'T' + event.time);
    const dateStr = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    header.innerHTML = `
        <span class="event-type-badge" style="background: white; color: #558B2F;">${getTypeLabel(event.type)}</span>
        <h2 class="event-modal-title">${event.title}</h2>
        <div class="event-modal-meta">
            <div>📅 ${dateStr}</div>
            <div>🕐 ${event.time} (${event.duration} min)</div>
            <div>👥 ${event.registered}/${event.capacity} registered</div>
        </div>
    `;
    
    body.innerHTML = `
        <div class="event-modal-section">
            <h3>About This Event</h3>
            <p>${event.description}</p>
        </div>
        
        <div class="event-modal-section">
            <h3>Event Host</h3>
            <div class="event-host">
                <div class="event-host-avatar">${event.host.emoji}</div>
                <div class="event-host-info">
                    <h4>${event.host.name}${event.host.age ? ', ' + event.host.age : ''}</h4>
                    <p>${event.host.role}</p>
                </div>
            </div>
        </div>
        
        <div class="event-modal-section">
            <h3>Event Details</h3>
            <p>
                ${event.recording ? '📹 This event will be recorded and available for replay<br>' : ''}
                🎯 Maximum ${event.capacity} participants<br>
                💬 Live chat and Q&A during the event<br>
                📧 Reminder emails will be sent before the event
            </p>
        </div>
        
        <div class="event-actions" style="justify-content: center; margin-top: 2rem;">
            ${event.registered < event.capacity ? 
                '<button class="event-btn event-btn-primary" style="padding: 1rem 2rem; font-size: 1.1rem;" onclick="registerEvent(event, ' + event.id + ')">Register for This Event</button>' : 
                '<button class="event-btn event-btn-secondary" disabled style="padding: 1rem 2rem; font-size: 1.1rem;">Event Full - Join Waitlist</button>'}
        </div>
    `;
    
    modal.style.display = 'flex';
}

// Close event modal
function closeEventModal() {
    document.getElementById('eventModal').style.display = 'none';
}

// Register for event
function registerEvent(e, eventId) {
    e.stopPropagation();
    const event = eventsData.find(ev => ev.id === eventId);
    if (event && event.registered < event.capacity) {
        event.registered++;
        alert(`Successfully registered for "${event.title}"!\n\nYou'll receive a confirmation email with the event link.`);
        renderEvents(eventsData);
        closeEventModal();
    }
}

// Share event
function shareEvent(e, eventId) {
    e.stopPropagation();
    const event = eventsData.find(ev => ev.id === eventId);
    alert(`Share "${event.title}"\n\nShare functionality would be implemented here!`);
}

// Open create event modal
function openCreateEventModal() {
    document.getElementById('createEventModal').style.display = 'flex';
}

// Close create event modal
function closeCreateEventModal() {
    document.getElementById('createEventModal').style.display = 'none';
}

// Setup create event form
function setupCreateEventForm() {
    const form = document.getElementById('createEventForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('eventTitle').value;
            const type = document.getElementById('eventType').value;
            
            alert(`Event "${title}" created successfully!\n\nYour event will be reviewed and published soon.`);
            closeCreateEventModal();
            this.reset();
        });
    }
}

// Close modals on outside click
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
};
