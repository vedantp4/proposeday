/**
 * Propose Day - Premium Digital Love Proposal
 * Enhanced animations and interactions
 */

// ============================================
// Sparkles Generator
// ============================================

class SparklesGenerator {
    constructor() {
        this.container = document.getElementById('sparklesContainer');
        this.init();
    }

    init() {
        // Create initial sparkles
        for (let i = 0; i < 40; i++) {
            setTimeout(() => this.createSparkle(), i * 100);
        }

        // Continuously create new sparkles
        setInterval(() => this.createSparkle(), 300);
    }

    createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';

        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = 2 + Math.random() * 6;
        const duration = 2 + Math.random() * 3;
        const delay = Math.random() * 2;

        sparkle.style.cssText = `
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;

        this.container.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), (duration + delay) * 1000);
    }
}

// ============================================
// Floating Hearts Background
// ============================================

class FloatingHeartsBackground {
    constructor() {
        this.container = document.getElementById('floatingHeartsBg');
        this.hearts = ['💕', '💖', '💗', '❤️', '💝'];
        this.init();
    }

    init() {
        // Create initial floating hearts
        for (let i = 0; i < 15; i++) {
            this.createHeart();
        }
    }

    createHeart() {
        const heart = document.createElement('span');
        heart.className = 'bg-heart';
        heart.textContent = this.hearts[Math.floor(Math.random() * this.hearts.length)];

        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = 1.5 + Math.random() * 2;
        const duration = 10 + Math.random() * 10;
        const delay = Math.random() * 5;

        heart.style.cssText = `
            left: ${x}%;
            top: ${y}%;
            font-size: ${size}rem;
            animation-duration: ${duration}s;
            animation-delay: -${delay}s;
        `;

        this.container.appendChild(heart);
    }
}

// ============================================
// Glowing Heart Interactive
// ============================================

class GlowingHeart {
    constructor() {
        this.heart = document.getElementById('glowingHeart');
        this.init();
    }

    init() {
        this.heart.addEventListener('click', () => this.burst());
    }

    burst() {
        const hearts = ['💕', '💖', '💗', '✨', '💫'];
        const rect = this.heart.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 12; i++) {
            const heart = document.createElement('span');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                font-size: ${1 + Math.random()}rem;
                pointer-events: none;
                z-index: 100;
                animation: burstOut 1s ease-out forwards;
                --angle: ${(i / 12) * 360}deg;
                --distance: ${60 + Math.random() * 40}px;
            `;
            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 1000);
        }
    }
}

// Add burst animation
function addBurstAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes burstOut {
            0% {
                transform: translate(-50%, -50%) rotate(var(--angle)) translateX(0);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) rotate(var(--angle)) translateX(var(--distance));
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// Proposal Handler
// ============================================

class ProposalHandler {
    constructor() {
        this.yesBtn = document.getElementById('yesBtn');
        this.alwaysBtn = document.getElementById('alwaysBtn');
        this.endingOverlay = document.getElementById('endingOverlay');
        this.responseText = document.querySelector('.response-text');
        this.celebrationBurst = document.getElementById('celebrationBurst');
        this.init();
    }

    init() {
        this.yesBtn.addEventListener('click', () => this.handleResponse('yes'));
        this.alwaysBtn.addEventListener('click', () => this.handleResponse('always'));
    }

    handleResponse(type) {
        if (type === 'yes') {
            this.responseText.textContent = "You said Yes! My heart is complete.";
        } else {
            this.responseText.textContent = "Always... That's all I ever wanted.";
        }

        this.endingOverlay.classList.add('visible');
        this.startCelebration();
        document.body.style.overflow = 'hidden';
    }

    startCelebration() {
        const hearts = ['💕', '💖', '💗', '❤️', '💝', '✨', '🌹', '💫', '🥰'];

        const createHeart = () => {
            const heart = document.createElement('span');
            heart.className = 'celebration-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

            const x = Math.random() * 100;
            const duration = 3 + Math.random() * 3;
            const size = 1.5 + Math.random() * 2;

            heart.style.cssText = `
                left: ${x}%;
                font-size: ${size}rem;
                animation-duration: ${duration}s;
            `;

            this.celebrationBurst.appendChild(heart);

            setTimeout(() => heart.remove(), duration * 1000);
        };

        // Initial burst
        for (let i = 0; i < 30; i++) {
            setTimeout(createHeart, i * 80);
        }

        // Continuous celebration
        setInterval(createHeart, 150);
    }
}

// ============================================
// Scroll Animations
// ============================================

class ScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.story-card, .photo-card, .proposal-card, .promise-content').forEach(el => {
            observer.observe(el);
        });
    }
}

// ============================================
// Parallax Effect
// ============================================

class ParallaxEffect {
    constructor() {
        this.orbs = document.querySelectorAll('.gradient-orb');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;

            this.orbs.forEach((orb, index) => {
                const speed = 0.1 + (index * 0.05);
                orb.style.transform = `translateY(${scrollY * speed}px)`;
            });
        });
    }
}

// ============================================
// Initialize Everything
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    addBurstAnimation();

    new SparklesGenerator();
    new FloatingHeartsBackground();
    new GlowingHeart();
    new ProposalHandler();
    new ScrollAnimations();
    new ParallaxEffect();

    // Console message
    console.log('%c💕 Propose Day 💕', 'color: #d4a574; font-size: 24px; font-weight: bold;');
    console.log('%cI choose you today, tomorrow, and forever.', 'color: #e8b4b8; font-size: 14px; font-style: italic;');
});
