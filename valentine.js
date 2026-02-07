// Get elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const noBtnText = document.getElementById('noBtnText');
const question = document.getElementById('question');
const mouth = document.getElementById('mouth');
const character = document.getElementById('character');

// Track attempts
let noClickCount = 0;
const noResponses = [
    "No",
    "Are you sure?",
    "Really?",
    "Think again!",
    "Last chance!",
    "You're breaking my heart 💔",
    "Please? 🥺",
    "Pretty please?",
    "I'll be sad... 😢",
    "Okay fine... 😭"
];

// Floating hearts background
function createFloatingHearts() {
    const container = document.getElementById('heartsBackground');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘'];
    
    function addHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }
    
    // Create initial hearts
    for (let i = 0; i < 10; i++) {
        setTimeout(addHeart, i * 400);
    }
    
    // Continuously add hearts
    setInterval(addHeart, 800);
}

// Move "No" button away
function moveNoButton() {
    const card = document.querySelector('.card');
    const cardRect = card.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Get random position within card bounds
    const maxX = cardRect.width - btnRect.width - 40;
    const maxY = cardRect.height - btnRect.height - 40;
    
    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    
    // Update text
    if (noClickCount < noResponses.length - 1) {
        noClickCount++;
        noBtnText.textContent = noResponses[noClickCount];
    }
    
    // Make Yes button bigger each time
    const currentSize = 1 + (noClickCount * 0.1);
    yesBtn.style.transform = `scale(${currentSize})`;
    
    // Make character sad
    mouth.classList.add('sad');
    character.style.animation = 'none';
    setTimeout(() => {
        mouth.classList.remove('sad');
        character.style.animation = 'bounce 2s ease-in-out infinite';
    }, 1000);
}

// No button events
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('click', moveNoButton);

// Touch support for mobile
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Yes button click
yesBtn.addEventListener('click', () => {
    celebrateYes();
});

// Celebration function
function celebrateYes() {
    // Hide buttons
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    
    // Make character super happy
    mouth.classList.add('super-happy');
    character.style.animation = 'bounce 0.5s ease-in-out infinite';
    
    // Create confetti
    createConfetti();
    
    // Show success message
    setTimeout(() => {
        showSuccessMessage();
    }, 500);
}

// Create confetti
function createConfetti() {
    const celebration = document.getElementById('celebration');
    const emojis = ['❤️', '💕', '💖', '💗', '💝', '💘', '🎉', '✨', '🌟', '💫', '🎊'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDelay = (Math.random() * 0.5) + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            celebration.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}

// Show success message
function showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'success-message';
    message.innerHTML = `
        <button class="close-btn" onclick="this.parentElement.remove(); location.reload();">×</button>
        <div class="success-emoji">💕</div>
        <h2>Yay! 🎉</h2>
        <p>I'm so happy!</p>
        <p style="font-size: 18px; color: #ff69b4;">This is going to be the best Valentine's Day ever! 💖</p>
    `;
    
    document.body.appendChild(message);
}

// Eye tracking
document.addEventListener('mousemove', (e) => {
    const eyes = document.querySelectorAll('.pupil');
    
    eyes.forEach(pupil => {
        const eye = pupil.parentElement;
        const eyeRect = eye.getBoundingClientRect();
        const eyeCenterX = eyeRect.left + eyeRect.width / 2;
        const eyeCenterY = eyeRect.top + eyeRect.height / 2;
        
        const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
        const distance = Math.min(4, Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY) / 30);
        
        const pupilX = Math.cos(angle) * distance;
        const pupilY = Math.sin(angle) * distance;
        
        pupil.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
    });
});

// Initialize
window.addEventListener('load', () => {
    createFloatingHearts();
});

// Prevent No button from being clicked on mobile
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
});

// Add extra hover detection for stubborn users
let hoverCheckInterval;
noBtn.addEventListener('mouseenter', () => {
    hoverCheckInterval = setInterval(() => {
        moveNoButton();
    }, 100);
});

noBtn.addEventListener('mouseleave', () => {
    clearInterval(hoverCheckInterval);
});

// Make the Yes button pulse more when No is avoided
yesBtn.addEventListener('mouseenter', () => {
    yesBtn.style.animation = 'wiggle 0.3s ease-in-out infinite';
});

yesBtn.addEventListener('mouseleave', () => {
    yesBtn.style.animation = 'wiggle 1s ease-in-out infinite';
});