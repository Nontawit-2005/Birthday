/* =========================================================
   ✏️  EDIT ME — everything personal lives right here
========================================================= */
const CONFIG = {
  password: "ourlove",              // secret password for the gate
  startDate: "2023-02-14",          // the day you count from (YYYY-MM-DD)
  partnerName: "You",                // used nowhere yet, handy if you add more copy later

  letterLines: [
    "Thank you for coming into my life.",
    "You make every ordinary day feel special.",
    "I'm grateful for every laugh, every hug, and every memory we've shared.",
    "I can't wait to make thousands more memories with you.",
    "I love you. Always. 💙"
  ],

  // Add your own photos to assets/images/ and list them here.
  // Placeholder gradients are used until you do.
  gallery: [
    { src: "assets/images/memory-01.jpg", caption: "The day it all started" },
    { src: "assets/images/memory-02.jpg", caption: "That trip we almost missed" },
    { src: "assets/images/memory-03.jpg", caption: "Rainy afternoon, no complaints" },
    { src: "assets/images/memory-04.jpg", caption: "Your favorite silly face" },
    { src: "assets/images/memory-05.jpg", caption: "Best birthday yet" },
    { src: "assets/images/memory-06.jpg", caption: "Us, doing nothing special" },
    { src: "assets/images/memory-07.jpg", caption: "First snow together" },
    { src: "assets/images/memory-08.jpg", caption: "The picnic that got rained out" },
    { src: "assets/images/memory-09.jpg", caption: "Late night talks" },
    { src: "assets/images/memory-10.jpg", caption: "Right where we are now" }
  ],

  timeline: [
    { icon: "💙", date: "The Beginning", title: "The Day We Met", text: "Somehow, from a thousand ordinary days, this became the one I remember." },
    { icon: "☕", date: "Not long after", title: "Our First Date", text: "I was nervous. You laughed at my joke anyway." },
    { icon: "🎂", date: "Every year since", title: "Your Birthday", text: "The one day a year I get to spoil you a little extra." },
    { icon: "🎄", date: "That December", title: "Our First Christmas", text: "New traditions, made up as we went." },
    { icon: "🌸", date: "Somewhere we won't forget", title: "Our Favorite Trip", text: "Still the best map pin either of us has ever dropped." },
    { icon: "💌", date: "Today", title: "This Anniversary", text: "Another year chosen, on purpose, together." }
  ]
};

/* =========================================================
   AMBIENT BACKGROUND — stars + floating hearts
========================================================= */
function buildAmbientBackground(){
  const starsEl = document.getElementById('stars');
  for(let i=0;i<40;i++){
    const s = document.createElement('div');
    s.className = 'star';
    s.style.left = Math.random()*100+'%';
    s.style.top = Math.random()*100+'%';
    s.style.animationDelay = (Math.random()*3.5)+'s';
    starsEl.appendChild(s);
  }
  const heartsEl = document.getElementById('heartsField');
  for(let i=0;i<16;i++){
    const h = document.createElement('span');
    h.className = 'bg-heart';
    h.textContent = '💙';
    h.style.left = Math.random()*100+'%';
    h.style.fontSize = (10+Math.random()*14)+'px';
    h.style.animationDuration = (14+Math.random()*14)+'s';
    h.style.animationDelay = (Math.random()*14)+'s';
    heartsEl.appendChild(h);
  }
}

/* =========================================================
   GIFT SCREEN → PASSWORD SCREEN
========================================================= */
function initGiftScreen(){
  const giftScreen = document.getElementById('giftScreen');
  const passwordScreen = document.getElementById('passwordScreen');
  const giftBox = document.getElementById('giftBox');

  giftBox.addEventListener('click', () => {
    giftBox.classList.add('opening');
    giftBox.disabled = true;
    setTimeout(() => {
      giftScreen.classList.remove('active');
      passwordScreen.classList.add('active');
      document.getElementById('passwordInput').focus();
    }, 1000);
  });
}

