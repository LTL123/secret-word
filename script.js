const answers = {
    1: '3064',
    2: '345103',
    3: '48',
    4: '47263',
    5: '90115',
    6: '2111111'
};

const hints = {
    1: "Correct! Secret Word: 'PE...'",
    2: "Correct! Secret Word: '...RS...'",
    3: "Correct! Secret Word: '...EV...'",
    4: "Correct! Secret Word: '...ER...'",
    5: "Correct! Secret Word: '...AN...'",
    6: "Correct! Secret Word: '...CE'"
};

const secretWord = "PERSEVERANCE";

let solvedCount = 0;
const totalPuzzles = 6;

// Initialize the input boxes when the DOM is loaded
document.addEventListener('DOMContentLoaded', initInputs);

// Show video modal on load
window.addEventListener('load', function() {
    const modal = document.getElementById('video-modal');
    if (modal) {
        modal.style.display = 'flex';
        // Try to play video automatically
        const video = modal.querySelector('video');
        if (video) {
            video.play().catch(error => {
                console.log("Auto-play was prevented. User interaction needed.");
            });
        }
    }
});

function closeVideo() {
    const modal = document.getElementById('video-modal');
    modal.style.display = 'none';
    const video = modal.querySelector('video');
    if (video) {
        video.pause();
    }
}

function initInputs() {
    // Initialize puzzle inputs
    for (let i = 1; i <= 6; i++) {
        const container = document.getElementById(`digits-container-${i}`);
        const answer = answers[i];
        const length = answer.length;
        createInputs(container, length, i);
    }

    // Initialize secret word inputs
    const secretContainer = document.getElementById('secret-word-container');
    if (secretContainer) {
        createInputs(secretContainer, secretWord.length, 'secret');
    }
}

function createInputs(container, length, id) {
    for (let j = 0; j < length; j++) {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'digit-input';
        input.maxLength = 1;
        input.dataset.index = j;
        input.dataset.puzzle = id;
        
        // Event listeners
        input.addEventListener('input', handleInput);
        input.addEventListener('keydown', handleKeyDown);
        input.addEventListener('focus', function() { this.select(); }); // Select content on focus
        
        container.appendChild(input);
    }
}

function handleInput(e) {
    const input = e.target;
    const value = input.value;
    
    // If more than 1 char (e.g. copy paste), take the last one or slice
    if (value.length > 1) {
        input.value = value.slice(-1);
    }

    if (input.value.length === 1) {
        const next = input.nextElementSibling;
        if (next) {
            next.focus();
        }
    }
}

function handleKeyDown(e) {
    const input = e.target;
    
    if (e.key === 'Backspace') {
        if (input.value === '') {
            const prev = input.previousElementSibling;
            if (prev) {
                prev.focus();
            }
        }
    } else if (e.key === 'Enter') {
        e.preventDefault();
        const puzzleId = input.dataset.puzzle;
        if (puzzleId === 'secret') {
            checkSecretWord();
        } else {
            checkAnswer(puzzleId);
        }
    } else if (e.key === 'ArrowLeft') {
        const prev = input.previousElementSibling;
        if (prev) prev.focus();
    } else if (e.key === 'ArrowRight') {
        const next = input.nextElementSibling;
        if (next) next.focus();
    }
}

function checkAnswer(puzzleId) {
    const container = document.getElementById(`digits-container-${puzzleId}`);
    const inputs = container.querySelectorAll('.digit-input');
    const messageElement = document.getElementById(`message-${puzzleId}`);
    const buttonElement = container.nextElementSibling; // The button is after the container in input-group
    
    let userAnswer = '';
    inputs.forEach(input => {
        userAnswer += input.value.trim();
    });

    const correctAnswer = answers[puzzleId];

    // Clear previous classes
    messageElement.className = 'message';
    inputs.forEach(input => {
        input.classList.remove('error', 'success');
        input.style.borderColor = ''; // Reset inline style if any
    });
    
    if (userAnswer === correctAnswer) {
        // Correct answer
        messageElement.textContent = hints[puzzleId];
        messageElement.classList.add('success');
        
        // Disable inputs and button
        inputs.forEach(input => {
            input.disabled = true;
            input.classList.add('success');
        });
        buttonElement.disabled = true;
        
        solvedCount++;
    } else {
        // Incorrect answer
        messageElement.textContent = "Incorrect. Try again!";
        messageElement.classList.add('error');
        
        inputs.forEach(input => {
            input.classList.add('error');
            // Shake animation
            input.style.animation = 'shake 0.5s';
            setTimeout(() => {
                input.style.animation = '';
            }, 500);
        });
    }
}

function checkSecretWord() {
    const container = document.getElementById('secret-word-container');
    const inputs = container.querySelectorAll('.digit-input');
    const messageElement = document.getElementById('secret-message');
    
    let userAnswer = '';
    inputs.forEach(input => {
        userAnswer += input.value.trim().toUpperCase();
    });

    // Clear previous classes
    messageElement.className = 'message';
    inputs.forEach(input => {
        input.classList.remove('error', 'success');
        input.style.borderColor = '';
    });

    if (userAnswer === secretWord) {
        // Correct secret word
        messageElement.textContent = "Correct! You've unlocked the secret!";
        messageElement.classList.add('success');
        
        inputs.forEach(input => {
            input.disabled = true;
            input.classList.add('success');
        });

        // Show Grand Finale
        const grandFinale = document.getElementById('grand-finale');
        setTimeout(() => {
            grandFinale.style.display = 'block';
            grandFinale.scrollIntoView({ behavior: 'smooth' });
            triggerConfetti();
        }, 1000);

    } else {
        // Incorrect secret word
        messageElement.textContent = "Incorrect secret word. Try again!";
        messageElement.classList.add('error');
        
        inputs.forEach(input => {
            input.classList.add('error');
            input.style.animation = 'shake 0.5s';
            setTimeout(() => {
                input.style.animation = '';
            }, 500);
        });
    }
}

function triggerConfetti() {
    // Simple confetti effect using emojis
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.zIndex = '1000';
        confetti.style.transition = 'top 3s ease-out, transform 3s ease-out';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.style.top = '100vh';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        }, 100);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}
