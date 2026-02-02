const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionCard = document.getElementById('question-card');
const successCard = document.getElementById('success-card');
const heartBg = document.getElementById('heart-bg');

// Function to create floating hearts in the background
function createHearts() {
    const heartsCount = 15;
    for (let i = 0; i < heartsCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
            heartBg.appendChild(heart);

            // Remove heart after animation
            heart.addEventListener('animationend', () => heart.remove());
        }, i * 300);
    }
}

// Keep generating hearts
setInterval(createHearts, 3000);
createHearts();

// No Button Interaction - Jump to random position within screen
function moveNoButton() {
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Get button dimensions
    const btnRect = noBtn.getBoundingClientRect();
    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;

    // Calculate safe boundaries (keeping it inside the screen with some padding)
    const padding = 20; // 20px padding from edges
    const maxX = viewportWidth - btnWidth - padding;
    const maxY = viewportHeight - btnHeight - padding;

    // Generate random coordinates within safe boundaries
    const randomX = Math.max(padding, Math.random() * maxX);
    const randomY = Math.max(padding, Math.random() * maxY);

    // Apply new position
    noBtn.style.position = 'fixed'; // Use fixed to position relative to viewport
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;

    // Ensure high z-index so it stays on top
    noBtn.style.zIndex = '1000';
}

// Desktop: move on hover
noBtn.addEventListener('mouseover', moveNoButton);

// Mobile: move on touch (touchstart is better than click for immediate reaction)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent default touch behavior (like scrolling or clicking)
    moveNoButton();
}, { passive: false });

// Also prevent default click to ensure it doesn't trigger if caught
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

// "Yes" button click logic
yesBtn.addEventListener('click', () => {
    questionCard.classList.add('hidden');
    successCard.classList.remove('hidden');

    // Create extra bursts of hearts
    for (let i = 0; i < 30; i++) {
        createFloatingHeart();
    }
});

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 30 + 10) + 'px';
    heart.style.animationDuration = (Math.random() * 2 + 1) + 's';
    heartBg.appendChild(heart);
    heart.addEventListener('animationend', () => heart.remove());
}
