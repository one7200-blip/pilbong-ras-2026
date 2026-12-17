'use strict';

// Each category keeps its own route so its content can be added independently.
const categories = {
  direction: { number: '01', title: '함께 그리는 방향', icon: 'direction', accent: '#ec9b23', soft: '#fff0d2', deep: '#a46413' },
  practice: { number: '02', title: '필봉에서 펼치는 실천', icon: 'practice', accent: '#ed7463', soft: '#fff0eb', deep: '#b94f42' },
  record: { number: '03', title: '하루하루 쌓이는 기록', icon: 'record', accent: '#35a1c4', soft: '#e9f6fa', deep: '#25778f' },
  growth: { number: '04', title: '아이들에게서 발견하는 성장', icon: 'growth', accent: '#56a46c', soft: '#eaf5e8', deep: '#397e4b' },


};

const intro = document.querySelector('#intro-screen');
const home = document.querySelector('#home-screen');
const power = document.querySelector('#power-button');
const status = document.querySelector('#entry-status');
const dialog = document.querySelector('#category-dialog');
const homeTitle = document.querySelector('#home-title');
let bootTimer;
let booting = false;
let activeCategory = null;
let previousScreen = null;
let entryAudio;
let entrySoundId = 0;
const entryNotes = new Set();

function stopEntrySound() {
  entrySoundId++;
  entryNotes.forEach(oscillator => { try { oscillator.stop(); } catch {} });
  entryNotes.clear();
}

async function playEntrySound(reducedMotion) {
  stopEntrySound();
  const soundId = entrySoundId;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    entryAudio ||= new AudioContextClass();
    if (entryAudio.state === 'suspended') await entryAudio.resume();
    if (soundId !== entrySoundId || !booting || document.hidden) return;
    const start = entryAudio.currentTime;
    // Match R, A and S lighting at 0, 450 and 900 milliseconds.
    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      const at = start + (reducedMotion ? 0 : index * 0.45);
      const duration = reducedMotion ? 0.12 : 0.32;
      const oscillator = entryAudio.createOscillator();
      const gain = entryAudio.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, at);
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(reducedMotion ? 0.14 : 0.44, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, at + duration);
      oscillator.connect(gain);
      gain.connect(entryAudio.destination);
      entryNotes.add(oscillator);
      oscillator.onended = () => { entryNotes.delete(oscillator); oscillator.disconnect(); gain.disconnect(); };
      oscillator.start(at);
      oscillator.stop(at + duration + 0.02);
    });
  } catch { /* Sound is optional; entry remains available if audio is blocked. */ }
}
document.addEventListener('visibilitychange', () => { if (document.hidden) stopEntrySound(); });

function resetPower() {
  clearTimeout(bootTimer);
  stopEntrySound();
  booting = false;
  intro.classList.remove('booting');
  power.disabled = false;
  power.removeAttribute('aria-busy');
  document.querySelector('#phone-state').textContent = '폰 ON';
  document.querySelector('#ras-state').textContent = 'RAS 꺼짐';
  status.innerHTML = '<svg aria-hidden="true"><use href="#icon-spark"/></svg> 터치해서 RAS를 켜 보세요!';
}

function focusAfterRoute(element) {
  requestAnimationFrame(() => element?.focus({ preventScroll: true }));
}

