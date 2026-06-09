const chatInput = document.getElementById('chat-input');
const chatBox = document.getElementById('chat-box');

chatInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter' && this.value.trim() !== "") {
        const userMsg = this.value;
        appendMessage('You', userMsg);
        this.value = '';

        // Имитация ответа
        setTimeout(() => {
            if (userMsg.toLowerCase().includes('hello')) {
                appendMessage('fsociety', 'Hello friend. Are you ready?');
            } else {
                appendMessage('fsociety', 'The 1% of the 1%... they play God without permission.');
            }
        }, 1000);
    }
});

function appendMessage(user, text) {
    const div = document.createElement('div');
    div.className = 'msg';
    div.innerHTML = `<span>[${user}]:</span> ${text}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}