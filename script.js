/**
 * Birthday Letter - 21 Messages for Your 21st
 * A digital keepsake. Edit the messages below to personalize.
 */

// ========== CARD CONTENT - Edit these messages easily ==========
const CARD_MESSAGES = [
  "Edooo, happy 21!!!!...21 is a big deal, huh?. I know this year is a big one. I truly wish good for you, and I hope it’s filled with joy and happiness.",
  "edaaaa, remember last year? I called you right at 12 a.m., and Shankar Mama was there too. I was your first birthday wish..",
  "I don’t know if you still wear the T-shirt I got you, but at least use it at home sometimes, okay?",
  "Bro, you’re growing day by day, man. Look at you — your face, your hands… you’ve become so chubby now. You look healthy and happy, and honestly, it’s kind of cute.",
  "Before you read further, just know that these messages aren’t in any order or pattern. They’re just random thoughts and memories that came to my mind while making this. Some might feel silly, some might feel random — that’s okay. This is just me, being honest.",
  "And this card has an audio with memories ,my Favourite Memory with you. you can listen to it if  you want .These are just the beautiful memories ",
  "I’m really grateful that I got to spend time with you. The years we shared meant a lot to me, and I’ll always be thankful for that part of my life.I'm glad we got to know each other. That hasn't changed.",
  "Just listen to this audio, okay? I don’t know if you’ll remember all these songs, but they reminded me of us.",
  "Nee mass da nitin,geathu da nee.......nee super theriyuma???? ",
  "mokka adikurena enna????? paravala adjust panniko ....idhu dha last message or whatever from me seriya???? knjm stupid ah dha iruku ......cuz un birthday ku un kooda iruka mudiyala la so ....idha gift ah vechiko .....seri feel lucky that unnakaga someone is doing things 😅🥳",
  "Yeah, I know you really like me. Not in a girlfriend way or anything — let’s not give it a label, okay? I know you cared for me, you loved me, and you still like me a lot. I know that. Thank you for the care and love you’ve given me. And you know what? You should be grateful to have had me in your life. I am special.You were my safe place, my comfort, and my favorite person all at once. oh to be loved by you would be a blessing and i am blessed ",
  "unnku un birthday ku enna venum???????",
  "Believe in yourself, even on days when things feel slow or confusing. You’re capable of more than you think. even when the world doesn't clap for you. I would love to come and say how proud I am of you thangame",
  "Stay positive, and please learn to express what you feel to the people who genuinely care about you. You don’t have to carry everything alone.",
  "You can come back to me anytime. Always remember that you have someone who truly loves you, loves you unconditionally, and will always be there for you — as a friend, or in whatever way you wish.",
  "To be honest, you are my inspiration. You are a really good person at heart. Maybe the situation got messed up, but that doesn’t change who you are. You are a really, really good person. I still respect you, and you are my inspiration, Nitin. You will always be my inspiration.",
  "I really wish you get everything you wished for. I want you to achieve all the things you’ve dreamed of. I believe you will get everything you want, and you’re going to be happy. Nee asai pattadhu ellame unnku kedaikum ,kandipah.I know that.Because you're a good man,a good son,a good friend,and a good person ......💯 ",
  "I know we had some bitter times, and that’s okay. We also shared a lot of happy moments together. Thank you for everything, and I truly wish you good luck and all the best for your future.No worries , you will be free now cuz vihashini will never ever disturb you again.",
  " Maybe in another life, it was you and me. Maybe in that life, we loved each other the right way.Even if I get to start over hundreds of times, I will always choose you. Even if I have to live ten thousand times, I hope I’ll still choose you. I’ll always choose you 🫀🌎♾️ ",
  "And once again, happiest birthday to my most favourite boy — my favourite person in this world. Happy, happy, happy birthday. I truly hope this year brings you joy, happiness, success, and good health. I hope you stay happy and at peace. You’re in my prayers. Once again, happiest birthday, Thangapaiyaaaa 💋 ",
  "I miss you. I miss us. Just don’t forget me. Just don’t forget us, okay? And I love you. Always and forever.For as long as I'm alive,you will always be loved by me.Happy birthday love ♥️ ",
];

// Optional: Add image paths for specific cards (1-21). Leave empty string for no image.
const CARD_IMAGES = [
  "", "", "images/card3.png", "", "", "", "", "", "images/card9.png", "",
  "", "", "", "", "", "", "", "images/card18.png", "", "", "",
];

