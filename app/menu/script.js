// =====================================
// Burgerini 67 — Menu
// =====================================

// -------- SOUND --------
let audioCtx = null;
// Настройки хранятся отдельно и читаются игрой
const SETTINGS_KEY = "Burgerini67_settings";
let soundOn = true;
let musicOn = true;
try {
  const st = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
  if (st.sound === false) soundOn = false;
  if (st.music === false) musicOn = false;
} catch (e) {}
function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify({ sound: soundOn, music: musicOn })); } catch (e) {}
}
function refreshSettingsLabels() {
  const s = document.getElementById("soundStatus");
  const m = document.getElementById("musicStatus");
  if (s) s.innerText = soundOn ? "ВКЛ" : "ВЫКЛ";
  if (m) m.innerText = musicOn ? "ВКЛ" : "ВЫКЛ";
}

function initAudio() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){} }
}

function playTone(freq, dur, type, vol) {
  if (!soundOn || !audioCtx || vol <= 0) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch(e){}
}

function sfxClick() { initAudio(); playTone(600, 0.08, "sine", 0.1); }
function sfxHover() { initAudio(); playTone(400, 0.04, "sine", 0.04); }
function sfxOpen()  { initAudio(); playTone(500, 0.1, "sine", 0.08); setTimeout(()=>playTone(700, 0.1, "sine", 0.08), 80); }
function sfxClose() { initAudio(); playTone(700, 0.08, "sine", 0.06); setTimeout(()=>playTone(500, 0.08, "sine", 0.06), 60); }
function sfxError() { initAudio(); playTone(200, 0.2, "sawtooth", 0.08); }

// -------- TIPS --------
const tips = [
  "Собирай комбо — кликай быстрее!",
  "Золотой бургер даёт бонус — лови его!",
  "Престиж даёт постоянный множитель",
  "Скины дают реальные бонусы!",
  "Форсаж x5 — используй в нужный момент",
  "Каждые 50 кликов — мини-игра",
  "Дневные задания дают алмазы",
  "Оффлайн доход работает пока ты не в игре",
  "Криты дают x5 — с огненным скином x7!",
  "Серия логинов = больше наград"
];

let tipIndex = 0;
function rotateTip() {
  const el = document.getElementById("tipText");
  if (!el) return; // FIX: проверка на существование
  tipIndex = (tipIndex + 1) % tips.length;
  el.style.animation = "none";
  void el.offsetWidth;
  el.style.animation = "tipFade 0.5s ease";
  el.innerText = tips[tipIndex];
}
setInterval(rotateTip, 6000);

// -------- CONTINUE BUTTON --------
const hasSave = localStorage.getItem("Burgerini67") !== null;
if (!hasSave) {
  const contBtn = document.getElementById("continue");
  if (contBtn) contBtn.classList.add("hidden");
}

// -------- NAVIGATION --------
let navigating = false; // FIX: защита от двойного вызова

function goToGame() {
  if (navigating) return;
  navigating = true;

  const loading = document.getElementById("loadingScreen");
  if (loading) loading.classList.remove("hidden");
  sfxOpen();
  setTimeout(() => {
    window.location.href = "../game/game.html";
  }, 1300);
}

const playBtn = document.getElementById("play");
const contBtn2 = document.getElementById("continue");
if (playBtn) playBtn.onclick = goToGame;
if (contBtn2) contBtn2.onclick = goToGame;

// Keyboard: Enter = play (FIX: не срабатывает если открыт модал)
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  // FIX: Enter на сфокусированной кнопке не должен запускать игру (иначе «Настройки» + старт одновременно)
  if (e.target && e.target.tagName === "BUTTON") return;
  const anyModalOpen = document.querySelector(".modal:not(.hidden)");
  if (anyModalOpen) return; // FIX: игнорируем если модал открыт
  goToGame();
});

// -------- SETTINGS MODAL --------
const settingsModal = document.getElementById("settingsModal");
const resetModal = document.getElementById("resetModal");

const btnSettings = document.getElementById("btnSettings");
if (btnSettings) btnSettings.onclick = () => {
  settingsModal.classList.remove("hidden");
  sfxOpen();
};

const btnCloseSettings = document.getElementById("btnCloseSettings");
if (btnCloseSettings) btnCloseSettings.onclick = () => {
  settingsModal.classList.add("hidden");
  sfxClose();
};

const btnSound = document.getElementById("btnSound");
if (btnSound) btnSound.onclick = function() {
  soundOn = !soundOn;
  refreshSettingsLabels(); // FIX: раньше innerText затирал разметку кнопки
  saveSettings();
  if (soundOn) sfxClick();
};

const btnMusic = document.getElementById("btnMusic");
if (btnMusic) btnMusic.onclick = function() {
  musicOn = !musicOn;
  refreshSettingsLabels();
  saveSettings();
  if (musicOn) sfxClick();
};

const btnReset = document.getElementById("btnReset");
if (btnReset) btnReset.onclick = () => {
  settingsModal.classList.add("hidden");
  resetModal.classList.remove("hidden");
  sfxError();
};

const btnResetNo = document.getElementById("btnResetNo");
if (btnResetNo) btnResetNo.onclick = () => {
  resetModal.classList.add("hidden");
  sfxClose();
};

const btnResetYes = document.getElementById("btnResetYes");
if (btnResetYes) btnResetYes.onclick = () => {
  localStorage.removeItem("Burgerini67");
  resetModal.classList.add("hidden");
  const cont = document.getElementById("continue");
  if (cont) cont.classList.add("hidden");
  sfxClose();
  // FIX: показываем подтверждение через модал вместо alert
  setTimeout(() => {
    settingsModal.classList.remove("hidden");
    const btn = document.getElementById("btnReset");
    if (btn) {
      const label = btn.querySelector("span:last-child");
      if (label) { label.innerText = "✅ Прогресс удалён"; setTimeout(()=>{ label.innerText = "Сбросить прогресс"; }, 2000); }
    }
  }, 300);
};

// -------- ACHIEVEMENTS / SHOP --------
const btnAch = document.getElementById("btnAchievements");
if (btnAch) btnAch.onclick = () => {
  sfxClick();
  alert("Достижения открываются в игре 🏆");
};

const btnShop = document.getElementById("btnShop");
if (btnShop) btnShop.onclick = () => {
  sfxClick();
  alert("Магазин скоро появится 🛒");
};

refreshSettingsLabels();

// -------- HOVER SOUNDS --------
document.querySelectorAll(".btn-play, .btn-continue, .btn-bottom").forEach(btn => {
  btn.addEventListener("mouseenter", sfxHover);
});

// -------- INIT AUDIO ON FIRST INTERACTION --------
document.addEventListener("pointerdown", initAudio, { once: true });   