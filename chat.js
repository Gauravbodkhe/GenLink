// Chat Page JavaScript

// Sample conversations
const conversations = [
    {
        id: 1,
        name: 'Margaret Thompson',
        emoji: '👵',
        userType: 'senior',
        lastMessage: 'Thank you for helping me set up video calling!',
        timestamp: '2 hours ago',
        messages: [
            { sender: 'them', text: 'Hello! I saw your profile and would love to learn about smartphone basics.', time: '10:30 AM' },
            { sender: 'me', text: 'Hi Margaret! I\'d be happy to help you. When would be a good time for you?', time: '10:35 AM' },
            { sender: 'them', text: 'How about tomorrow afternoon? I\'m free after 2 PM.', time: '10:40 AM' },
            { sender: 'me', text: 'Perfect! Tomorrow at 2 PM works great for me. We can start with video calling basics.', time: '10:45 AM' },
            { sender: 'them', text: 'Thank you for helping me set up video calling!', time: '11:00 AM' }
        ]
    },
    {
        id: 2,
        name: 'Robert Williams',
        emoji: '👴',
        userType: 'senior',
        lastMessage: 'I have some woodworking tips to share with you.',
        timestamp: '1 day ago',
        messages: [
            { sender: 'them', text: 'Hi there! I noticed you\'re interested in woodworking. I have 40 years of experience!', time: 'Yesterday 3:00 PM' },
            { sender: 'me', text: 'That\'s amazing! I\'ve always wanted to learn woodworking. What projects do you recommend for beginners?', time: 'Yesterday 3:15 PM' },
            { sender: 'them', text: 'Start with a simple birdhouse or a small shelf. I can guide you through it.', time: 'Yesterday 3:30 PM' },
            { sender: 'me', text: 'That sounds perfect! Can I help you with anything tech-related in return?', time: 'Yesterday 3:45 PM' },
            { sender: 'them', text: 'I have some woodworking tips to share with you.', time: 'Yesterday 4:00 PM' }
        ]
    },
    {
        id: 3,
        name: 'Dorothy Chen',
        emoji: '👵',
        userType: 'senior',
        lastMessage: 'When can we start the calligraphy lesson?',
        timestamp: '3 days ago',
        messages: [
            { sender: 'them', text: 'Hello! I teach traditional Chinese calligraphy. Would you like to learn?', time: '3 days ago' },
            { sender: 'me', text: 'Yes! That sounds fascinating. I\'d love to learn about Chinese culture too.', time: '3 days ago' },
            { sender: 'them', text: 'Wonderful! I can also teach you some Mandarin phrases.', time: '3 days ago' },
            { sender: 'me', text: 'That would be incredible! Can I help you with messaging apps in return?', time: '3 days ago' },
            { sender: 'them', text: 'When can we start the calligraphy lesson?', time: '3 days ago' }
        ]
    }
];

let currentConversation = null;

document.addEventListener('DOMContentLoaded', function() {
    loadChatList();
    setupChatForm();
    
    // Check if there's a user parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const userId = urlParams.get('user');
    if (userId) {
        const conv = conversations.find(c => c.id === parseInt(userId));
        if (conv) {
            selectConversation(conv.id);
        }
    }
});

function loadChatList() {
    const chatList = document.getElementById('chatList');
    
    if (conversations.length === 0) {
        chatList.innerHTML = `
            <li style="padding: 2rem; text-align: center; color: var(--text-light);">
                No conversations yet. Start by finding matches!
            </li>
        `;
        return;
    }
    
    chatList.innerHTML = conversations.map(conv => `
        <li class="chat-list-item" onclick="selectConversation(${conv.id})">
            <div class="chat-list-item-avatar">${conv.emoji}</div>
            <div class="chat-list-item-name">${conv.name}</div>
            <div class="chat-list-item-preview">${conv.lastMessage}</div>
            <div style="font-size: var(--font-size-small); color: var(--text-light); margin-top: 0.25rem;">
                ${conv.timestamp}
            </div>
        </li>
    `).join('');
}

