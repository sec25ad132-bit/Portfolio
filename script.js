// ===== SPACE STARFIELD BACKGROUND =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let stars = [];
let shootingStars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', () => {
  resizeCanvas();
  initStars();
});

class Star {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.3;
    this.baseOpacity = Math.random() * 0.6 + 0.2;
    this.opacity = this.baseOpacity;
    this.twinkleSpeed = Math.random() * 0.02 + 0.005;
    this.twinkleOffset = Math.random() * Math.PI * 2;
    // Star colors: white, cyan tint, purple tint, blue tint
    const colors = ['255, 255, 255', '200, 240, 255', '220, 200, 255', '180, 200, 255', '0, 240, 255', '176, 38, 255'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update(time) {
    this.opacity = this.baseOpacity + Math.sin(time * this.twinkleSpeed + this.twinkleOffset) * 0.3;
    if (this.opacity < 0.1) this.opacity = 0.1;
    if (this.opacity > 1) this.opacity = 1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
    ctx.fill();
    // Glow for brighter/larger stars
    if (this.size > 1.2) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity * 0.1})`;
      ctx.fill();
    }
  }
}

class ShootingStar {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height * 0.5;
    this.length = Math.random() * 80 + 40;
    this.speed = Math.random() * 8 + 4;
    this.angle = (Math.random() * 30 + 15) * Math.PI / 180;
    this.opacity = 1;
    this.active = false;
    this.timer = Math.random() * 500 + 200;
  }

  update() {
    if (!this.active) {
      this.timer--;
      if (this.timer <= 0) this.active = true;
      return;
    }
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    this.opacity -= 0.015;
    if (this.opacity <= 0 || this.x > canvas.width || this.y > canvas.height) {
      this.reset();
    }
  }

  draw() {
    if (!this.active) return;
    const tailX = this.x - Math.cos(this.angle) * this.length;
    const tailY = this.y - Math.sin(this.angle) * this.length;
    const gradient = ctx.createLinearGradient(tailX, tailY, this.x, this.y);
    gradient.addColorStop(0, `rgba(255, 255, 255, 0)`);
    gradient.addColorStop(1, `rgba(0, 240, 255, ${this.opacity})`);
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(this.x, this.y);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

function initStars() {
  stars = [];
  const count = Math.min(200, Math.floor((canvas.width * canvas.height) / 5000));
  for (let i = 0; i < count; i++) {
    stars.push(new Star());
  }
  shootingStars = [];
  for (let i = 0; i < 3; i++) {
    shootingStars.push(new ShootingStar());
  }
}

initStars();

let time = 0;
function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  time++;
  stars.forEach((s) => {
    s.update(time);
    s.draw();
  });
  shootingStars.forEach((s) => {
    s.update();
    s.draw();
  });
  requestAnimationFrame(animateStars);
}

animateStars();

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll(
  '.section-title, .about-container, .skills-grid, .timeline, .projects-grid, .contact-container'
);

function addRevealClass() {
  revealElements.forEach((el) => el.classList.add('reveal'));
}

addRevealClass();

function handleReveal() {
  const triggerBottom = window.innerHeight * 0.85;
  revealElements.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerBottom) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', handleReveal);
window.addEventListener('load', handleReveal);

// ===== SKILL PROGRESS BARS =====
function animateProgressBars() {
  const bars = document.querySelectorAll('.progress');
  bars.forEach((bar) => {
    const width = bar.getAttribute('data-width');
    bar.style.width = width + '%';
  });
}

window.addEventListener('scroll', () => {
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const rect = skillsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      animateProgressBars();
    }
  }
});

window.addEventListener('load', () => {
  setTimeout(animateProgressBars, 500);
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = contactForm.querySelector('input[type="text"]').value;
  const email = contactForm.querySelector('input[type="email"]').value;
  const message = contactForm.querySelector('textarea').value;

  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:pari44606@gmail.com?subject=${subject}&body=${body}`;

  contactForm.reset();
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10, 10, 15, 0.95)';
  } else {
    navbar.style.background = 'rgba(10, 10, 15, 0.85)';
  }
});