/* =========================================================
   PASSWORD SCREEN → MAIN SITE
========================================================= */
function initPasswordScreen(){
  const form = document.getElementById('passwordForm');
  const input = document.getElementById('passwordInput');
  const error = document.getElementById('passwordError');
  const passwordScreen = document.getElementById('passwordScreen');
  const mainSite = document.getElementById('mainSite');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value.trim().toLowerCase();
    if(value === CONFIG.password.toLowerCase()){
      error.textContent = '';
      launchConfetti();
      setTimeout(() => {
        passwordScreen.classList.remove('active');
        mainSite.classList.add('visible');
        document.body.style.overflow = 'auto';
        attemptAutoplayMusic();
        initScrollReveal();
      }, 900);
    } else {
      error.textContent = "Oops... That's not our secret.";
      passwordScreen.classList.add('shake');
      if(navigator.vibrate) navigator.vibrate(120);
      setTimeout(() => passwordScreen.classList.remove('shake'), 500);
    }
  });
}

/* =========================================================
   BACKGROUND MUSIC
========================================================= */
function initMusic(){
  const btn = document.getElementById('musicToggle');
  const audio = document.getElementById('bgMusic');
  audio.volume = 0.2;

  btn.addEventListener('click', () => {
    if(audio.paused){
      audio.play().catch(() => {});
      btn.classList.add('playing');
      btn.querySelector('.music-icon').textContent = '🎵';
      btn.setAttribute('aria-label','Pause music');
    } else {
      audio.pause();
      btn.classList.remove('playing');
      btn.setAttribute('aria-label','Play music');
    }
  });
}

function attemptAutoplayMusic(){
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicToggle');
  audio.play().then(() => {
    btn.classList.add('playing');
  }).catch(() => {
    // autoplay blocked — button stays visible and ready to tap
    btn.classList.remove('playing');
  });
}

/* =========================================================
   TYPEWRITER LOVE LETTER
========================================================= */
function initTypewriter(){
  const el = document.getElementById('typewriterText');
  const lines = CONFIG.letterLines;
  let lineIndex = 0, charIndex = 0;
  let started = false;

  function typeNextChar(){
    if(lineIndex >= lines.length) return;
    const currentText = lines.slice(0, lineIndex).join('\n\n') + (lineIndex>0 ? '\n\n' : '');
    if(charIndex <= lines[lineIndex].length){
      el.textContent = currentText + lines[lineIndex].slice(0, charIndex);
      charIndex++;
      setTimeout(typeNextChar, 32);
    } else {
      lineIndex++; charIndex = 0;
      setTimeout(typeNextChar, 550);
    }
  }

  const letterSection = document.querySelector('.letter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting && !started){
        started = true;
        typeNextChar();
      }
    });
  }, { threshold: 0.4 });
  observer.observe(letterSection);
}

/* =========================================================
   RELATIONSHIP COUNTER
========================================================= */
function initCounter(){
  const dayEl = document.getElementById('dayCount');
  const yearEl = document.getElementById('yearCount');
  const monthEl = document.getElementById('monthCount');
  const dayOnlyEl = document.getElementById('dayOnlyCount');

  const start = new Date(CONFIG.startDate);
  const now = new Date();
  const totalDays = Math.max(0, Math.floor((now - start) / 86400000));

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  if(days < 0){ months--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if(months < 0){ years--; months += 12; }

  let animated = false;
  const counterSection = document.querySelector('.counter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting && !animated){
        animated = true;
        animateNumber(dayEl, totalDays, 1400);
        animateNumber(yearEl, years, 900);
        animateNumber(monthEl, months, 900);
        animateNumber(dayOnlyEl, days, 900);
      }
    });
  }, { threshold: 0.4 });
  observer.observe(counterSection);
}

