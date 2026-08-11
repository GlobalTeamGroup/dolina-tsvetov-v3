/**
 * Dolina Tsvetov â€” Cinematic Scroll Engine & UI Logic
 * Architecture: GlobalPlus / UnitySPirit (fur-natural style)
 * Handles WebP video frames rendering via 2D Canvas + Rose Gold Shimmer Particles
 */

// === DEVICE DETECTION ===
const isMobile = /Mobi|Android|iPhone/i.test(navigator.userAgent) || window.innerWidth < 768;
const FRAME_DIR = isMobile ? 'frames-mobile' : 'frames-webp';

// === CONSTANTS & FRAME MATH ===
// TOTAL_FRAMES corresponds to 6 cinematic sections/clips Ã— 8s Ã— 10fps = 480 frames total.
// To verify in PowerShell after cutting frames: (Get-ChildItem "frames-webp").Count
const TOTAL_FRAMES = isMobile ? 400 : 499;      // Replace with exact count from frames-webp after ffmpeg export
const PAGE_COUNT   = 6;        // 6 distinct acts of our romantic story
const LERP         = 0.02;     // Cinematic ultra-smooth slow interpolation (0.02 = fur-natural standard)
const CONCURRENCY  = 48;       // High parallel worker queue for seamless loading

// === CANVAS SETUP (HiDPI Retina support with module-level dpr) ===
const canvas = document.getElementById('gl-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let canvasDpr = 1; // CRITICAL RULE: Must be module-level so drawFrame() matches resize() dpr!

function resize() {
  if (!canvas || !ctx) return;
  canvasDpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
  canvas.width  = window.innerWidth * canvasDpr;
  canvas.height = window.innerHeight * canvasDpr;
  canvas.style.width  = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0);
  
  // Resize particle canvas as well
  resizeParticles();
}
window.addEventListener('resize', resize);

// === PARTICLE SYSTEM (55 Floating Rose Gold Shimmer Petals/Specks) ===
const particleCanvas = document.getElementById('particle-canvas');
const pCtx = particleCanvas ? particleCanvas.getContext('2d') : null;
const PARTICLE_COUNT = 55;
const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  vx: (Math.random() - 0.5) * 0.3,
  vy: -(Math.random() * 0.4 + 0.15),   // Gentle drift upwards like romantic fragrance/specks
  r: Math.random() * 2.2 + 0.6,        // Size between 0.6 and 2.8px
  alpha: Math.random() * 0.55 + 0.15,
  isGold: Math.random() > 0.4,          // 60% rose-gold, 40% diamond pink
}));

function resizeParticles() {
  if (!particleCanvas || !pCtx) return;
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = window.innerHeight;
}

function updateParticles() {
  if (!pCtx) return;
  pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    
    // Wrap around screen edges
    if (p.y < -10) {
      p.y = window.innerHeight + 10;
      p.x = Math.random() * window.innerWidth;
    }
    if (p.x < 0) p.x = window.innerWidth;
    if (p.x > window.innerWidth) p.x = 0;
    
    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    pCtx.fillStyle = p.isGold 
      ? `rgba(212, 168, 67, ${p.alpha})` 
      : `rgba(228, 141, 158, ${p.alpha})`;
    pCtx.shadowBlur = 4;
    pCtx.shadowColor = p.isGold ? '#d4a843' : '#e48d9e';
    pCtx.fill();
  });
}

// === FRAMES LOADING QUEUE ===
const frames = new Array(TOTAL_FRAMES);
let loadedCount = 0;
let isReady = false;

function frameName(i) {
  // Pattern: frame_000001.webp with 6 padded zeros
  return `${FRAME_DIR}/frame_${String(i + 1).padStart(6, '0')}.webp`;
}

async function loadAll() {
  if (!canvas || !ctx) return;
  const queue = Array.from({ length: TOTAL_FRAMES }, (_, i) => i);
  
  async function worker() {
    while (queue.length > 0) {
      const i = queue.shift();
      await new Promise(resolve => {
        const img = new Image();
        img.onload = img.onerror = () => {
          frames[i] = img;
          loadedCount++;
          
          // Update loader progress bar
          const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100);
          const bar = document.getElementById('progress-bar');
          if (bar) bar.style.width = pct + '%';
          
          // Start render loop immediately when first frame arrives
          if (loadedCount === 1) {
            isReady = true;
            startAnim();
          }
          
          // Hide preloader smoothly when complete
          if (loadedCount === TOTAL_FRAMES) {
            const loader = document.getElementById('loader');
            if (loader) {
              loader.style.transition = 'opacity 0.8s ease';
              loader.style.opacity = '0';
              setTimeout(() => {
                loader.style.display = 'none';
              }, 800);
            }
          }
          resolve();
        };
        // Fallback or actual image src
        img.src = frameName(i);
      });
    }
  }
  
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
}

