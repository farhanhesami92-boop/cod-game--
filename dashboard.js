const storageKey = 'codegame-prototype-v1';
let state = { completed: [], project: '', user: '', email: '' };
try { state = { ...state, ...JSON.parse(localStorage.getItem(storageKey) || '{}') }; } catch {}
if (!Array.isArray(state.completed)) state.completed = [];
if (!state.user) window.location.replace('index.html');

const lessons = [
  { icon: '✧', title: 'ایده بازی‌ات رو پیدا کن', category: 'مرحله ۰۱ · ایده‌پردازی', description: 'از یک ایده ساده شروع کن و مشخص کن بازیکن قراره چه کاری انجام بده.', exercise: 'یک شخصیت، یک هدف و یک مانع انتخاب کن. ایده‌ات را در یک جمله بنویس.', color: 'lavender' },
  { icon: '◈', title: 'دنیای بازیت رو طراحی کن', category: 'مرحله ۰۲ · طراحی بازی', description: 'قوانین، شخصیت و فضای بازی‌ات را در ابعادی کوچک طراحی کن.', exercise: 'روی کاغذ یک مرحله بکش و سه قانون اصلی بازی را بنویس.', color: 'peach' },
  { icon: '&lt;/&gt;', title: 'با کدنویسی آشنا شو', category: 'مرحله ۰۳ · مبانی کدنویسی', description: 'با متغیر، شرط و رویداد آشنا شو و کاربردشان را در بازی ببین.', exercise: 'تصور کن بازیکن یک سکه برمی‌دارد. بنویس امتیاز چه تغییری می‌کند و چه زمانی بازی تمام می‌شود.', color: 'blue' },
  { icon: '▷', title: 'اولین بازیت رو بساز', category: 'مرحله ۰۴ · ساخت پروژه', description: 'یک نمونه کوچک بساز و حرکت، هدف و چالش را به آن اضافه کن.', exercise: 'یک مرحله ساده شامل شخصیت قابل حرکت، یک مانع و یک هدف بساز.', color: 'mint' },
  { icon: '⚑', title: 'تست کن و نشونش بده', category: 'مرحله ۰۵ · ارائه بازی', description: 'بازی را آزمایش کن، بازخورد بگیر و نسخه قابل‌ارائه آماده کن.', exercise: 'از یک نفر بخواه بازی را امتحان کند و یک مشکل و یک پیشنهاد او را یادداشت کن.', color: 'pink' }
];
const ideas = [
  'یک ربات کوچک باتری‌های گمشده‌اش را در یک سفینه پیدا می‌کند.', 'یک گربه از روی پشت‌بام‌ها می‌پرد و ماهی‌ها را جمع می‌کند.', 'یک باغبان از گیاهانش در برابر حشرات بازیگوش محافظت می‌کند.', 'یک فضانورد با حل معما راه خانه را پیدا می‌کند.', 'یک جوجه از جاده‌های شلوغ عبور می‌کند تا به لانه‌اش برسد.', 'یک غواص سکه‌های زیر دریا را جمع می‌کند و از ماهی‌ها دور می‌ماند.', 'یک پستچی نامه‌ها را قبل از تمام شدن زمان به خانه‌ها می‌رساند.', 'یک جادوگر برای باز کردن در قلعه، معجون‌های رنگی را به ترتیب می‌چیند.', 'یک خرگوش در هزارتو هویج جمع می‌کند و راه خروج را پیدا می‌کند.', 'یک سفینه از میان شهاب‌سنگ‌ها عبور می‌کند و سوخت جمع می‌کند.', 'یک آشپز سفارش‌های ساده را پیش از پایان زمان آماده می‌کند.', 'یک قورباغه روی برگ‌ها می‌پرد تا از رودخانه عبور کند.', 'یک کارآگاه با پیدا کردن سرنخ‌ها، کلید گمشده را کشف می‌کند.', 'یک شوالیه با پیدا کردن کلیدها از سه اتاق قلعه خارج می‌شود.', 'یک پرنده از بین شاخه‌ها پرواز می‌کند و ستاره جمع می‌کند.', 'یک ربات جعبه‌ها را هل می‌دهد تا مسیر خروج باز شود.', 'یک آتش‌نشان قبل از تمام شدن آب، آتش‌های کوچک را خاموش می‌کند.', 'یک سنجاب بلوط‌ها را جمع می‌کند و از گودال‌ها می‌پرد.', 'یک کاوشگر با روشن کردن مشعل‌ها مسیر غار تاریک را پیدا می‌کند.', 'یک ماشین کوچک از مانع‌ها دور می‌شود و بسته‌ها را به مقصد می‌رساند.', 'یک ماهی کوچک حباب جمع می‌کند و از ماهی‌های بزرگ فرار می‌کند.', 'یک جادوآموز کارت‌های هم‌شکل را پیدا می‌کند تا طلسم را بشکند.', 'یک فضانورد قطعات پراکنده را جمع می‌کند تا سفینه‌اش را تعمیر کند.', 'یک ربات در کارخانه قطعه‌های درست را روی نوار نقاله مرتب می‌کند.', 'یک لاک‌پشت با انتخاب مسیر امن، قبل از غروب به ساحل می‌رسد.', 'یک دزد دریایی با دنبال کردن نشانه‌ها گنج پنهان را پیدا می‌کند.', 'یک عکاس از حیوانات پنهان جنگل عکس می‌گیرد، بدون اینکه آن‌ها را بترساند.', 'یک پیام‌رسان با پریدن روی سکوها بسته‌ای را به بالای برج می‌رساند.', 'یک تعمیرکار با وصل کردن لوله‌ها آب را به باغ تشنه می‌رساند.', 'یک جادوگر جوان مواد لازم را جمع می‌کند تا یک اژدهای کوچک را درمان کند.'
];
const pageNames = { dashboard: 'داشبورد', learning: 'مسیر یادگیری', games: 'معرفی بازی', blog: 'وبلاگ', ideas: 'کارگاه ایده', project: 'پروژه من', premium: 'نسخه کامل' };
const number = value => new Intl.NumberFormat('fa-IR').format(value);
const lessonDialog = document.getElementById('lesson-dialog');
let selectedLesson = 0;
let remainingIdeas = [];

