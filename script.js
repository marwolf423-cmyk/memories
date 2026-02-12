// CONFIGURATION
const correctPassword = "Esther"; 

// DOM Elements
const loader = document.getElementById('loader');
const loginOverlay = document.getElementById('login-overlay');
const bookContainer = document.getElementById('book-container');
const book = document.getElementById('book');
const musicBtn = document.getElementById('music-control');
const bgMusic = document.getElementById('bg-music');
const passInput = document.getElementById('pass-input');
const errorMsg = document.getElementById('error-msg');

// Book State
let currentPage = 0;
// CHANGED: Update total pages to 10
const totalPages = 10; 

// 1. Loading & Init
window.onload = function() {
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            loginOverlay.style.display = 'flex';
        }, 500);
    }, 1500);
    updateZIndex();
}

// 2. Login
function attemptLogin() {
    if(passInput.value === correctPassword) {
        loginOverlay.style.opacity = '0';
        setTimeout(() => {
            loginOverlay.style.display = 'none';
            bookContainer.classList.remove('hidden');
            musicBtn.style.display = 'block';
            toggleMusic(); // Try auto-play
        }, 500);
    } else {
        errorMsg.style.display = 'block';
        passInput.style.borderColor = 'red';
    }
}

// 3. Music
let isPlaying = false;
function toggleMusic() {
    if(isPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
    } else {
        bgMusic.play().catch(e => console.log("User must interact first"));
        musicBtn.innerHTML = '<i class="fa-solid fa-compact-disc fa-spin"></i>';
    }
    isPlaying = !isPlaying;
}

// 4. Book Navigation (Tap Anywhere Logic)
function goNext() {
    if (currentPage < totalPages) {
        if (currentPage === 0) {
            openBook();
        } else {
            const paper = document.getElementById(`p${currentPage}`);
            if(paper) {
                paper.classList.add('flipped');
                currentPage++;
                updateZIndex();
            }
        }
    } else if (currentPage === totalPages) {
        // Close book at the end
        const paper = document.getElementById(`p${currentPage}`);
        if(paper) {
            paper.classList.add('flipped');
            currentPage++;
            updateZIndex();
            book.classList.remove('open');
            book.classList.add('closed');
        }
    } else {
        // If clicked again after closing back cover, reset to start
        resetBook();
    }
}


function openBook() {
    book.classList.remove('closed');
    book.classList.add('open');
    currentPage = 1;
    updateZIndex();
}

function resetBook() {
    // Remove flip class from all pages
    for(let i=1; i<=totalPages; i++) {
        const paper = document.getElementById(`p${i}`);
        paper.classList.remove('flipped');
    }
    book.classList.remove('open');
    book.classList.add('closed');
    currentPage = 0;
    updateZIndex();
}

// 5. Z-Index Logic
function updateZIndex() {
    for(let i=1; i<=totalPages; i++) {
        const paper = document.getElementById(`p${i}`);
        if(!paper) continue;
        
        if(i < currentPage) {
            paper.style.zIndex = i;
        } else {
            paper.style.zIndex = totalPages - i + 1;
        }
    }
}

// 6. Floating Animation
const emojis = ['✨', '💜', '📸', '💭', '🌟'];
const floatContainer = document.getElementById('floating-container');

setInterval(() => {
    if(!floatContainer) return;
    const el = document.createElement('div');
    el.classList.add('floater');
    el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = Math.random() * 20 + 10 + 'px';
    el.style.animationDuration = Math.random() * 5 + 5 + 's';
    floatContainer.appendChild(el);
    setTimeout(() => el.remove(), 10000);
}, 800);