// === SCROLL ANIMATION LOOP ===
let currentFrame = 0;
let targetFrame  = 0;

window.addEventListener('scroll', () => {
  if (!isReady) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress  = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  targetFrame = progress * (TOTAL_FRAMES - 1);
}, { passive: true });

function drawFrame(idx) {
  const img = frames[Math.max(0, Math.min(Math.round(idx), TOTAL_FRAMES - 1))];
  if (!img || !img.complete || img.naturalWidth === 0) return;
  
  // CRITICAL RULE: Use window.innerWidth/innerHeight directly because ctx.setTransform handles scaling!
  // DO NOT divide canvas.width by devicePixelRatio!
  const W = window.innerWidth;
  const H = window.innerHeight;
  
  // Cover-fit logic (matches background-size: cover)
  const r  = Math.max(W / img.naturalWidth, H / img.naturalHeight);
  const iw = img.naturalWidth * r;
  const ih = img.naturalHeight * r;
  const x  = (W - iw) / 2;
  const y  = (H - ih) / 2;
  
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(img, x, y, iw, ih);
  
  // Radial romantic dark Vignette overlay
  const vig = ctx.createRadialGradient(W/2, H/2, H*0.15, W/2, H/2, H*0.88);
  vig.addColorStop(0, 'rgba(7, 4, 8, 0.08)');
  vig.addColorStop(1, 'rgba(7, 4, 8, 0.82)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
  
  // Bottom gradient shadow for readable footer & section endings
  const bot = ctx.createLinearGradient(0, H*0.65, 0, H);
  bot.addColorStop(0, 'rgba(7, 4, 8, 0)');
  bot.addColorStop(1, 'rgba(7, 4, 8, 0.90)');
  ctx.fillStyle = bot;
  ctx.fillRect(0, H*0.65, W, H*0.35);
}

function startAnim() {
  function loop() {
    requestAnimationFrame(loop);
    currentFrame += (targetFrame - currentFrame) * LERP;
    if (isReady) {
      drawFrame(currentFrame);
      updateParticles();
    }
  }
  loop();
}

// === INTERSECTION OBSERVER FOR SECTION ACTIVATION ===
document.addEventListener('DOMContentLoaded', () => {
  resize();
  
  const pages    = Array.from(document.querySelectorAll('.page'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  
  if (pages.length > 0) {
    pages[0].classList.add('is-active');
  }
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = pages.indexOf(entry.target);
        pages.forEach((p, i) => p.classList.toggle('is-active', i === idx));
        navLinks.forEach((l, i) => l.classList.toggle('active', i === idx));
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });
  
  pages.forEach(p => observer.observe(p));
  
  // Mobile Drawer toggles
  const burgerBtn = document.getElementById('burger-btn');
  const navDrawer = document.getElementById('nav-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  
  if (burgerBtn && navDrawer) {
    burgerBtn.addEventListener('click', () => navDrawer.classList.add('active'));
  }
  if (drawerClose && navDrawer) {
    drawerClose.addEventListener('click', () => navDrawer.classList.remove('active'));
  }
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navDrawer) navDrawer.classList.remove('active');
    });
  });
  
  // Form submission handler simulation
  const form = document.getElementById('order-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Ð‘Ð»Ð°Ð³Ð¾Ð´Ð°Ñ€Ð¸Ð¼ Ð·Ð° Ð·Ð°ÐºÐ°Ð·! Ð’Ð°Ñˆ Ð¿ÐµÑ€ÑÐ¾Ð½Ð°Ð»ÑŒÐ½Ñ‹Ð¹ Ñ„Ð»Ð¾Ñ€Ð¸ÑÑ‚ ÑÐ²ÑÐ·Ð°Ð»ÑÑ Ñ Ð’Ð°Ð¼Ð¸ Ð¸Ð»Ð¸ Ð½Ð°Ð±ÐµÑ€ÐµÑ‚ Ð² Ñ‚ÐµÑ‡ÐµÐ½Ð¸Ðµ 5 Ð¼Ð¸Ð½ÑƒÑ‚.');
      form.reset();
    });
  }
  
  // Initiate frame sequence load
  loadAll();
});


