document.addEventListener('DOMContentLoaded', () => {
    // Sound functions
    function playPingSound() {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.2);
            
            gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
            
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.3);
        } catch (e) {
            console.warn('Audio playback failed:', e);
        }
    }
    
    // DOM Elements
    const chatToggle = document.getElementById('chatToggle');
    const chatContainer = document.getElementById('chatContainer');
    const messageInput = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendButton');
    const messagesContainer = document.getElementById('messages');
    const themeToggle = document.getElementById('themeToggle');
    const minimizeBtn = document.getElementById('minimizeChat');
    const closeBtn = document.getElementById('closeChat');
    const typingIndicator = document.getElementById('typingIndicator');

    // State
    let isChatOpen = false;
    let isTyping = false;
    
    // Initialize chat
    function initChat() {
        // Load theme preference from localStorage
        const savedTheme = localStorage.getItem('chatTheme');
        if (savedTheme) {
            document.body.className = savedTheme;
            updateThemeIcon(savedTheme === 'dark-theme');
        }
        
        // Set initial state
        updateChatVisibility();
        
        // Set current time for initial bot message
        updateMessageTimes();
    }

    // Toggle chat visibility
    function toggleChat() {
        isChatOpen = !isChatOpen;
        updateChatVisibility();
        
        if (isChatOpen) {
            messageInput.focus();
        }
    }

    // Update chat visibility based on state
    function updateChatVisibility() {
        if (isChatOpen) {
            chatContainer.classList.add('visible');
            chatToggle.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            chatContainer.classList.remove('visible');
            chatToggle.innerHTML = '<i class="fas fa-comment-dots"></i>';
        }
    }

    // Send message
    function sendMessage() {
        const message = messageInput.value.trim();
        if (message === '') return;
        
        // Add user message
        addMessage(message, 'user');
        messageInput.value = '';
        
        // Show typing indicator
        showTypingIndicator(true);
        
        // Simulate bot response after a delay
        setTimeout(() => {
            showTypingIndicator(false);
            const botResponses = [
                "I'm here to help with Pidima's documentation. What would you like to know?",
                "I can help you find information in the documentation. What are you looking for?",
                "Let me check that for you. Could you provide more details?",
                "I'm still learning about Pidima's features. Could you rephrase your question?",
                "That's an interesting question. Let me find the most relevant information for you."
            ];
            const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
            addMessage(randomResponse, 'bot');
        }, 1000 + Math.random() * 2000);
    }

    // Add message to chat
    function addMessage(text, sender) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', sender);
        
        const messageContent = document.createElement('div');
        messageContent.classList.add('message-content');
        messageContent.textContent = text;
        
        const messageTime = document.createElement('div');
        messageTime.classList.add('message-time');
        messageTime.textContent = getCurrentTime();
        
        messageElement.appendChild(messageContent);
        messageElement.appendChild(messageTime);
        
        messagesContainer.appendChild(messageElement);
        scrollToBottom();
        
        // Play ping sound for bot messages
        if (sender === 'bot') playPingSound();
    }

    // Show/hide typing indicator
    function showTypingIndicator(show) {
        isTyping = show;
        if (show) {
            typingIndicator.classList.add('visible');
        } else {
            typingIndicator.classList.remove('visible');
        }
        scrollToBottom();
    }

    // Toggle theme
    function toggleTheme() {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('chatTheme', isDark ? 'dark-theme' : 'light-theme');
        updateThemeIcon(isDark);
    }

    // Update theme icon based on current theme
    function updateThemeIcon(isDark) {
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }

    // Get current time in HH:MM format
    function getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    // Update all message times
    function updateMessageTimes() {
        const times = document.querySelectorAll('.message-time');
        times.forEach(time => {
            if (time.textContent === 'Just now') {
                setTimeout(() => {
                    time.textContent = getCurrentTime();
                }, 60000); // Update after 1 minute
            }
        });
    }

    // Scroll to bottom of messages
    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Event Listeners
    chatToggle.addEventListener('click', toggleChat);
    
    sendButton.addEventListener('click', sendMessage);
    
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    themeToggle.addEventListener('click', toggleTheme);
    
    minimizeBtn.addEventListener('click', () => {
        isChatOpen = false;
        updateChatVisibility();
    });
    
    closeBtn.addEventListener('click', () => {
        isChatOpen = false;
        updateChatVisibility();
    });

    // Initialize the chat
    initChat();
});
