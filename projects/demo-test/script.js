var canvas = document.getElementById('canvas');
var ctx = canvas.getContext('2d');
var particles = [];
var mouseX = 0;
var mouseY = 0;
var mouseActive = false;

var colors = [
    '#818cf8', '#a78bfa', '#c084fc', '#e879f9',
    '#f472b6', '#fb7185', '#f97316', '#facc15',
    '#34d399', '#22d3ee', '#60a5fa', '#6366f1'
];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();
window.addEventListener('resize', resize);

function Particle(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 6;
    this.vy = (Math.random() - 0.5) * 6 - 2;
    this.size = Math.random() * 5 + 2;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.life = 1;
    this.decay = Math.random() * 0.015 + 0.008;
    this.gravity = 0.05;
}

Particle.prototype.update = function () {
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.life -= this.decay;
    this.size *= 0.998;
};

Particle.prototype.draw = function () {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.life);
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(this.x, this.y, Math.max(0, this.size), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
};

function spawnParticles(x, y, count) {
    for (var i = 0; i < count; i++) {
        particles.push(new Particle(x, y));
    }
}

function autoSpawn() {
    var cx = canvas.width / 2 + Math.sin(Date.now() * 0.001) * 150;
    var cy = canvas.height / 2 + Math.cos(Date.now() * 0.0013) * 80;
    spawnParticles(cx, cy, 2);
}

function animate() {
    ctx.fillStyle = 'rgba(5, 5, 16, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (mouseActive) {
        spawnParticles(mouseX, mouseY, 4);
    }

    autoSpawn();

    for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        p.update();
        p.draw();

        if (p.life <= 0 || p.size <= 0.3) {
            particles.splice(i, 1);
        }
    }

    requestAnimationFrame(animate);
}

// Mouse events
canvas.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    mouseActive = true;
});

canvas.addEventListener('mouseleave', function () {
    mouseActive = false;
});

// Touch events
canvas.addEventListener('touchmove', function (e) {
    e.preventDefault();
    mouseX = e.touches[0].clientX;
    mouseY = e.touches[0].clientY;
    mouseActive = true;
}, { passive: false });

canvas.addEventListener('touchstart', function (e) {
    e.preventDefault();
    mouseX = e.touches[0].clientX;
    mouseY = e.touches[0].clientY;
    mouseActive = true;
    spawnParticles(mouseX, mouseY, 30);
}, { passive: false });

canvas.addEventListener('touchend', function () {
    mouseActive = false;
});

// Click to burst
canvas.addEventListener('click', function (e) {
    spawnParticles(e.clientX, e.clientY, 40);
});

// Initial burst in center
spawnParticles(canvas.width / 2, canvas.height / 2, 60);

animate();