function selectConversation(conversationId) {
    currentConversation = conversations.find(c => c.id === conversationId);
    
    if (!currentConversation) return;
    
    // Update header
    document.getElementById('chatHeaderName').textContent = currentConversation.name;
    document.getElementById('chatHeaderStatus').textContent = `${currentConversation.userType === 'senior' ? '👴 Senior Member' : '👨‍🎓 Youth Member'} • Online`;
    document.getElementById('chatHeaderAvatar').textContent = currentConversation.emoji;
    
    // Update typing indicator
    document.getElementById('typingAvatar').textContent = currentConversation.emoji;
    document.getElementById('typingName').textContent = currentConversation.name.split(' ')[0];
    
    // Show input container
    document.getElementById('chatInputContainer').style.display = 'block';
    
    // Load messages
    loadMessages();
    
    // Update active state in chat list
    document.querySelectorAll('.chat-list-item').forEach(item => {
        item.classList.remove('active');
    });
    if (event && event.target) {
        const listItem = event.target.closest('.chat-list-item');
        if (listItem) {
            listItem.classList.add('active');
        }
    }
}

function loadMessages() {
    const chatMessages = document.getElementById('chatMessages');
    
    if (!currentConversation || !currentConversation.messages) {
        chatMessages.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--text-light);">
                <p>No messages yet. Start the conversation!</p>
            </div>
        `;
        return;
    }
    
    chatMessages.innerHTML = currentConversation.messages.map(msg => `
        <div class="message ${msg.sender === 'me' ? 'sent' : 'received'}">
            <div class="message-avatar">${msg.sender === 'me' ? '👤' : currentConversation.emoji}</div>
            <div class="message-content">
                <div class="message-bubble">${msg.text}</div>
                <div class="message-time">${msg.time}</div>
            </div>
        </div>
    `).join('');
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function setupChatForm() {
    const chatForm = document.getElementById('chatInputForm');
    const messageInput = document.getElementById('messageInput');
    
    if (chatForm) {
        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const messageText = messageInput.value.trim();
            if (!messageText || !currentConversation) return;
            
            // Add message to current conversation
            const newMessage = {
                sender: 'me',
                text: messageText,
                time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
            };
            
            currentConversation.messages.push(newMessage);
            currentConversation.lastMessage = messageText;
            currentConversation.timestamp = 'Just now';
            
            // Clear input
            messageInput.value = '';
            
            // Reload messages
            loadMessages();
            
            // Update chat list
            loadChatList();
            
            // Show notification
            showNotification('✅ Message sent!', 'success');
            
            // Show typing indicator
            const typingIndicator = document.getElementById('typingIndicator');
            if (typingIndicator) {
                typingIndicator.style.display = 'flex';
            }
            
            // Simulate response after 2 seconds
            setTimeout(() => {
                // Hide typing indicator
                if (typingIndicator) {
                    typingIndicator.style.display = 'none';
                }
                
                const responses = [
                    'Thank you for your message!',
                    'That sounds great!',
                    'I appreciate your help.',
                    'Looking forward to our session!',
                    'That\'s very kind of you.',
                    'I\'m excited to learn from you!',
                    'You\'re so helpful, thank you!',
                    'Can\'t wait for our next session!',
                    'This is wonderful, let\'s continue!',
                    'I really appreciate your patience.'
                ];
                
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                
                currentConversation.messages.push({
                    sender: 'them',
                    text: randomResponse,
                    time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
                });
                
                currentConversation.lastMessage = randomResponse;
                currentConversation.timestamp = 'Just now';
                
                loadMessages();
                loadChatList();
                
                showNotification(`💬 New message from ${currentConversation.name}`, 'info');
            }, 2000);
        });
    }
}

// Export functions for global use
window.selectConversation = selectConversation;
