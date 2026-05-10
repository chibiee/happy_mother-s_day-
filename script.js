const btn = document.getElementById('action-btn');
const resetBtn = document.getElementById('reset-btn');
const introScreen = document.getElementById('intro-screen');
const mainContent = document.getElementById('main-content');
const music = document.getElementById('bg-music');
const images = document.querySelectorAll('.carousel-track img');

let clickCount = 0;
let currentImgIndex = 0;
let carouselInterval;

// Teleporting Logic
btn.addEventListener('click', () => {
    clickCount++;
    if (clickCount === 1) {
        btn.innerText = "Oops you missed!";
        teleportButton();
    } else if (clickCount === 2) {
        btn.innerText = "Open";
        teleportButton();
    } else if (clickCount === 3) {
        revealSurprise();
    }
});

// Close Letter / Reset Logic
resetBtn.addEventListener('click', () => {
    clickCount = 0;
    music.pause();
    music.currentTime = 0;
    clearInterval(carouselInterval);

    mainContent.classList.add('hidden');
    introScreen.classList.remove('hidden');

    btn.innerText = "Click Here";
    btn.style.left = "50%";
    btn.style.top = "50%";
});

function teleportButton() {
    const x = Math.random() * (window.innerWidth - 150) + 75;
    const y = Math.random() * (window.innerHeight - 100) + 50;
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
}

function revealSurprise() {
    introScreen.classList.add('hidden');
    mainContent.classList.remove('hidden');
    
    music.volume = 0.5;
    music.play();
    
    // Reset Carousel state
    currentImgIndex = 0;
    images.forEach(img => img.classList.remove('active'));
    images[0].classList.add('active');
    
    carouselInterval = setInterval(nextImage, 4000);
}

function nextImage() {
    images[currentImgIndex].classList.remove('active');
    currentImgIndex = (currentImgIndex + 1) % images.length;
    images[currentImgIndex].classList.add('active');
}