function saveState() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); return true; } catch { return false; }
}

function render() {
  document.getElementById('welcome-name').textContent = `سلام، ${state.user || 'بازی‌ساز'}!`;
  document.getElementById('account-name').textContent = state.user || 'بازی‌ساز';
  document.getElementById('account-avatar').textContent = state.user ? Array.from(state.user)[0] : 'ک';
  document.getElementById('dash-project').textContent = state.project || 'هنوز نامی ثبت نشده';
  const count = lessons.filter((_, index) => state.completed.includes(index)).length;
  const percent = Math.round(count / lessons.length * 100);
  document.getElementById('dash-progress').textContent = `${number(percent)}٪`;
  document.getElementById('learning-progress').textContent = `${number(percent)}٪`;
  document.getElementById('dash-progress-detail').textContent = `${number(count)} از ${number(lessons.length)} مرحله انجام شده`;
  document.getElementById('learning-detail').textContent = `${number(count)} از ${number(lessons.length)} مرحله انجام شده`;
  document.getElementById('dash-progress-fill').style.width = `${percent}%`;
  document.getElementById('learning-progress-fill').style.width = `${percent}%`;
  const steps = document.getElementById('dashboard-steps');
  steps.replaceChildren();
  lessons.forEach((lesson, index) => {
    const button = document.createElement('button');
    button.className = 'step-card';
    button.innerHTML = `<div class="step-top"><span class="step-icon ${lesson.color}">${lesson.icon}</span><span class="step-number">${number(index + 1).padStart(2, '۰')}</span></div><span class="step-category">${lesson.category}</span><h3>${lesson.title}</h3><p>${lesson.description}</p><div class="step-bottom"><span class="step-tag">${state.completed.includes(index) ? '✓ انجام‌شده' : 'مشاهده تمرین'}</span><span class="arrow">←</span></div>`;
    button.addEventListener('click', () => openLesson(index));
    steps.appendChild(button);
  });
}

