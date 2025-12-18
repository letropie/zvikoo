// ===== MUSIC PLAYER CONTROL =====
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
let isPlaying = false;

musicToggle.addEventListener('click', function () {
    if (isPlaying) {
        backgroundMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.querySelector('.music-text').textContent = 'Play Music';
        isPlaying = false;
    } else {
        backgroundMusic.play().catch(error => {
            console.log('Audio playback failed:', error);
        });
        musicToggle.classList.add('playing');
        musicToggle.querySelector('.music-text').textContent = 'Pause Music';
        isPlaying = true;
    }
});

// ===== FLOATING HEARTS ANIMATION =====
function createFloatingHeart() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');

    // Random heart emoji
    const hearts = ['💖', '💕', '💗', '💓', '💝', '❤️', '🌸', '🌺', '✨'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    // Random horizontal position
    heart.style.left = Math.random() * 100 + '%';

    // Random animation duration
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';

    // Random delay
    heart.style.animationDelay = Math.random() * 2 + 's';

    heartsContainer.appendChild(heart);

    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, 10000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 800);

// Create initial batch of hearts
for (let i = 0; i < 10; i++) {
    setTimeout(createFloatingHeart, i * 300);
}

// ===== SCROLL FADE-IN ANIMATION =====
function handleScrollAnimation() {
    const elements = document.querySelectorAll('.fade-in-on-scroll');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;

        // Element is in viewport
        if (elementTop < windowHeight * 0.85 && elementBottom > 0) {
            element.classList.add('visible');
        }
    });
}

// Run on scroll
window.addEventListener('scroll', handleScrollAnimation);

// Run on page load
window.addEventListener('load', handleScrollAnimation);

// ===== INTERACTIVE HOVER EFFECTS =====
document.addEventListener('DOMContentLoaded', () => {
    // Add sparkle effect on reason cards
    const reasonCards = document.querySelectorAll('.reason-card');

    reasonCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.background = 'linear-gradient(135deg, #fff 0%, #ffe5ec 100%)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.background = 'white';
        });
    });

    // Add gentle pulse to photo cards on hover
    const photoCards = document.querySelectorAll('.photo-card');

    photoCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            const placeholder = this.querySelector('.image-placeholder');
            placeholder.style.transform = 'scale(1.05)';
            placeholder.style.transition = 'transform 0.3s ease';
        });

        card.addEventListener('mouseleave', function () {
            const placeholder = this.querySelector('.image-placeholder');
            placeholder.style.transform = 'scale(1)';
        });
    });
});

// ===== SMOOTH SCROLL FOR SCROLL INDICATOR =====
document.querySelector('.scroll-indicator')?.addEventListener('click', () => {
    window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
    });
});

// ===== HEART BURST INTERACTION =====
document.addEventListener('DOMContentLoaded', () => {
    const heartBurst = document.querySelector('.heart-burst');

    if (heartBurst) {
        heartBurst.addEventListener('click', function () {
            // Create temporary burst effect
            const hearts = this.querySelectorAll('.heart');
            hearts.forEach((heart, index) => {
                setTimeout(() => {
                    heart.style.transform = 'scale(1.5)';
                    setTimeout(() => {
                        heart.style.transform = 'scale(1)';
                    }, 200);
                }, index * 100);
            });
        });
    }
});

// ===== PARALLAX EFFECT FOR HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');

    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ===== DYNAMIC GREETING BASED ON TIME =====
document.addEventListener('DOMContentLoaded', () => {
    const hour = new Date().getHours();
    let greeting = '';

    if (hour < 12) {
        greeting = 'Good Morning';
    } else if (hour < 18) {
        greeting = 'Good Afternoon';
    } else {
        greeting = 'Good Evening';
    }

    // You can use this greeting if you want to add it dynamically
    console.log(`${greeting}, Zviko! 💖`);
});

// ===== EASTER EGG: CLICK ON TITLE =====
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero h1');

    if (heroTitle) {
        let clickCount = 0;
        heroTitle.addEventListener('click', function () {
            clickCount++;
            if (clickCount === 3) {
                // Create a special message
                const specialMessage = document.createElement('div');
                specialMessage.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: linear-gradient(135deg, #ff6b9d 0%, #c44569 100%);
                    color: white;
                    padding: 2rem 3rem;
                    border-radius: 20px;
                    box-shadow: 0 20px 60px rgba(196, 69, 105, 0.5);
                    z-index: 9999;
                    text-align: center;
                    font-size: 1.5rem;
                    animation: fadeIn 0.5s ease-out;
                `;
                specialMessage.innerHTML = `
                    <p style="font-family: 'Playfair Display', serif; margin-bottom: 1rem;">✨ You found the secret! ✨</p>
                    <p style="font-size: 1rem;">You're even more special than you think! 💖</p>
                `;
                document.body.appendChild(specialMessage);

                setTimeout(() => {
                    specialMessage.style.animation = 'fadeOut 0.5s ease-out';
                    setTimeout(() => specialMessage.remove(), 500);
                }, 3000);

                clickCount = 0;
            }
        });
    }
});

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
`;
document.head.appendChild(style);
