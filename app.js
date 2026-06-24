/* ============================================
   CINEMATIC LOVE PAGE — For Tryphine from Lesley
   ============================================ */

// ── Particle Canvas (ambient starfield) ──────────────────────────────────────
const canvas  = document.getElementById('particleCanvas');
const ctx     = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x     = Math.random() * canvas.width;
        this.y     = Math.random() * canvas.height;
        this.r     = Math.random() * 1.5 + 0.3;
        this.alpha = Math.random() * 0.6 + 0.1;
        this.speed = Math.random() * 0.3 + 0.05;
        this.drift = (Math.random() - 0.5) * 0.3;
        this.twinkleSpeed = Math.random() * 0.02 + 0.005;
        this.twinkleDir   = Math.random() > 0.5 ? 1 : -1;
    }
    update() {
        this.y     -= this.speed;
        this.x     += this.drift;
        this.alpha += this.twinkleSpeed * this.twinkleDir;
        if (this.alpha >= 0.7 || this.alpha <= 0.05) this.twinkleDir *= -1;
        if (this.y < -5) this.reset();
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 200, 230, ${this.alpha})`;
        ctx.fill();
    }
}

// Spawn particles
for (let i = 0; i < 120; i++) particles.push(new Particle());

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
}
animateParticles();


// ── Floating Hearts ───────────────────────────────────────────────────────────
const HEART_EMOJIS = ['❤️', '🩷', '💕', '💗', '💖', '💝', '🌸', '✨'];
const heartsLayer  = document.getElementById('heartsLayer');

function spawnHeart() {
    const heart = document.createElement('span');
    heart.classList.add('heart-particle');
    heart.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];

    const size     = Math.random() * 1.4 + 0.7;
    const duration = Math.random() * 5 + 7;
    const xPos     = Math.random() * 100;

    heart.style.cssText = `
        left: ${xPos}vw;
        font-size: ${size}rem;
        animation-duration: ${duration}s;
        animation-delay: 0s;
    `;

    heartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 200);
}

// Staggered start
setTimeout(() => {
    spawnHeart();
    setInterval(spawnHeart, 600);
}, 3000);


// ── Message Reveal ────────────────────────────────────────────────────────────
function revealMessage() {
    const btn    = document.getElementById('openBtn');
    const msgBox = document.getElementById('messageBox');

    btn.style.transition    = 'opacity 0.4s ease, transform 0.4s ease';
    btn.style.opacity       = '0';
    btn.style.transform     = 'scale(0.9)';
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
        btn.style.display = 'none';

        msgBox.classList.remove('hidden');

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                msgBox.classList.add('visible');
            });
        });

        // Burst of hearts on reveal
        for (let i = 0; i < 12; i++) {
            setTimeout(spawnHeart, i * 120);
        }
    }, 420);
}


// ── Cursor glow effect (desktop) ─────────────────────────────────────────────
if (window.matchMedia('(hover: hover)').matches) {
    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed;
        width: 300px;
        height: 300px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255,77,166,0.08) 0%, transparent 70%);
        pointer-events: none;
        z-index: 5;
        transform: translate(-50%, -50%);
        transition: left 0.12s ease, top 0.12s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', e => {
        glow.style.left = e.clientX + 'px';
        glow.style.top  = e.clientY + 'px';
    });
}