// Optional: Add audio paths for specific cards (1-21). One card can have image OR audio (or neither).
const CARD_AUDIO = [
  "audio/Veerakeralam 21.m4a", "audio/Veerakeralam 22.m4a", "", "audio/Veerakeralam 23.m4a", "audio/Veerakeralam 24.m4a", "audio/Veerakeralam 20.m4a", "audio/Veerakeralam 25.m4a", "audio/Veerakeralam 26.m4a", "", "", "",
  "audio/New Recording 15.m4a", "audio/New Recording 16.m4a", "", "", "", "", "", "", "", "", "",
];

// ========== DOM Elements ==========
const landing = document.getElementById('landing');
const scrollView = document.getElementById('scroll-view');
const openBtn = document.getElementById('open-btn');
const cardsGrid = document.getElementById('cards-grid');
const musicToggle = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
const cardOverlay = document.getElementById('card-overlay');
const expandedCard = document.getElementById('expanded-card');
const expandedCardMessage = document.getElementById('expanded-card-message');
const expandedCardMedia = document.getElementById('expanded-card-media');
const closeExpandedBtn = document.getElementById('close-expanded-btn');
const overlayBackdrop = document.getElementById('overlay-backdrop');

const BGM_VOLUME_NORMAL = 1;
const BGM_VOLUME_DUCKED = 0.15;
const CARD_8_INDEX = 7;

let bgmWasPausedForCard = false;