function renderRoute() {
  const route = location.hash.slice(1);
  growthScreen.hidden = true;
  if (route === 'growth' || route.startsWith('growth/events')) {
    if (dialog.open) dialog.close();
    resetPower(); intro.hidden=true; home.hidden=true; activeCategory=null;
    [directionScreen,practiceScreen,recordScreen].forEach(screen=>{screen.querySelectorAll('dialog[open]').forEach(d=>d.close());screen.querySelectorAll('video').forEach(v=>v.pause());screen.hidden=true;});
    previousScreen='growth'; document.body.dataset.screen='growth';
    renderGrowth(); return;
  }


  directionScreen.querySelector('dialog[open]')?.close();
  directionScreen.hidden = true;
  practiceScreen.querySelectorAll('video').forEach(video => video.pause());
  practiceScreen.hidden = true;
  recordScreen.hidden = true;
  if (route === 'record') {
    if (dialog.open) dialog.close();
    resetPower();
    intro.hidden = true;
    home.hidden = true;
    activeCategory = null;
    previousScreen = 'record';
    document.body.dataset.screen = 'record';
    renderRecord();
    return;
  }
  if (route === 'practice' || route.startsWith('practice/')) {
    if (dialog.open) dialog.close();
    resetPower();
    intro.hidden = true;
    home.hidden = true;
    activeCategory = null;
    previousScreen = 'practice';
    document.body.dataset.screen = 'practice';
    renderPractice(route);
    return;
  }
  if (route === 'direction' || route.startsWith('direction/')) {
    if (dialog.open) dialog.close();
    resetPower();
    intro.hidden = true;
    home.hidden = true;
    activeCategory = null;
    previousScreen = 'direction';
    document.body.dataset.screen = 'direction';
    renderDirection(route);
    return;
  }
  const isIntro = !route || route === 'intro';
  const lastCategory = activeCategory;
  activeCategory = categories[route] ? route : null;

  if (isIntro) {
    if (dialog.open) dialog.close();
    resetPower();
    intro.hidden = false;
    home.hidden = true;
    document.body.dataset.screen = 'intro';
    document.title = '2026 경기도교육청 RAS 우수 실천학교 성과 공유회';
    if (previousScreen) focusAfterRoute(power);
    window.scrollTo(0, 0);
    previousScreen = 'intro';
    return;
  }

  intro.hidden = true;
  home.hidden = false;
  document.body.dataset.screen = 'home';
  document.title = '2026 경기도교육청 RAS 우수 실천학교 성과 공유회';
  if (previousScreen !== 'home') {
    window.scrollTo(0, 0);
    focusAfterRoute(homeTitle);
  }
  previousScreen = 'home';

  if (activeCategory) {
    const category = categories[activeCategory];
    document.querySelector('#dialog-number').textContent = category.number;
    document.querySelector('#dialog-title').textContent = category.title;
    document.querySelector('#dialog-icon').setAttribute('href', `#icon-${category.icon}`);
    for (const color of ['accent', 'soft', 'deep']) dialog.style.setProperty(`--${color}`, category[color]);
    if (!dialog.open) dialog.showModal();
    document.title = `${category.title} · 필봉초 RAS`;
    focusAfterRoute(document.querySelector('#dialog-close'));
  } else if (dialog.open) {
    dialog.close();
    if (lastCategory) focusAfterRoute(document.querySelector(`.category-card[href="#${lastCategory}"]`));
  }
}

power.addEventListener('click', () => {
  if (booting) return;
  booting = true;
  power.disabled = true;
  power.setAttribute('aria-busy', 'true');
  intro.classList.add('booting');
  document.querySelector('#phone-state').textContent = '폰 OFF';
  document.querySelector('#ras-state').textContent = 'RAS 켜짐';
  status.innerHTML = '<svg aria-hidden="true"><use href="#icon-spark"/></svg> 우리의 배움이 켜졌어요!';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  void playEntrySound(reducedMotion);
  bootTimer = setTimeout(() => { location.hash = 'stories'; }, reducedMotion ? 160 : 1800);
});

document.querySelector('#restart-button').addEventListener('click', () => { location.hash = ''; });
function returnToMain() {
  history.replaceState(null, '', `${location.pathname}${location.search}#stories`);
  renderRoute();
}
document.querySelector('#dialog-close').addEventListener('click', returnToMain);
document.querySelector('#dialog-back').addEventListener('click', returnToMain);
dialog.addEventListener('cancel', (event) => { event.preventDefault(); returnToMain(); });
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) returnToMain();
});
window.addEventListener('hashchange', renderRoute);
renderRoute();
