document.addEventListener('DOMContentLoaded', () => {
    const inputField = document.getElementById('user-input');
    inputField.focus();
});

async function handleChatSubmit(event) {
    event.preventDefault();
    
    const inputField = document.getElementById('user-input');
    const message = inputField.value.trim();
    if (!message) return;

    // Clear input
    inputField.value = '';

    // Add user message to UI
    appendMessage('user', message);

    // Show loading overlay
    document.getElementById('loading-overlay').classList.remove('hidden');

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message })
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        
        // Hide loading
        document.getElementById('loading-overlay').classList.add('hidden');

        // Append assistant response
        appendMessage('assistant', data.response);

        // Handle timeline if present
        if (data.timeline && data.timeline.length > 0) {
            renderTimeline(data.timeline);
        } else {
            // If no timeline, hide the timeline section if it was previously open
            // document.getElementById('timeline-section').classList.add('hidden');
        }

    } catch (error) {
        console.error('Error:', error);
        document.getElementById('loading-overlay').classList.add('hidden');
        appendMessage('assistant', "Sorry, I encountered an error. Please try asking again.");
    }
}

function appendMessage(role, text) {
    const chatWindow = document.getElementById('chat-window');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;

    const iconClass = role === 'user' ? 'fa-user' : 'fa-robot';
    
    // Simple markdown to HTML for bolding and line breaks
    let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    formattedText = formattedText.replace(/\n/g, '<br>');

    messageDiv.innerHTML = `
        <div class="avatar"><i class="fa-solid ${iconClass}"></i></div>
        <div class="bubble" aria-live="polite">${formattedText}</div>
    `;

    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function renderTimeline(timelineSteps) {
    const timelineSection = document.getElementById('timeline-section');
    const timelineContainer = document.getElementById('timeline-container');
    
    // Clear previous timeline
    timelineContainer.innerHTML = '';

    timelineSteps.forEach(step => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'timeline-item';
        
        const dateHtml = step.date ? `<div class="timeline-date">${step.date}</div>` : '';
        const icon = step.icon || '📌';

        itemDiv.innerHTML = `
            <div class="timeline-icon" aria-hidden="true">${icon}</div>
            ${dateHtml}
            <div class="timeline-title">${step.title}</div>
            <div class="timeline-desc">${step.description}</div>
        `;
        
        timelineContainer.appendChild(itemDiv);
    });

    // Show section
    timelineSection.classList.remove('hidden');
}