function animateNumber(el, target, duration){
  const start = performance.now();
  function tick(now){
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if(progress < 1) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(tick);
}

/* =========================================================
   GALLERY + LIGHTBOX
========================================================= */
let galleryData = [];
let currentLightboxIndex = 0;

function initGallery(){
  galleryData = CONFIG.gallery;
  const grid = document.getElementById('galleryGrid');
  const palette = ['#A8D8FF','#DFF3FF','#9FD0F0','#C8E8FF','#B4DDF7'];

  galleryData.forEach((item, i) => {
    const cell = document.createElement('div');
    cell.className = 'gallery-item';
    cell.style.background = `linear-gradient(150deg, ${palette[i % palette.length]}, #ffffff)`;

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.caption;
    img.loading = 'lazy';
    img.onerror = () => { img.style.display = 'none'; };

    const cap = document.createElement('div');
    cap.className = 'gallery-cap';
    cap.textContent = item.caption;

    cell.appendChild(img);
    cell.appendChild(cap);
    cell.addEventListener('click', () => openLightbox(i));
    grid.appendChild(cell);
  });
}

function openLightbox(index){
  currentLightboxIndex = index;
  const lightbox = document.getElementById('lightbox');
  updateLightboxImage();
  lightbox.classList.add('show');
  lightbox.setAttribute('aria-hidden','false');
}

function updateLightboxImage(){
  const item = galleryData[currentLightboxIndex];
  document.getElementById('lightboxImg').src = item.src;
  document.getElementById('lightboxImg').alt = item.caption;
  document.getElementById('lightboxCaption').textContent = item.caption;
}

function initLightboxControls(){
  const lightbox = document.getElementById('lightbox');
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => {
    currentLightboxIndex = (currentLightboxIndex - 1 + galleryData.length) % galleryData.length;
    updateLightboxImage();
  });
  document.getElementById('lightboxNext').addEventListener('click', () => {
    currentLightboxIndex = (currentLightboxIndex + 1) % galleryData.length;
    updateLightboxImage();
  });
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if(!lightbox.classList.contains('show')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
    if(e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
  });
}

function closeLightbox(){
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('show');
  lightbox.setAttribute('aria-hidden','true');
}

/* =========================================================
   TIMELINE
========================================================= */
function initTimeline(){
  const track = document.getElementById('timelineTrack');
  CONFIG.timeline.forEach(item => {
    const el = document.createElement('div');
    el.className = 'timeline-item';
    el.setAttribute('data-icon', item.icon);
    el.innerHTML = `<time>${item.date}</time><h3>${item.title}</h3><p>${item.text}</p>`;
    track.appendChild(el);
  });

  const items = track.querySelectorAll('.timeline-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('in-view'); });
  }, { threshold: 0.3 });
  items.forEach(item => observer.observe(item));
}

/* =========================================================
   SCROLL REVEAL (generic sections)
========================================================= */
function initScrollReveal(){
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('in-view'); });
  }, { threshold: 0.15 });
  reveals.forEach(el => observer.observe(el));
}

/* =========================================================
   EASTER EGG
========================================================= */
function initEasterEgg(){
  const heart = document.getElementById('easterHeart');
  const popup = document.getElementById('easterPopup');
  let clicks = 0;

  heart.addEventListener('click', () => {
    clicks++;
    heart.style.transform = `scale(${1 + clicks*0.05})`;
    if(clicks >= 5){
      clicks = 0;
      heart.style.transform = '';
      popup.classList.add('show');
      popup.setAttribute('aria-hidden','false');
      launchConfetti();
      setTimeout(() => {
        popup.classList.remove('show');
        popup.setAttribute('aria-hidden','true');
      }, 2600);
    }
  });
}

/* =========================================================
   CONFETTI (canvas based, no dependencies)
========================================================= */
function launchConfetti(){
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';

  const colors = ['#A8D8FF','#DFF3FF','#6FB3E8','#FFFFFF'];
  const pieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.4,
    size: 5 + Math.random() * 6,
    speed: 2 + Math.random() * 3,
    drift: (Math.random() - 0.5) * 2,
    rotation: Math.random() * 360,
    spin: (Math.random() - 0.5) * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    isHeart: Math.random() > 0.7
  }));

  let frame = 0;
  const maxFrames = 150;

  function draw(){
    frame++;
    ctx.clearRect(0,0,canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speed;
      p.x += p.drift;
      p.rotation += p.spin;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI/180);
      ctx.fillStyle = p.color;
      if(p.isHeart){
        ctx.font = `${p.size*2}px serif`;
        ctx.fillText('💙', -p.size, p.size);
      } else {
        ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
      }
      ctx.restore();
    });
    if(frame < maxFrames){
      requestAnimationFrame(draw);
    } else {
      canvas.style.display = 'none';
    }
  }
  draw();
}

/* =========================================================
   INIT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  buildAmbientBackground();
  initGiftScreen();
  initPasswordScreen();
  initMusic();
  initTypewriter();
  initCounter();
  initGallery();
  initLightboxControls();
  initTimeline();
  initEasterEgg();
  document.body.style.overflow = 'hidden'; // locked until password is entered
});
