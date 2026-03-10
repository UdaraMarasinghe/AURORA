const diamond = document.getElementById('diamond');
const titleTop = document.getElementById('titleTop');
const titleBottom = document.getElementById('titleBottom');
const header = document.getElementById('header');
const heroContent = document.getElementById('heroContent');
const menuToggle = document.getElementById('menuToggle');

const minSize = 80;
const minOffset = 10;
const maxOffset = 20;
let currentSize = minSize;
let maxSize = getMaxSize();
let touchStartY = null;

function getMaxSize() {
    return Math.max(900, Math.ceil(Math.hypot(window.innerWidth, window.innerHeight) * 1.35));
}

function isMobileViewport() {
    return window.innerWidth <= 768;
}

function updateTitles() {
    const t = (currentSize - minSize) / (maxSize - minSize);
    const offset = minOffset + t * (maxOffset - minOffset);

    if (isMobileViewport()) {
        titleTop.style.left = '50%';
        titleBottom.style.right = 'auto';
        titleBottom.style.left = '50%';
        return;
    }

    titleTop.style.left = `${offset}%`;
    titleBottom.style.left = 'auto';
    titleBottom.style.right = `${offset}%`;
}

function toggleIntroContent() {
    if (currentSize >= maxSize) {
        header.classList.add('show');
        heroContent.classList.add('show');
        if (isMobileViewport()) {
            heroContent.classList.add('mobile-show');
        }
    } else {
        header.classList.remove('show');
        heroContent.classList.remove('show');
        heroContent.classList.remove('mobile-show');
        header.classList.remove('nav-open');
        if (menuToggle) {
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    }
}

function applyDiamondSize() {
    diamond.style.width = `${currentSize}px`;
    diamond.style.height = `${currentSize}px`;
    updateTitles();
    toggleIntroContent();
}

function adjustSize(delta) {
    currentSize = Math.max(minSize, Math.min(currentSize + delta, maxSize));
    applyDiamondSize();
}

window.addEventListener('wheel', (e) => {
    if (e.deltaY > 0) {
        adjustSize(160);
    } else {
        adjustSize(-160);
    }
});

window.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
    if (touchStartY === null) {
        return;
    }

    const currentTouchY = e.touches[0].clientY;
    const deltaY = touchStartY - currentTouchY;

    if (Math.abs(deltaY) >= 24) {
        adjustSize(deltaY > 0 ? 140 : -140);
        touchStartY = currentTouchY;
    }
}, { passive: true });

window.addEventListener('touchend', () => {
    touchStartY = null;
});

window.addEventListener('resize', () => {
    maxSize = getMaxSize();
    if (isMobileViewport() && currentSize !== maxSize) {
        currentSize = maxSize;
    } else if (currentSize > maxSize) {
        currentSize = maxSize;
    }

    applyDiamondSize();
});

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        const isOpen = header.classList.toggle('nav-open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
}

if (isMobileViewport()) {
    currentSize = maxSize;
}

applyDiamondSize();