// ========== Initialize Cards (grid: number only; content opens in expanded view) ==========
function initCards() {
  cardsGrid.innerHTML = '';
  
  CARD_MESSAGES.forEach((message, index) => {
    const num = index + 1;
    const card = document.createElement('div');
    card.className = 'birthday-card';
    card.dataset.cardIndex = index;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Card ${num}. Click to open.`);
    card.innerHTML = `
      <div class="card-front">
        <span class="card-number">${num}</span>
      </div>
    `;
    cardsGrid.appendChild(card);
  });
}

// ========== Burst effect: hearts, balloons, candles ==========
const BURST_TYPES = [
  { char: '♥', className: 'burst-heart' },
  { char: '🎈', className: 'burst-balloon' },
  { char: '🕯', className: 'burst-candle' },
  { char: '❤', className: 'burst-heart' },
  { char: '🎀', className: 'burst-bow' },
];

function runBurstEffect() {
  const container = document.getElementById('burst-effect');
  if (!container) return;
  container.innerHTML = '';
  container.classList.add('active');
  container.setAttribute('aria-hidden', 'false');

  const count = 95;

  for (let i = 0; i < count; i++) {
    const type = BURST_TYPES[i % BURST_TYPES.length];
    const el = document.createElement('span');
    el.className = `burst-item ${type.className}`;
    el.textContent = type.char;
    el.ariaHidden = 'true';

    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const dist = 52 + Math.random() * 24;
    const offsetX = Math.cos(angle) * dist * (0.9 + Math.random() * 0.2);
    const offsetY = Math.sin(angle) * dist * (0.9 + Math.random() * 0.2);
    const duration = 1.6 + Math.random() * 0.4;
    const size = 0.5 + Math.random() * 0.9;

    el.style.setProperty('--burst-x', `${offsetX}vw`);
    el.style.setProperty('--burst-y', `${offsetY}vh`);
    el.style.setProperty('--burst-delay', '0s');
    el.style.setProperty('--burst-duration', `${duration}s`);
    el.style.setProperty('--burst-size', size);
    container.appendChild(el);
  }
  /* Burst stays on screen; no cleanup */
}

// ========== Open Letter (Landing → Scroll) ==========
function openLetter() {
  landing.classList.add('opening');
  runBurstEffect();

  setTimeout(() => {
    landing.classList.remove('active');
    landing.classList.remove('opening');
    scrollView.classList.add('active');
    document.body.classList.add('letter-open');
    bgMusic.play().catch(() => {});
    musicToggle.classList.add('playing');
    musicToggle.title = 'Music on';
  }, 1800);
}

// ========== Expanded card: open (3D flip + expand) ==========
function openExpandedCard(index) {
  const i = Number(index);
  if (i < 0 || i >= CARD_MESSAGES.length) return;
  
  const message = CARD_MESSAGES[i];
  const imageSrc = (CARD_IMAGES[i] || '').trim();
  const audioSrc = (CARD_AUDIO[i] || '').trim();
  
  expandedCardMessage.textContent = message;
  expandedCard.querySelector('.expanded-card-title').textContent = `Message ${i + 1}`;
  
  // Media: image OR audio (one or both; you can show both if you prefer)
  expandedCardMedia.innerHTML = '';
  if (imageSrc) {
    const img = document.createElement('img');
    img.src = imageSrc;
    img.alt = '';
    img.className = 'expanded-card-image';
    expandedCardMedia.appendChild(img);
  }
  if (audioSrc) {
    const audio = document.createElement('audio');
    audio.controls = true;
    audio.className = 'expanded-card-audio';
    audio.preload = 'metadata';
    audio.volume = 1;
    const source = document.createElement('source');
    source.src = audioSrc;
    source.type = audioSrc.toLowerCase().endsWith('.m4a') ? 'audio/mp4' : 'audio/mpeg';
    audio.appendChild(source);
    expandedCardMedia.appendChild(audio);
    if (i === CARD_8_INDEX) {
      bgmWasPausedForCard = !bgMusic.paused;
      bgMusic.pause();
      audio.addEventListener('pause', () => { if (bgmWasPausedForCard) bgMusic.play().catch(() => {}); });
      audio.addEventListener('ended', () => { if (bgmWasPausedForCard) bgMusic.play().catch(() => {}); });
    } else {
      bgMusic.volume = BGM_VOLUME_DUCKED;
      audio.addEventListener('play', () => { bgMusic.volume = BGM_VOLUME_DUCKED; });
      audio.addEventListener('pause', () => { bgMusic.volume = BGM_VOLUME_NORMAL; });
      audio.addEventListener('ended', () => { bgMusic.volume = BGM_VOLUME_NORMAL; });
    }
  } else {
    bgMusic.volume = BGM_VOLUME_NORMAL;
  }

  cardOverlay.setAttribute('aria-hidden', 'false');
  cardOverlay.classList.add('active');
  document.body.classList.add('expanded-open');
  
  // Trigger 3D flip-in after overlay is visible
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      expandedCard.classList.add('open');
    });
  });
  
  closeExpandedBtn.focus();
}

// ========== Expanded card: close (flip back, return to grid) ==========
function closeExpandedCard() {
  expandedCard.classList.remove('open');
  expandedCard.classList.add('closing');
  
  const duration = 500; // match CSS transition
  bgMusic.volume = BGM_VOLUME_NORMAL;
  if (bgmWasPausedForCard) {
    bgMusic.play().catch(() => {});
    bgmWasPausedForCard = false;
  }
  setTimeout(() => {
    expandedCard.classList.remove('closing');
    cardOverlay.classList.remove('active');
    document.body.classList.remove('expanded-open');
    cardOverlay.setAttribute('aria-hidden', 'true');
    expandedCardMedia.innerHTML = '';
  }, duration);
}

function handleCardClick(card) {
  const index = card.dataset.cardIndex;
  if (index === undefined) return;
  openExpandedCard(index);
}

// Keyboard support for cards
function handleCardKeydown(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    e.target.closest('.birthday-card')?.click();
  }
}

// ========== Music Toggle ==========
function toggleMusic() {
  if (bgMusic.paused) {
    bgMusic.play().catch(() => {
      console.log('Audio could not play - user interaction may be required');
    });
    musicToggle.classList.add('playing');
    musicToggle.title = 'Music on';
  } else {
    bgMusic.pause();
    musicToggle.classList.remove('playing');
    musicToggle.title = 'Music off';
  }
}

// ========== Scroll-based unroll effect ==========
let ticking = false;
function updateScrollEffect() {
  const scrollContent = document.querySelector('.scroll-content');
  const rollTop = document.querySelector('.scroll-roll-top');
  const rollBottom = document.querySelector('.scroll-roll-bottom');
  
  if (!scrollContent || !rollTop || !rollBottom) return;
  
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = scrollHeight > 0 ? (window.scrollY / scrollHeight) : 0;
  
  // Roll elements shrink as user scrolls (simulates unrolling)
  rollTop.style.transform = `scaleY(${Math.max(0, 1 - scrollPercent * 1.2)})`;
  rollBottom.style.transform = `rotate(180deg) scaleY(${Math.max(0, 1 - (1 - scrollPercent) * 1.2)})`;
  
  ticking = false;
}

function onScroll() {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateScrollEffect();
      ticking = true;
    });
  }
}

// ========== Event Listeners ==========
openBtn.addEventListener('click', openLetter);

cardsGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.birthday-card');
  if (card) {
    handleCardClick(card);
  }
});

cardsGrid.addEventListener('keydown', (e) => {
  if (e.target.closest('.birthday-card')) {
    handleCardKeydown(e);
  }
});

musicToggle.addEventListener('click', toggleMusic);

closeExpandedBtn.addEventListener('click', closeExpandedCard);
overlayBackdrop.addEventListener('click', closeExpandedCard);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && cardOverlay.classList.contains('active')) {
    closeExpandedCard();
  }
});

window.addEventListener('scroll', onScroll, { passive: true });

// ========== Initialize ==========
initCards();
