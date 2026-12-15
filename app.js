const lessons = [
  { icon: '✧', title: 'ایده بازی‌ات رو پیدا کن', category: 'مرحله ۰۱ · ایده‌پردازی', description: 'از یک ایده ساده شروع کن و مشخص کن بازیکن قراره چه کاری انجام بده.', exercise: 'یک شخصیت، یک هدف و یک مانع انتخاب کن. ایده‌ات را در یک جمله بنویس.', color: 'lavender', tag: 'شروع کن' },
  { icon: '◈', title: 'دنیای بازیت رو طراحی کن', category: 'مرحله ۰۲ · طراحی بازی', description: 'قوانین، شخصیت و فضای بازی‌ات را در ابعادی کوچک طراحی کن.', exercise: 'روی کاغذ یک مرحله بکش و سه قانون اصلی بازی را بنویس.', color: 'peach', tag: 'طراحی' },
  { icon: '</>', title: 'با کدنویسی آشنا شو', category: 'مرحله ۰۳ · مبانی کدنویسی', description: 'با متغیر، شرط و رویداد آشنا شو و کاربردشان را در بازی ببین.', exercise: 'تصور کن بازیکن یک سکه برمی‌دارد. بنویس امتیاز چه تغییری می‌کند و چه زمانی بازی تمام می‌شود.', color: 'blue', tag: 'کدنویسی' },
  { icon: '▷', title: 'اولین بازیت رو بساز', category: 'مرحله ۰۴ · ساخت پروژه', description: 'یک نمونه کوچک بساز و حرکت، هدف و چالش را به آن اضافه کن.', exercise: 'یک مرحله ساده شامل شخصیت قابل حرکت، یک مانع و یک هدف بساز.', color: 'mint', tag: 'پروژه' },
  { icon: '⚑', title: 'تست کن و نشونش بده', category: 'مرحله ۰۵ · ارائه بازی', description: 'بازی را آزمایش کن، بازخورد بگیر و نسخه قابل‌ارائه آماده کن.', exercise: 'از یک نفر بخواه بازی را امتحان کند و یک مشکل و یک پیشنهاد او را یادداشت کن.', color: 'pink', tag: 'ارائه' }
];

const ideas = [
  'یک ربات کوچک باتری‌های گمشده‌اش را در یک سفینه پیدا می‌کند.',
  'یک گربه از روی پشت‌بام‌ها می‌پرد و ماهی‌ها را جمع می‌کند.',
  'یک باغبان از گیاهانش در برابر حشرات بازیگوش محافظت می‌کند.',
  'یک فضانورد با حل معما راه خانه را پیدا می‌کند.',
  'یک جوجه از جاده‌های شلوغ عبور می‌کند تا به لانه‌اش برسد.',
  'یک غواص سکه‌های زیر دریا را جمع می‌کند و از ماهی‌ها دور می‌ماند.',
  'یک پستچی نامه‌ها را قبل از تمام شدن زمان به خانه‌ها می‌رساند.',
  'یک جادوگر برای باز کردن در قلعه، معجون‌های رنگی را به ترتیب می‌چیند.',
  'یک خرگوش در هزارتو هویج جمع می‌کند و راه خروج را پیدا می‌کند.',
  'یک سفینه از میان شهاب‌سنگ‌ها عبور می‌کند و سوخت جمع می‌کند.',
  'یک آشپز سفارش‌های ساده را پیش از پایان زمان آماده می‌کند.',
  'یک قورباغه روی برگ‌ها می‌پرد تا از رودخانه عبور کند.',
  'یک کارآگاه با پیدا کردن سرنخ‌ها، کلید گمشده را کشف می‌کند.',
  'یک شوالیه با پیدا کردن کلیدها از سه اتاق قلعه خارج می‌شود.',
  'یک پرنده از بین شاخه‌ها پرواز می‌کند و ستاره جمع می‌کند.',
  'یک ربات جعبه‌ها را هل می‌دهد تا مسیر خروج باز شود.',
  'یک آتش‌نشان قبل از تمام شدن آب، آتش‌های کوچک را خاموش می‌کند.',
  'یک سنجاب بلوط‌ها را جمع می‌کند و از گودال‌ها می‌پرد.',
  'یک کاوشگر با روشن کردن مشعل‌ها مسیر غار تاریک را پیدا می‌کند.',
  'یک ماشین کوچک از مانع‌ها دور می‌شود و بسته‌ها را به مقصد می‌رساند.',
  'یک ماهی کوچک حباب جمع می‌کند و از ماهی‌های بزرگ فرار می‌کند.',
  'یک جادوآموز کارت‌های هم‌شکل را پیدا می‌کند تا طلسم را بشکند.',
  'یک فضانورد قطعات پراکنده را جمع می‌کند تا سفینه‌اش را تعمیر کند.',
  'یک ربات در کارخانه قطعه‌های درست را روی نوار نقاله مرتب می‌کند.',
  'یک لاک‌پشت با انتخاب مسیر امن، قبل از غروب به ساحل می‌رسد.',
  'یک دزد دریایی با دنبال کردن نشانه‌ها گنج پنهان را پیدا می‌کند.',
  'یک عکاس از حیوانات پنهان جنگل عکس می‌گیرد، بدون اینکه آن‌ها را بترساند.',
  'یک پیام‌رسان با پریدن روی سکوها بسته‌ای را به بالای برج می‌رساند.',
  'یک تعمیرکار با وصل کردن لوله‌ها آب را به باغ تشنه می‌رساند.',
  'یک جادوگر جوان مواد لازم را جمع می‌کند تا یک اژدهای کوچک را درمان کند.'
];
let remainingIdeas = [];
const storageKey = 'codegame-prototype-v1';
let state = { completed: [], project: '', user: '', email: '' };
try { state = { ...state, ...JSON.parse(localStorage.getItem(storageKey) || '{}') }; } catch {}
if (!Array.isArray(state.completed)) state.completed = [];
let selectedLesson = 0;
const steps = document.getElementById('steps');
const dialog = document.getElementById('lesson-dialog');
const loginDialog = document.getElementById('login-dialog');
const persianNumber = value => new Intl.NumberFormat('fa-IR').format(value);