function showPage() {
  const page = location.hash.slice(1) || 'dashboard';
  const active = Object.hasOwn(pageNames, page) ? page : 'dashboard';
  document.querySelectorAll('[data-view]').forEach(section => { section.hidden = section.dataset.view !== active; });
  document.querySelectorAll('[data-page]').forEach(link => {
    const selected = link.dataset.page === active;
    link.setAttribute('aria-label', pageNames[link.dataset.page]);
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });
  document.getElementById('page-name').textContent = pageNames[active];
  document.title = `${pageNames[active]} | کد گیم`;
  window.scrollTo(0, 0);
}

function openLesson(index) {
  selectedLesson = index;
  const lesson = lessons[index];
  document.getElementById('dialog-kicker').textContent = lesson.category;
  document.getElementById('dialog-title').textContent = lesson.title;
  document.getElementById('dialog-description').textContent = lesson.description;
  document.getElementById('dialog-exercise').textContent = lesson.exercise;
  document.getElementById('complete-step').textContent = state.completed.includes(index) ? 'علامت‌گذاری به عنوان انجام‌نشده' : 'انجام دادم ✓';
  lessonDialog.showModal();
}

document.getElementById('close-dialog').addEventListener('click', () => lessonDialog.close());
document.getElementById('cancel-dialog').addEventListener('click', () => lessonDialog.close());
document.getElementById('complete-step').addEventListener('click', () => {
  const previous = state.completed;
  state.completed = previous.includes(selectedLesson) ? previous.filter(index => index !== selectedLesson) : [...previous, selectedLesson];
  if (!saveState()) { state.completed = previous; document.getElementById('dialog-exercise').textContent = 'ذخیره پیشرفت در این مرورگر ممکن نیست.'; return; }
  render(); lessonDialog.close();
});
document.getElementById('idea-button').addEventListener('click', () => {
  const result = document.getElementById('idea-result');
  if (!remainingIdeas.length) remainingIdeas = ideas.filter(idea => idea !== result.textContent);
  const index = Math.floor(Math.random() * remainingIdeas.length);
  result.textContent = remainingIdeas.splice(index, 1)[0];
});
document.getElementById('project-name').value = state.project || '';
document.getElementById('project-genre').value = state.genre || '';
document.getElementById('project-concept').value = state.concept || '';
document.getElementById('project-goal').value = state.goal || '';
document.getElementById('project-mechanic').value = state.mechanic || '';
function renderProjectPreview() {
  document.getElementById('project-preview-title').textContent = state.project || 'بازی بدون نام';
  document.getElementById('project-preview-concept').textContent = state.concept || 'ایده‌ات را بنویس تا دنیای بازی‌ات شکل بگیرد.';
}
renderProjectPreview();
document.getElementById('save-project').addEventListener('click', () => {
  const previous = { ...state };
  state.project = document.getElementById('project-name').value.trim();
  state.genre = document.getElementById('project-genre').value;
  state.concept = document.getElementById('project-concept').value.trim();
  state.goal = document.getElementById('project-goal').value.trim();
  state.mechanic = document.getElementById('project-mechanic').value.trim();
  if (!saveState()) { state = previous; document.getElementById('save-message').textContent = 'ذخیره روی این مرورگر ممکن نیست.'; return; }
  document.getElementById('save-message').textContent = 'شناسنامه پروژه ذخیره شد ✓';
  renderProjectPreview();
  render();
});
function transferIdea(idea, messageId) {
  if (!idea || idea === 'یک بازی کوچک، یک ایده بزرگ.' || idea === 'ایده‌ات اینجا نمایش داده می‌شه.') {
    document.getElementById(messageId).textContent = 'اول یک ایده بساز یا انتخاب کن.';
    return;
  }
  document.getElementById('project-concept').value = idea;
  document.getElementById(messageId).textContent = 'ایده به فرم پروژه منتقل شد؛ برای ذخیره، دکمه ذخیره شناسنامه پروژه را بزن.';
  location.hash = 'project';
  document.getElementById('save-message').textContent = 'ایده منتقل شد؛ برای نگهداری آن دکمه ذخیره را بزن.';
}
document.getElementById('use-idea').addEventListener('click', () => transferIdea(document.getElementById('idea-result').textContent, 'idea-message'));
document.getElementById('compose-idea').addEventListener('click', () => {
  const character = document.getElementById('idea-character').value.trim();
  const goal = document.getElementById('idea-goal').value.trim();
  const obstacle = document.getElementById('idea-obstacle').value.trim();
  if (!character || !goal || !obstacle) { document.getElementById('compose-message').textContent = 'هر سه بخش شخصیت، هدف و مانع را پر کن.'; return; }
  document.getElementById('composed-result').textContent = `${character} باید به هدف «${goal}» برسد، اما با «${obstacle}» روبه‌رو می‌شود.`;
  document.getElementById('compose-message').textContent = '';
});
document.getElementById('save-composed').addEventListener('click', () => transferIdea(document.getElementById('composed-result').textContent, 'compose-message'));
let activeFilter = 'all';
if (!Array.isArray(state.savedGames)) state.savedGames = [];
function renderGames() {
  const query = document.getElementById('game-search').value.trim().toLocaleLowerCase();
  let visible = 0;
  document.querySelectorAll('[data-game]').forEach(card => {
    const saved = state.savedGames.includes(card.dataset.game);
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'saved' ? saved : card.dataset.category === activeFilter);
    const matchesQuery = card.dataset.search.toLocaleLowerCase().includes(query);
    card.hidden = !(matchesFilter && matchesQuery);
    if (!card.hidden) visible++;
    const button = card.querySelector('[data-save-game]');
    button.setAttribute('aria-pressed', String(saved));
    button.textContent = saved ? 'نشان‌شده ★' : 'نشان کردن ☆';
  });
  document.getElementById('game-empty').hidden = visible > 0;
}
document.getElementById('game-search').addEventListener('input', renderGames);
document.getElementById('feature-open').addEventListener('click', () => {
  activeFilter = 'all';
  document.getElementById('game-search').value = '';
  document.querySelectorAll('[data-filter]').forEach(item => { const selected = item.dataset.filter === 'all'; item.classList.toggle('active', selected); item.setAttribute('aria-pressed', String(selected)); });
  renderGames();
  const details = document.getElementById('featured-game');
  details.open = true;
  details.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item => { const selected = item === button; item.classList.toggle('active', selected); item.setAttribute('aria-pressed', String(selected)); });
  renderGames();
}));
document.querySelectorAll('[data-save-game]').forEach(button => button.addEventListener('click', () => {
  const previous = state.savedGames;
  const game = button.dataset.saveGame;
  state.savedGames = previous.includes(game) ? previous.filter(item => item !== game) : [...previous, game];
  if (!saveState()) { state.savedGames = previous; button.textContent = 'ذخیره ممکن نیست'; return; }
  renderGames();
}));
renderGames();
document.getElementById('logout').addEventListener('click', () => {
  const previous = { user: state.user, email: state.email };
  state.user = ''; state.email = '';
  if (!saveState()) { Object.assign(state, previous); return; }
  window.location.href = 'index.html';
});
window.addEventListener('hashchange', showPage);
render();
showPage();
