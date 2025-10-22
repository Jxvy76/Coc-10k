function random(min, max) {
  return Math.random() * (max - min) + min;
}

// 🎊 Confetti Setup (loops forever)
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let W = (canvas.width = window.innerWidth);
let H = (canvas.height = window.innerHeight);

window.addEventListener('resize', () => {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
});

class Confetto {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = random(0, W);
    this.y = random(-H, 0);
    this.size = random(3, 6);
    this.baseAlpha = random(0.6, 1);
    this.speedY = random(1, 3);
    this.angle = random(0, Math.PI * 2);
    this.color = ['#007bff', '#ffffff', '#ffd36b'][Math.floor(random(0, 3))]; // 💙🤍💛
  }
  update() {
    this.y += this.speedY;
    this.angle += 0.02;
    if (this.y > H) this.reset();
  }
  draw() {
    ctx.globalAlpha = this.baseAlpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

let confetti = [];
let confettiAnimating = false;

function startConfetti() {
  if (confettiAnimating) return;
  confettiAnimating = true;
  confetti = Array.from({ length: 200 }, () => new Confetto());
  animateConfetti();
}

function animateConfetti() {
  if (!confettiAnimating) return;
  ctx.clearRect(0, 0, W, H);
  confetti.forEach(c => { c.update(); c.draw(); });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateConfetti);
}

// 💋 Floating Kisses (continuous)
function createKiss() {
  const kisses = document.getElementById('kisses');
  const kiss = document.createElement('div');
  kiss.classList.add('kiss');
  kiss.textContent = '💋';

  const x = random(0, window.innerWidth - 50);
  const y = random(window.innerHeight * 0.3, window.innerHeight * 0.9);
  kiss.style.left = `${x}px`;
  kiss.style.top = `${y}px`;
  kiss.style.setProperty('--moveX', `${random(-200, 200)}px`);

  const text = document.createElement('div');
  text.classList.add('muwah');
  text.textContent = 'Muwah!';
  text.style.left = `${x + random(-20, 20)}px`;
  text.style.top = `${y}px`;

  kisses.appendChild(kiss);
  kisses.appendChild(text);

  setTimeout(() => {
    kiss.remove();
    text.remove();
  }, 4000);
}

function startKisses() {
  setInterval(createKiss, 400);
}

// 💎 Floating Gems
function createGem() {
  const gems = document.getElementById('gems');
  const gem = document.createElement('div');
  gem.classList.add('gem');

  const x = random(0, window.innerWidth - 30);
  const y = random(window.innerHeight * 0.3, window.innerHeight * 0.9);
  gem.style.left = `${x}px`;
  gem.style.top = `${y}px`;
  gem.style.setProperty('--moveX', `${random(-200, 200)}px`);

  gems.appendChild(gem);

  setTimeout(() => gem.remove(), 6000);
}

function startGems() {
  setInterval(createGem, 600);
}

// 🥳 Main Celebration Logic
const playBtn = document.getElementById('playBtn');
const audio = document.getElementById('cocAudio');
const headline = document.getElementById('headline');
const characters = document.querySelector('.popup-characters');

playBtn.addEventListener('click', () => {
  audio.currentTime = 0;
  audio.play();

  headline.classList.remove('hidden');
  setTimeout(() => headline.classList.add('show'), 100);

  characters.classList.remove('hidden');
  setTimeout(() => characters.classList.add('show'), 400);

  startConfetti();
  startKisses();
  startGems();
});

// 💬 Character Messages (fade + toggle + bubble)
const characterEls = document.querySelectorAll('.character');
let activeCharacter = null;

characterEls.forEach(el => {
  const img = el.querySelector('img');
  img.addEventListener('click', () => {
    const existingMsg = el.querySelector('.message');

    // If clicked same character again — remove their message
    if (existingMsg && existingMsg.classList.contains('show')) {
      existingMsg.classList.remove('show');
      setTimeout(() => existingMsg.remove(), 600);
      activeCharacter = null;
      return;
    }

    // Remove other messages
    document.querySelectorAll('.message').forEach(m => {
      m.classList.remove('show');
      setTimeout(() => m.remove(), 600);
    });

    // Create new message bubble
    const msg = document.createElement('div');
    msg.classList.add('message');
    msg.textContent = el.dataset.message;
    el.appendChild(msg);

    setTimeout(() => msg.classList.add('show'), 50);
    activeCharacter = el;
  });
});