function saveState() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); return true; } catch { return false; }
}

function render() {
  steps.replaceChildren();
  lessons.forEach((lesson, index) => {
    const done = state.completed.includes(index);
    const button = document.createElement('button');
    button.className = 'step-card';
    button.innerHTML = `<div class="step-top"><span class="step-icon ${lesson.color}">${lesson.icon}</span><span class="step-number">${persianNumber(index + 1).padStart(2, '۰')}</span></div><span class="step-category">${lesson.category}</span><h3>${lesson.title}</h3><p>${lesson.description}</p><div class="step-bottom"><span class="step-tag">${done ? '✓ انجام‌شده' : lesson.tag}</span><span class="arrow">←</span></div>`;
    button.addEventListener('click', () => openLesson(index));
    steps.appendChild(button);
  });
  const count = lessons.filter((_, index) => state.completed.includes(index)).length;
  const percent = Math.round(count / lessons.length * 100);
  document.getElementById('progress-text').textContent = `${persianNumber(percent)}٪`;
  document.getElementById('progress-detail').textContent = `${persianNumber(count)} از ${persianNumber(lessons.length)} مرحله انجام شده`;
  document.getElementById('progress-fill').style.width = `${percent}%`;
  document.querySelector('.greeting h2').textContent = state.user ? `سلام، ${state.user}!` : 'سلام، بازی‌ساز آینده!';
  document.querySelector('.sidebar-bottom strong').textContent = state.user || 'بازی‌ساز تازه‌کار';
  document.querySelector('.avatar').textContent = state.user ? Array.from(state.user)[0] : 'ک';
  document.getElementById('login-button').textContent = state.user ? 'حساب من' : 'ورود / ثبت‌نام';
  document.getElementById('logout-button').hidden = !state.user;
}

function openLesson(index) {
  selectedLesson = index;
  const lesson = lessons[index];
  document.getElementById('dialog-kicker').textContent = lesson.category;
  document.getElementById('dialog-title').textContent = lesson.title;
  document.getElementById('dialog-description').textContent = lesson.description;
  document.getElementById('dialog-box-title').textContent = 'تمرین این مرحله';
  document.getElementById('cancel-dialog').textContent = 'بعداً انجام می‌دم';
  document.getElementById('dialog-exercise').textContent = lesson.exercise;
  document.getElementById('complete-step').textContent = state.completed.includes(index) ? 'علامت‌گذاری به عنوان انجام‌نشده' : 'انجام دادم ✓';
  dialog.showModal();
}

document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
document.getElementById('cancel-dialog').addEventListener('click', () => dialog.close());
document.getElementById('complete-step').addEventListener('click', () => {
  state.completed = state.completed.includes(selectedLesson) ? state.completed.filter(index => index !== selectedLesson) : [...state.completed, selectedLesson];
  saveState(); render(); dialog.close();
});
document.getElementById('idea-button').addEventListener('click', () => {
  const current = document.getElementById('idea-result');
  if (!remainingIdeas.length) remainingIdeas = ideas.filter(idea => idea !== current.textContent);
  const index = Math.floor(Math.random() * remainingIdeas.length);
  current.textContent = remainingIdeas.splice(index, 1)[0];
});
document.getElementById('project-name').value = state.project;
document.getElementById('save-project').addEventListener('click', () => {
  state.project = document.getElementById('project-name').value.trim();
  document.getElementById('save-message').textContent = saveState() ? 'ایده‌ات ذخیره شد ✓' : 'ذخیره روی این مرورگر ممکن نیست.';
});
document.getElementById('build-button').addEventListener('click', () => openLesson(0));
document.getElementById('login-button').addEventListener('click', () => {
  if (state.user) { window.location.href = 'dashboard.html'; return; }
  document.getElementById('user-name').value = state.user;
  document.getElementById('user-email').value = state.email;
  document.getElementById('login-error').textContent = '';
  loginDialog.showModal();
});
document.getElementById('close-login').addEventListener('click', () => loginDialog.close());
document.getElementById('login-form').addEventListener('submit', event => {
  event.preventDefault();
  const userName = document.getElementById('user-name').value.trim();
  if (!userName) { document.getElementById('login-error').textContent = 'لطفاً نام خودت را وارد کن.'; return; }
  const userEmail = document.getElementById('user-email').value.trim();
  if (!/^[^\s@]+@gmail\.com$/i.test(userEmail)) { document.getElementById('login-error').textContent = 'لطفاً یک آدرس جیمیل معتبر وارد کن.'; return; }
  const previousUser = state.user;
  const previousEmail = state.email;
  state.user = userName;
  state.email = userEmail;
  if (!saveState()) { state.user = previousUser; state.email = previousEmail; document.getElementById('login-error').textContent = 'ذخیره در این مرورگر ممکن نیست.'; return; }
  render();
  loginDialog.close();
  window.location.href = 'dashboard.html';
});
document.getElementById('logout-button').addEventListener('click', () => {
  const previousUser = state.user;
  const previousEmail = state.email;
  state.user = '';
  state.email = '';
  if (!saveState()) { state.user = previousUser; state.email = previousEmail; document.getElementById('login-error').textContent = 'ذخیره در این مرورگر ممکن نیست.'; return; }
  render();
  loginDialog.close();
});
render();
