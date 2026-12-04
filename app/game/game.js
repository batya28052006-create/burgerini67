// =====================================
// Burgerini 67 — game.js v7.1 (fixed + improved)
// =====================================

// -------- I18N --------
const i18n = {
  ru: {
    welcome: "🍔 Добро пожаловать!",
    welcomeText: "Кликай, покупай, собирай комбо!\nКаждые 50 кликов — мини-игра!",
    offlineTitle: "💰 Оффлайн доход",
    offlineText: "Пока вас не было: +",
    offlineCapped: " (макс. 8ч)",
    burgerini: "Burgerini",
    shop: "МАГАЗИН",
    boosters: "БУСТЕРЫ",
    levelUp: "⬆ LEVEL UP! ",
    crit: "🔥 CRIT x",
    combo: "🔥 COMBO x",
    gold: "✨ ",
    goldText: " GOLD!",
    frenzy: "🔥 ФОРСАЖ! x5 доход на 10 сек!",
    storm: "🌪 БУРГЕР-ШТОРМ! x3 доход на 15 сек!",
    jackpot: "💰 ДЖЕКПОТ! +50% баланса!",
    critMode: "🔥 КРИТ-РЕЖИМ! Криты x10 на 10 сек!",
    freeze: "🧊 ЗАМОРОЗКА! Доход x0 на 5 сек, +1 💎",
    freezeReward: "💎 +1 за терпение!",
    daily: "🎁 +",
    dailyStreak: " (серия ",
    alreadyClaimed: "Уже забрал!",
    needMore: "Нужно больше!",
    prestigeConfirm: "Сбросить и получить x",
    prestigeText: " (+5 💎)",
    prestigeDone: "⭐ ПРЕСТИЖ x",
    prestigeGems: " +5💎",
    prestigeTitle: "⭐ Престиж",
    prestigeQ: "Сбросить прогресс и получить множитель x",
    prestigeNote: "Вы получите +5 💎. Все улучшения и монеты будут сброшены!",
    saved: "💾 Сохранено!",
    notEnough: "💎 Недостаточно!",
    boostMsgs: ["👆 Автоклик ON!","🪙 Доход x2!","⏰ Оффлайн x2!"],
    taskDone: "📋 Задание выполнено!",
    taskReward: "📋 Задание! 💎+",
    miniTitle: "🎮 Мини-игра!",
    miniCaught: "Поймано: ",
    miniBurgers: " бургеров",
    miniReward: "\nНаграда: 💎1",
    adCooldown: "⏳ Подожди ",
    adMin: " мин!",
    adReward: "💎 +1!",
    skinBought: "🎨 «",
    skinBoughtEnd: "» куплен!",
    skinSelected: "🎨 ",
    musicOn: "🔊 Музыка: ВКЛ",
    musicOff: "🔊 Музыка: ВЫКЛ",
    soundOn: "🔔 Звуки: ВКЛ",
    soundOff: "🔔 Звуки: ВЫКЛ",
    reset: "🗑 Сбросить прогресс",
    resetConfirm: "⚠️ Удалить весь прогресс?",
    resetText: "Весь прогресс будет удалён безвозвратно!",
    close: "Закрыть",
    cancel: "Отмена",
    delete: "Удалить",
    achievements: "🏆 Достижения",
    skins: "🎨 СКИНЫ БУРГЕРА",
    tasks: "📋 Дневные задания",
    active: "✓ Активен",
    owned: "✓ Куплен",
    select: "Выбрать",
    buy: "Купить",
    buy10: "x10",
    moneyInfo: "Основная валюта. Зарабатывай кликами и пассивным доходом!",
    gemsInfo: "Премиум валюта. За достижения, рекламу, задания и мини-игры!",
    tasksText: ["Сделай 50 кликов","Заработай 500 Burgerini","Купи 3 улучшения"],
    upgrades: ["Палец","Повар","Кафе","Фудтрак","Ресторан","Фабрика","Burger Space"],
    upgradesBonus: ["+1 к клику","+1/сек","+5/сек","+20/сек","+100/сек","+500/сек","+5000/сек"],
    boostsName: ["Автоклик","Монеты","Оффлайн"],
    boostsDesc: ["+1 клик/сек","x2 доход","x2 оффлайн"],
    skinsData: [
      {name:"Классика",desc:"Оригинальный бургер"},
      {name:"Огненный",desc:"Горит от жара"},
      {name:"Ледяной",desc:"Замороженный"},
      {name:"Золотой",desc:"Самый дорогой"},
      {name:"Проклятый",desc:"Тёмная сторона"},
      {name:"Радужный",desc:"Все цвета радуги"},
      {name:"Космический",desc:"Из Burger Space"},
      {name:"Пасхальный",desc:"Секретный скин"},
      {name:"Неоновый",desc:"Скрытый скин"}
    ],
    skinsBonus: ["","Крит x7","+10% доход","+25% доход","Крит 10%","+15% комбо","+50% оффлайн","x2 всё","x3 всё"],
    visitorText: "👤 Гость доволен! x2 на 30 сек!",
    secretFound: "🌈 СЕКРЕТНЫЙ СКИН!",
    secretWrong: "❌ Неверный код",
    milestone: "🎉 ",
    milestoneText: " заработано!"
  },
  en: {
    welcome: "🍔 Welcome!",
    welcomeText: "Click, buy, build combos!\nMini-game every 50 clicks!",
    offlineTitle: "💰 Offline Income",
    offlineText: "While you were away: +",
    offlineCapped: " (max 8h)",
    burgerini: "Burgerini",
    shop: "SHOP",
    boosters: "BOOSTERS",
    levelUp: "⬆ LEVEL UP! ",
    crit: "🔥 CRIT x",
    combo: "🔥 COMBO x",
    gold: "✨ ",
    goldText: " GOLD!",
    frenzy: "🔥 FRENZY! x5 income for 10 sec!",
    storm: "🌪 BURGER STORM! x3 income for 15 sec!",
    jackpot: "💰 JACKPOT! +50% balance!",
    critMode: "🔥 CRIT MODE! x10 crits for 10 sec!",
    freeze: "🧊 FREEZE! Income x0 for 5 sec, +1 💎",
    freezeReward: "💎 +1 for patience!",
    daily: "🎁 +",
    dailyStreak: " (streak ",
    alreadyClaimed: "Already claimed!",
    needMore: "Need more!",
    prestigeConfirm: "Reset and get x",
    prestigeText: " (+5 💎)",
    prestigeDone: "⭐ PRESTIGE x",
    prestigeGems: " +5💎",
    prestigeTitle: "⭐ Prestige",
    prestigeQ: "Reset progress and get multiplier x",
    prestigeNote: "You'll get +5 💎. All upgrades and coins will be reset!",
    saved: "💾 Saved!",
    notEnough: "💎 Not enough!",
    boostMsgs: ["👆 Autoclick ON!","🪙 Income x2!","⏰ Offline x2!"],
    taskDone: "📋 Task done!",
    taskReward: "📋 Task! 💎+",
    miniTitle: "🎮 Mini-game!",
    miniCaught: "Caught: ",
    miniBurgers: " burgers",
    miniReward: "\nReward: 💎1",
    adCooldown: "⏳ Wait ",
    adMin: " min!",
    adReward: "💎 +1!",
    skinBought: "🎨 «",
    skinBoughtEnd: "» bought!",
    skinSelected: "🎨 ",
    musicOn: "🔊 Music: ON",
    musicOff: "🔊 Music: OFF",
    soundOn: "🔔 Sound: ON",
    soundOff: "🔔 Sound: OFF",
    reset: "🗑 Reset progress",
    resetConfirm: "⚠️ Delete all progress?",
    resetText: "All progress will be permanently deleted!",
    close: "Close",
    cancel: "Cancel",
    delete: "Delete",
    achievements: "🏆 Achievements",
    skins: "🎨 BURGER SKINS",
    tasks: "📋 Daily Tasks",
    active: "✓ Active",
    owned: "✓ Owned",
    select: "Select",
    buy: "Buy",
    buy10: "x10",
    moneyInfo: "Main currency. Earn by clicking and passive income!",
    gemsInfo: "Premium currency. From achievements, ads, tasks and mini-games!",
    tasksText: ["Make 50 clicks","Earn 500 Burgerini","Buy 3 upgrades"],
    upgrades: ["Finger","Cook","Cafe","Food Truck","Restaurant","Factory","Burger Space"],
    upgradesBonus: ["+1 per click","+1/sec","+5/sec","+20/sec","+100/sec","+500/sec","+5000/sec"],
    boostsName: ["Autoclick","Coins","Offline"],
    boostsDesc: ["+1 click/sec","x2 income","x2 offline"],
    skinsData: [
      {name:"Classic",desc:"Original burger"},
      {name:"Fiery",desc:"Burning hot"},
      {name:"Icy",desc:"Frozen"},
      {name:"Golden",desc:"The most expensive"},
      {name:"Cursed",desc:"Dark side"},
      {name:"Rainbow",desc:"All colors"},
      {name:"Cosmic",desc:"From Burger Space"},
      {name:"Easter",desc:"Secret skin"},
      {name:"Neon",desc:"Hidden skin"}
    ],
    skinsBonus: ["","Crit x7","+10% income","+25% income","Crit 10%","+15% combo","+50% offline","x2 all","x3 all"],
    visitorText: "👤 Guest happy! x2 for 30 sec!",
    secretFound: "🌈 SECRET SKIN!",
    secretWrong: "❌ Wrong code",
    milestone: "🎉 ",
    milestoneText: " earned!"
  },
  tr: {
    welcome: "🍔 Hoş geldin!",
    welcomeText: "Tıkla, al, kombo yap!\nHer 50 tıklamada mini oyun!",
    offlineTitle: "💰 Çevrimdışı Gelir",
    offlineText: "Yokken: +",
    offlineCapped: " (maks 8s)",
    burgerini: "Burgerini",
    shop: "MAĞAZA",
    boosters: "BOOSTERLER",
    levelUp: "⬆ SEVİYE! ",
    crit: "🔥 CRIT x",
    combo: "🔥 KOMBO x",
    gold: "✨ ",
    goldText: " GOLD!",
    frenzy: "🔥 FRENZY! 10 sn x5 gelir!",
    storm: "🌪 BURGER FIRTINASI! 15 sn x3 gelir!",
    jackpot: "💰 JACKPOT! +%50 bakiye!",
    critMode: "🔥 CRIT MODU! 10 sn x10 crit!",
    freeze: "🧊 DONMA! 5 sn gelir x0, +1 💎",
    freezeReward: "💎 +1 sabır için!",
    daily: "🎁 +",
    dailyStreak: " (seri ",
    alreadyClaimed: "Zaten alındı!",
    needMore: "Daha fazla lazım!",
    prestigeConfirm: "Sıfırla ve x",
    prestigeText: " (+5 💎)",
    prestigeDone: "⭐ PRESTİJ x",
    prestigeGems: " +5💎",
    prestigeTitle: "⭐ Prestij",
    prestigeQ: "İlerlemeyi sıfırla ve x çarpanı al",
    prestigeNote: "+5 💎 alacaksın. Tüm geliştirmeler ve coinler sıfırlanacak!",
    saved: "💾 Kaydedildi!",
    notEnough: "💎 Yetersiz!",
    boostMsgs: ["👆 Otomatik tık ON!","🪙 Gelir x2!","⏰ Çevrimdışı x2!"],
    taskDone: "📋 Görev tamam!",
    taskReward: "📋 Görev! 💎+",
    miniTitle: "🎮 Mini oyun!",
    miniCaught: "Yakalanan: ",
    miniBurgers: " burger",
    miniReward: "\nÖdül: 💎1",
    adCooldown: "⏳ Bekle ",
    adMin: " dk!",
    adReward: "💎 +1!",
    skinBought: "🎨 «",
    skinBoughtEnd: "» alındı!",
    skinSelected: "🎨 ",
    musicOn: "🔊 Müzik: AÇIK",
    musicOff: "🔊 Müzik: KAPALI",
    soundOn: "🔔 Ses: AÇIK",
    soundOff: "🔔 Ses: KAPALI",
    reset: "🗑 İlerlemeyi sıfırla",
    resetConfirm: "⚠️ Tüm ilerleme silinsin mi?",
    resetText: "Tüm ilerleme kalıcı olarak silinecek!",
    close: "Kapat",
    cancel: "Vazgeç",
    delete: "Sil",
    achievements: "🏆 Başarımlar",
    skins: "🎨 BURGER SKINLERİ",
    tasks: "📋 Günlük Görevler",
    active: "✓ Aktif",
    owned: "✓ Sahip",
    select: "Seç",
    buy: "Satın Al",
    buy10: "x10",
    moneyInfo: "Ana para. Tıkla ve pasif gelirle kazan!",
    gemsInfo: "Premium para. Başarımlar, reklamlar, görevlerden!",
    tasksText: ["50 tık yap","500 Burgerini kazan","3 geliştirme al"],
    upgrades: ["Parmak","Aşçı","Kafe","Yemek Aracı","Restoran","Fabrika","Burger Space"],
    upgradesBonus: ["+1 tık","+1/sn","+5/sn","+20/sn","+100/sn","+500/sn","+5000/sn"],
    boostsName: ["Oto Tık","Coin","Çevrimdışı"],
    boostsDesc: ["+1 tık/sn","x2 gelir","x2 çevrimdışı"],
    skinsData: [
      {name:"Klasik",desc:"Orijinal burger"},
      {name:"Ateşli",desc:"Yanıyor"},
      {name:"Buzlu",desc:"Donmuş"},
      {name:"Altın",desc:"En pahalı"},
      {name:"Lanetli",desc:"Karanlık taraf"},
      {name:"Gökkuşağı",desc:"Tüm renkler"},
      {name:"Kozmik",desc:"Burger Space'ten"},
      {name:"Paskalya",desc:"Gizli skin"},
      {name:"Neon",desc:"Gizli skin"}
    ],
    skinsBonus: ["","Crit x7","%10 gelir","%25 gelir","%10 crit","%15 kombo","%50 çevrimdışı","x2 hepsi","x3 hepsi"],
    visitorText: "👤 Misafir memnun! 30 sn x2!",
    secretFound: "🌈 GİZLİ SKİN!",
    secretWrong: "❌ Yanlış kod",
    milestone: "🎉 ",
    milestoneText: " kazanıldı!"
  }
};

let currentLang = "ru";
function t(key) {
  const lang = i18n[currentLang] || i18n.ru;
  return lang[key] !== undefined ? lang[key] : i18n.ru[key] || key;
}
function tArr(key, idx) {
  const lang = i18n[currentLang] || i18n.ru;
  const arr = lang[key] || i18n.ru[key];
  return arr[idx] || i18n.ru[key][idx];
}

// -------- СОСТОЯНИЕ --------
let game = {
  burgerini: 0,
  gems: 0,
  clickPower: 1,
  income: 0,
  clicks: 0,
  level: 1,
  xp: 0,
  prestigeMult: 1,
  totalEarned: 0,
  upgradesBought: 0,
  dailyStreak: 0,
  lastDailyClaim: 0,
  boosts: [false, false, false],
  lastExit: 0,
  maxCombo: 0,
  activeSkin: 0,
  ownedSkins: [true, false, false, false, false, false, false, false, false],
  frenzyCooldown: 0,
  frenzyActive: 0,
  dailyTasks: null,
  dailyTasksDate: 0,
  miniGameClicks: 0,
  miniGamesPlayed: 0,
  adCooldown: 0,
  lang: "ru",
  secretUnlocked: false,
  milestonesHit: [],
  achDone: [],
  // FIX: инициализация временных полей
  _stormMult: 1,
  _critBoost: 1,
  _frozen: false,
  _visitorBoost: 1
};

// -------- УЛУЧШЕНИЯ --------
let upgrades = [
  { id:1, cost:25,     baseCost:25,     power:1,    type:"click",  level:0 },
  { id:2, cost:100,    baseCost:100,    power:1,    type:"income", level:0 },
  { id:3, cost:500,    baseCost:500,    power:5,    type:"income", level:0 },
  { id:4, cost:2000,   baseCost:2000,   power:20,   type:"income", level:0 },
  { id:5, cost:10000,  baseCost:10000,  power:100,  type:"income", level:0 },
  { id:6, cost:50000,  baseCost:50000,  power:500,  type:"income", level:0 },
  { id:7, cost:500000, baseCost:500000, power:5000, type:"income", level:0 }
];

// -------- СКИНЫ --------
// FIX: добавлен 9-й скин (id 8)
const skins = [
  { id:0, img:"../images/burger.png",        cost:0  },
  { id:1, img:"../images/skin_fire.webp",    cost:5  },
  { id:2, img:"../images/skin_ice.webp",     cost:8  },
  { id:3, img:"../images/skin_gold.webp",    cost:15 },
  { id:4, img:"../images/skin_dark.png",     cost:12 },
  { id:5, img:"../images/skin_rainbow.webp", cost:20 },
  { id:6, img:"../images/skin_space.webp",   cost:25 },
  { id:7, img:"../images/skin_easter.webp",  cost:50 },
  { id:8, img:"../images/skin_neon.webp",    cost:0  }  // FIX: был пропущен
];

// -------- ДОСТИЖЕНИЯ --------
const achievements = [
  { name:"🍔 First Burger",  text:"100 clicks",    reward:0, done:false, target:100,      get:()=>game.clicks },
  { name:"💰 Rich",          text:"Earn 1K",       reward:1, done:false, target:1000,     get:()=>game.totalEarned },
  { name:"🛒 Customer",      text:"10 upgrades",   reward:0, done:false, target:10,       get:()=>game.upgradesBought },
  { name:"⭐ Cook",          text:"Level 5",       reward:0, done:false, target:5,        get:()=>game.level },
  { name:"🔥 Combo x10",     text:"Combo x10",     reward:1, done:false, target:10,       get:()=>game.maxCombo },
  { name:"👆 Clicker",       text:"500 clicks",    reward:0, done:false, target:500,      get:()=>game.clicks },
  { name:"💎 Diamond",       text:"Earn 10K",      reward:0, done:false, target:10000,    get:()=>game.totalEarned },
  { name:"🏪 Businessman",   text:"25 upgrades",   reward:1, done:false, target:25,       get:()=>game.upgradesBought },
  { name:"📈 Investor",      text:"Level 10",      reward:0, done:false, target:10,       get:()=>game.level },
  { name:"⚡ Speed",         text:"Combo x25",     reward:0, done:false, target:25,       get:()=>game.maxCombo },
  { name:"👆👆 Mega",        text:"2000 clicks",   reward:1, done:false, target:2000,     get:()=>game.clicks },
  { name:"💰💰 Millionaire", text:"Earn 100K",     reward:0, done:false, target:100000,   get:()=>game.totalEarned },
  { name:"🏗️ Builder",       text:"50 upgrades",   reward:0, done:false, target:50,       get:()=>game.upgradesBought },
  { name:"👑 King",          text:"Level 20",      reward:1, done:false, target:20,       get:()=>game.level },
  { name:"🔥🔥 Mad",         text:"Combo x50",     reward:0, done:false, target:50,       get:()=>game.maxCombo },
  { name:"👆👆👆 Legend",    text:"5000 clicks",   reward:0, done:false, target:5000,     get:()=>game.clicks },
  { name:"💰💰💰 Tycoon",    text:"Earn 1M",       reward:1, done:false, target:1000000,  get:()=>game.totalEarned },
  { name:"🏆 Champion",      text:"100 upgrades",  reward:0, done:false, target:100,      get:()=>game.upgradesBought },
  { name:"🚀 Astronaut",     text:"Level 30",      reward:1, done:false, target:30,       get:()=>game.level },
  { name:"⭐⭐ Star",        text:"Prestige x2",   reward:0, done:false, target:2,        get:()=>game.prestigeMult },
  { name:"⭐⭐⭐ Legend",    text:"Prestige x3",   reward:1, done:false, target:3,        get:()=>game.prestigeMult },
  { name:"🎨 Collector",     text:"3 skins",       reward:0, done:false, target:3,        get:()=>game.ownedSkins.filter(Boolean).length },
  { name:"🎨🎨 Gallery",     text:"6 skins",       reward:0, done:false, target:6,        get:()=>game.ownedSkins.filter(Boolean).length },
  { name:"🎨🎨🎨 Museum",    text:"All skins",     reward:1, done:false, target:9,        get:()=>game.ownedSkins.filter(Boolean).length },
  { name:"📅 Week",          text:"3 day streak",  reward:0, done:false, target:3,        get:()=>game.dailyStreak },
  { name:"📅📅 Fortnight",   text:"7 day streak",  reward:1, done:false, target:7,        get:()=>game.dailyStreak },
  { name:"📅📅📅 Month",     text:"30 day streak", reward:1, done:false, target:30,       get:()=>game.dailyStreak },
  { name:"🎮 Gamer",         text:"5 mini-games",  reward:0, done:false, target:5,        get:()=>game.miniGamesPlayed },
  { name:"🎮🎮 Pro",         text:"20 mini-games", reward:0, done:false, target:20,       get:()=>game.miniGamesPlayed },
  { name:"🎮🎮🎮 Master",    text:"50 mini-games", reward:1, done:false, target:50,       get:()=>game.miniGamesPlayed },
  { name:"🌈 Hacker",        text:"Secret code",   reward:1, done:false, target:1,        get:()=>game.secretUnlocked ? 1 : 0 }
];

// -------- ЭЛЕМЕНТЫ --------
const $ = id => document.getElementById(id);
const burger       = $("burger");
const moneyEl      = $("money");
const gemsEl       = $("gems");
const incomeEl     = $("income");
const clickEl      = $("clickPower");
const floating     = $("floatingTexts");
const clickSection = $("clickSection");
const clickEffects = $("clickEffects");
const clickFlash   = $("clickFlash");
const comboDisplay = $("comboDisplay");
const xpFill       = $("xpFill");
const xpNow        = $("xpNow");
const xpNeed       = $("xpNeed");
const playerLevel  = $("playerLevelNum");
const prestigeNum  = $("prestigeNum");
const eventBanner  = $("eventBanner");

// -------- COMBO --------
let combo = 0;
let comboTimer = null;
let lastClickTime = 0;
const COMBO_WINDOW = 500;

// -------- SKIN BONUS --------
function getSkinBonus(type) {
  const s = game.activeSkin;
  if (s === 1 && type === "critMult") return 7;
  if (s === 2 && type === "incomeMult") return 1.1;
  if (s === 3 && type === "incomeMult") return 1.25;
  if (s === 4 && type === "critChance") return 0.10;
  if (s === 5 && type === "comboMult") return 1.15;
  if (s === 6 && type === "offlineMult") return 1.5;
  if (s === 7 && type === "all") return 2;
  if (s === 8 && type === "all") return 3;
  return 1;
}

// -------- ФОРМАТ --------
function fmt(n) {
  if (n >= 1e15) return (n/1e15).toFixed(1)+"Qa";
  if (n >= 1e12) return (n/1e12).toFixed(1)+"T";
  if (n >= 1e9)  return (n/1e9).toFixed(1)+"B";
  if (n >= 1e6)  return (n/1e6).toFixed(1)+"M";
  if (n >= 1e3)  return (n/1e3).toFixed(1)+"K";
  return Math.floor(n).toString();
}

// -------- SOUND --------
let audioCtx = null;
let soundOn = true;
let musicOn = true;

function initAudio() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){} }
}

function playSound(freq, dur, type, vol) {
  if (!soundOn || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol || 0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch(e){}
}

function sfxClick()   { initAudio(); playSound(800, 0.05, "square", 0.06); }
function sfxCrit()    { initAudio(); playSound(1200, 0.15, "sawtooth", 0.1); playSound(1600, 0.1, "square", 0.06); }
function sfxBuy()     { initAudio(); playSound(600, 0.1, "sine", 0.1); setTimeout(()=>playSound(900, 0.1, "sine", 0.1), 80); }
function sfxLevel()   { initAudio(); playSound(523, 0.15, "sine", 0.1); setTimeout(()=>playSound(659, 0.15, "sine", 0.1), 120); setTimeout(()=>playSound(784, 0.2, "sine", 0.1), 240); }
function sfxAchieve() { initAudio(); playSound(880, 0.1, "sine", 0.08); setTimeout(()=>playSound(1100, 0.1, "sine", 0.08), 100); setTimeout(()=>playSound(1320, 0.15, "sine", 0.08), 200); }
function sfxEvent()   { initAudio(); playSound(440, 0.2, "sawtooth", 0.08); setTimeout(()=>playSound(550, 0.2, "sawtooth", 0.08), 150); }
function sfxGold()    { initAudio(); playSound(1047, 0.1, "sine", 0.12); setTimeout(()=>playSound(1319, 0.1, "sine", 0.12), 80); setTimeout(()=>playSound(1568, 0.2, "sine", 0.1), 160); }

// -------- UI --------
function getIncomeMultiplier() {
  let m = 1;
  if (game.boosts[1]) m *= 2;
  m *= getSkinBonus("incomeMult") * getSkinBonus("all");
  if (game.frenzyActive > Date.now()) m *= 5;
  if (game._stormMult && game._stormMult > 1) m *= game._stormMult;
  if (game._visitorBoost && game._visitorBoost > 1) m *= game._visitorBoost;
  return m;
}

function updateUI() {
  moneyEl.innerText = fmt(game.burgerini);
  gemsEl.innerText  = fmt(game.gems);
  incomeEl.innerText = fmt(game.income * game.prestigeMult * getIncomeMultiplier());
  const comboMult = getSkinBonus("comboMult");
  clickEl.innerText = fmt(game.clickPower * game.prestigeMult * getSkinBonus("all") * (1 + combo * 0.1 * comboMult));
  const need = game.level * 100;
  xpNow.innerText = game.xp;
  xpNeed.innerText = need;
  xpFill.style.width = Math.min(100, game.xp / need * 100) + "%";
  playerLevel.innerText = game.level;
  prestigeNum.innerText = "x" + game.prestigeMult;
  upgrades.forEach((u, i) => {
    const costEl = $("cost" + (i+1));
    const btn = $("upgrade" + (i+1));
    if (costEl) costEl.innerText = fmt(u.cost);
    if (btn) {
      const lvlSpan = btn.querySelector(".shopLevel span");
      if (lvlSpan) lvlSpan.innerText = u.level;
      btn.classList.toggle("cantAfford", game.burgerini < u.cost);
    }
  });
}

function applyLanguage() {
  const shopTitle = document.querySelector(".shopTitle");
  if (shopTitle) shopTitle.innerText = t("shop");
  const boostTitle = document.querySelector(".boostTitle");
  if (boostTitle) boostTitle.innerText = t("boosters");
  const skinsHeader = document.querySelector(".skinsHeader");
  if (skinsHeader) skinsHeader.innerText = t("skins");
  const tasksHeader = document.querySelector(".tasksHeader");
  if (tasksHeader) tasksHeader.innerText = t("tasks");
  const achHeader = document.querySelector(".achievementHeader");
  if (achHeader) achHeader.innerText = t("achievements");
  upgrades.forEach((u, i) => {
    const btn = $("upgrade" + (i+1));
    if (!btn) return;
    const nameEl = btn.querySelector(".shopName");
    const bonusEl = btn.querySelector(".shopBonus");
    if (nameEl) nameEl.innerText = tArr("upgrades", i);
    if (bonusEl) bonusEl.innerText = tArr("upgradesBonus", i);
  });
  const boostCards = document.querySelectorAll(".boostCard");
  boostCards.forEach((card, i) => {
    const nameEl = card.querySelector(".boostName");
    const descEl = card.querySelector(".boostDesc");
    if (nameEl) nameEl.innerText = tArr("boostsName", i);
    if (descEl) descEl.innerText = tArr("boostsDesc", i);
  });
  const musicBtn = $("musicBtn");
  const soundBtn = $("soundBtn");
  if (musicBtn) musicBtn.innerText = musicOn ? t("musicOn") : t("musicOff");
  if (soundBtn) soundBtn.innerText = soundOn ? t("soundOn") : t("soundOff");
  const resetBtn = $("resetBtn");
  if (resetBtn) resetBtn.innerText = t("reset");
}

function updateLangButtons() {
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });
}

// -------- XP --------
function addXP(amount) {
  game.xp += amount;
  let need = game.level * 100;
  let leveled = false;
  while (game.xp >= need) {
    game.xp -= need;
    game.level++;
    need = game.level * 100;
    leveled = true;
  }
  if (leveled) {
    showText(t("levelUp") + game.level, "#ffd700");
    sfxLevel();
    spawnLevelUpParticles();
  }
  updateUI();
}

// -------- LEVEL UP PARTICLES --------
function spawnLevelUpParticles() {
  const rect = clickSection.getBoundingClientRect();
  const cx = rect.width / 2, cy = rect.height / 2;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement("div");
    p.className = "clickSpark";
    p.style.left = cx + "px";
    p.style.top = cy + "px";
    const angle = (i / 20) * Math.PI * 2;
    const dist = 100 + Math.random() * 100;
    p.style.setProperty("--sx", Math.cos(angle) * dist + "px");
    p.style.setProperty("--sy", Math.sin(angle) * dist + "px");
    p.style.background = "#ffd700";
    p.style.boxShadow = "0 0 12px #ffd700, 0 0 24px #ffaa00";
    p.style.width = "12px";
    p.style.height = "12px";
    clickEffects.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }
}

// -------- ВСПЛЫВАЮЩИЙ ТЕКСТ --------
function showText(text, color) {
  const div = document.createElement("div");
  div.className = "plus";
  div.innerText = text;
  div.style.color = color || "#fff";
  const rect = clickSection.getBoundingClientRect();
  div.style.left = (rect.width/2 - 40 + Math.random()*80) + "px";
  div.style.top  = (rect.height/2 - 20) + "px";
  floating.appendChild(div);
  setTimeout(()=>div.remove(), 900);
}

// -------- МАЙЛСТОУНЫ --------
const MILESTONES = [1000, 10000, 100000, 1000000, 10000000, 100000000];
function checkMilestones() {
  MILESTONES.forEach(m => {
    if (game.totalEarned >= m && !game.milestonesHit.includes(m)) {
      game.milestonesHit.push(m);
      showText(t("milestone") + fmt(m) + t("milestoneText"), "#ffd700");
      sfxAchieve();
    }
  });
}

// -------- КЛИК --------
function handleBurgerClick(x, y) {
  const now = Date.now();
  if (now - lastClickTime < COMBO_WINDOW) {
    combo++;
    if (combo > game.maxCombo) game.maxCombo = combo;
  } else {
    combo = 0;
  }
  lastClickTime = now;

  const comboMult = getSkinBonus("comboMult");
  if (combo >= 3) {
    comboDisplay.innerText = t("combo") + (1 + combo * 0.1 * comboMult).toFixed(1);
    comboDisplay.classList.add("active");
    // Улучшение: при комбо >= 10 добавляем класс для визуального эффекта
    if (combo >= 10) comboDisplay.classList.add("fire");
    else comboDisplay.classList.remove("fire");
  }
  clearTimeout(comboTimer);
  comboTimer = setTimeout(()=>{
    combo = 0;
    comboDisplay.classList.remove("active");
    comboDisplay.classList.remove("fire");
  }, COMBO_WINDOW + 200);

  const allMult = getSkinBonus("all");
  let power = game.clickPower * game.prestigeMult * allMult * (1 + combo * 0.1 * comboMult);
  let critChance = 0.05;
  if (game.activeSkin === 4) critChance = 0.10;
  let critMult = 5;
  if (game.activeSkin === 1) critMult = 7;
  if (game._critBoost && game._critBoost > 1) critMult = game._critBoost;
  let isCrit = Math.random() < critChance;
  if (isCrit) power *= critMult;

  game.burgerini += power;
  game.totalEarned += power;
  game.clicks++;
  addXP(1);
  updateDailyTasks("clicks", 1);
  updateDailyTasks("money", power);
  checkMilestones();

  if (isCrit) {
    showText(t("crit") + critMult + " +" + fmt(power), "#ff4444");
    // Интенсивность тряски зависит от комбо
    const shakeClass = combo >= 15 ? "shake-hard" : "shake";
    document.body.classList.add(shakeClass);
    setTimeout(()=>document.body.classList.remove(shakeClass), 300);
    sfxCrit();
  } else {
    showText("+" + fmt(power));
    sfxClick();
  }

  burger.classList.remove("burgerClick");
  void burger.offsetWidth;
  burger.classList.add("burgerClick");

  const secRect = clickSection.getBoundingClientRect();
  spawnClickEffect(x - secRect.left, y - secRect.top, power);
  flyCoinToHUD(x, y);

  game.miniGameClicks++;
  if (game.miniGameClicks >= 50) {
    game.miniGameClicks = 0;
    startMiniGame();
  }

  updateUI();
  checkAchievements();
}

burger.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  handleBurgerClick(e.clientX, e.clientY);
});

// NEW: Клавиатурный клик
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "Enter") {
    // FIX: не перехватываем Space/Enter на кнопках/полях (ломало «OK», «Закрыть» и т.д.),
    // не кликаем при открытых окнах и при зажатой клавише (авто-повтор)
    const tag = e.target.tagName;
    if (tag === "INPUT" || tag === "BUTTON" || tag === "TEXTAREA") return;
    if (e.repeat) { e.preventDefault(); return; }
    if (document.querySelector(".modal:not(.hidden), #achievementWindow:not(.hidden), #skinsWindow:not(.hidden), #tasksWindow:not(.hidden), #settingsWindow:not(.hidden), #miniGame:not(.hidden)")) return;
    e.preventDefault();
    const rect = burger.getBoundingClientRect();
    handleBurgerClick(rect.left + rect.width/2, rect.top + rect.height/2);
  }
});

// -------- CLICK EFFECTS --------
function spawnClickEffect(x, y, power) {
  clickFlash.style.left = x + "px";
  clickFlash.style.top  = y + "px";
  clickFlash.classList.remove("flashAnim");
  void clickFlash.offsetWidth;
  clickFlash.classList.add("flashAnim");

  const num = document.createElement("div");
  num.className = "flyText";
  num.innerText = "+" + fmt(power !== undefined ? power : game.clickPower * game.prestigeMult);
  num.style.left = x + "px";
  num.style.top  = y + "px";
  clickEffects.appendChild(num);
  setTimeout(()=>num.remove(), 800);

  for (let i = 0; i < 5; i++) {
    const c = document.createElement("div");
    c.className = "coinParticle";
    c.style.left = x + "px";
    c.style.top  = y + "px";
    c.style.setProperty("--x", (Math.random()*200-100)+"px");
    c.style.setProperty("--y", (-Math.random()*160)+"px");
    clickEffects.appendChild(c);
    setTimeout(()=>c.remove(), 900);
  }

  for (let i = 0; i < 8; i++) {
    const s = document.createElement("div");
    s.className = "clickSpark";
    s.style.left = x + "px";
    s.style.top  = y + "px";
    s.style.setProperty("--sx", (Math.random()*160-80)+"px");
    s.style.setProperty("--sy", (Math.random()*160-80)+"px");
    clickEffects.appendChild(s);
    setTimeout(()=>s.remove(), 600);
  }
}

function flyCoinToHUD(x, y) {
  const target = $("coinTarget");
  if (!target) return;
  const rect = target.getBoundingClientRect();
  const coin = document.createElement("img");
  coin.src = "../images/coin.webp";
  coin.className = "flyCoin";
  coin.style.left = x + "px";
  coin.style.top  = y + "px";
  coin.style.setProperty("--tx", (rect.left + rect.width/2 - x) + "px");
  coin.style.setProperty("--ty", (rect.top + rect.height/2 - y) + "px");
  document.body.appendChild(coin);
  setTimeout(()=>coin.remove(), 700);
}

// -------- GOLDEN BURGER --------
function spawnGoldenBurger() {
  if ($("goldBurger")) return;
  if (Math.random() > 0.3) return;
  const gold = document.createElement("div");
  gold.className = "goldBurger";
  gold.id = "goldBurger";
  gold.innerHTML = "✨🍔";
  gold.style.left = (15 + Math.random()*60) + "%";
  gold.style.top  = (20 + Math.random()*50) + "%";
  document.body.appendChild(gold);
  gold.onclick = () => {
    // Улучшение: награда масштабируется с уровнем и доходом
    const reward = Math.max(300 + game.level * 50, Math.floor(game.income * game.prestigeMult * 10));
    game.burgerini += reward;
    game.totalEarned += reward;
    updateDailyTasks("money", reward);
    checkMilestones();
    showText(t("gold") + fmt(reward) + t("goldText"), "#ffd700");
    sfxGold();
    gold.remove();
    updateUI();
    save();
  };
  setTimeout(()=>{ if(gold.parentNode) gold.remove(); }, 8000);
}
setInterval(spawnGoldenBurger, 20000);

// -------- VISITOR --------
function spawnVisitor() {
  if ($("visitor")) return;
  const v = document.createElement("div");
  v.id = "visitor";
  v.innerHTML = '👤<div class="visitor-timer">10</div>';
  document.body.appendChild(v);

  let timeLeft = 10;
  const timer = setInterval(() => {
    timeLeft--;
    const tEl = v.querySelector(".visitor-timer");
    if (tEl) tEl.innerText = timeLeft;
    if (timeLeft <= 0) {
      v.remove();
      clearInterval(timer);
    }
  }, 1000);

  v.onclick = () => {
    v.remove();
    clearInterval(timer);
    game._visitorBoost = 2;
    showText(t("visitorText"), "#6ee7ff");
    sfxAchieve();
    setTimeout(() => { game._visitorBoost = 1; updateUI(); }, 30000);
  };
}
setInterval(() => {
  if (Math.random() < 0.5) spawnVisitor();
}, 180000);

// -------- ДОХОД --------
setInterval(()=>{
  if (game.income > 0 && !game._frozen) {
    let gain = game.income * game.prestigeMult * getIncomeMultiplier();
    game.burgerini += gain;
    game.totalEarned += gain;
    updateDailyTasks("money", gain);
    checkMilestones();
    updateUI();
  }
}, 1000);

// -------- AUTOCLICK --------
setInterval(()=>{
  if (!game.boosts[0]) return;
  const power = game.clickPower * game.prestigeMult * getSkinBonus("all");
  game.burgerini += power;
  game.totalEarned += power;
  game.clicks++;
  updateDailyTasks("clicks", 1);
  updateDailyTasks("money", power);
  checkMilestones();
  updateUI();
}, 1000);

// -------- FRENZY --------
const frenzyBtn = $("frenzyBtn");
if (frenzyBtn) {
  frenzyBtn.onclick = () => {
    if (game.frenzyCooldown > Date.now()) return;
    game.frenzyActive = Date.now() + 10000;
    game.frenzyCooldown = Date.now() + 60000;
    frenzyBtn.classList.add("active");
    showEvent("frenzy", t("frenzy"));
    sfxEvent();
    setTimeout(() => {
      frenzyBtn.classList.remove("active");
      // FIX: не гасим баннер чужого события и не обнуляем activeEvent
      if (eventBanner.className.split(" ").includes("frenzy")) {
        eventBanner.classList.add("hidden");
      }
    }, 10000);
    let cd = 60;
    frenzyBtn.classList.add("cooldown");
    const cdInterval = setInterval(() => {
      cd--;
      if (cd <= 0) {
        clearInterval(cdInterval);
        frenzyBtn.classList.remove("cooldown");
        frenzyBtn.innerText = "🔥";
      } else {
        frenzyBtn.innerText = cd;
      }
    }, 1000);
  };
}

// -------- RANDOM EVENTS --------
let activeEvent = null;
let eventTimer = null;

function showEvent(type, text) {
  eventBanner.className = type;
  eventBanner.innerText = text;
  eventBanner.classList.remove("hidden");
}

function hideEvent() {
  eventBanner.classList.add("hidden");
  activeEvent = null;
}

function randomEvent() {
  if (activeEvent) return;
  const events = [
    { type:"storm",   text:t("storm"),    dur:15000, apply:()=>{ game._stormMult=3; }, end:()=>{ game._stormMult=1; } },
    { type:"jackpot", text:t("jackpot"),  dur:3000,  apply:()=>{ const r=game.burgerini*0.5; game.burgerini+=r; game.totalEarned+=r; updateDailyTasks("money",r); checkMilestones(); updateUI(); }, end:()=>{} },
    { type:"crit",    text:t("critMode"), dur:10000, apply:()=>{ game._critBoost=10; }, end:()=>{ game._critBoost=1; } },
    { type:"freeze",  text:t("freeze"),   dur:5000,  apply:()=>{ game._frozen=true; }, end:()=>{ game._frozen=false; game.gems+=1; updateUI(); showText(t("freezeReward"), "#6ee7ff"); } }
  ];
  const ev = events[Math.floor(Math.random() * events.length)];
  activeEvent = ev;
  showEvent(ev.type, ev.text);
  sfxEvent();
  ev.apply();
  eventTimer = setTimeout(() => { ev.end(); hideEvent(); }, ev.dur);
}

setInterval(() => {
  if (Math.random() < 0.4) randomEvent();
}, 90000);

// -------- SHOP --------
// NEW: функция расчёта стоимости x10
function getCostForN(u, n) {
  let total = 0;
  let c = u.cost;
  for (let i = 0; i < n; i++) {
    total += c;
    c = Math.floor(u.baseCost * Math.pow(1.15, u.level + i + 1));
  }
  return total;
}

function buyUpgrade(idx, count) {
  const u = upgrades[idx];
  const cost = count === 1 ? u.cost : getCostForN(u, count);
  if (game.burgerini < cost) return;
  game.burgerini -= cost;
  for (let i = 0; i < count; i++) {
    u.level++;
    game.upgradesBought++;
    if (u.type === "click") game.clickPower += u.power;
    else game.income += u.power;
  }
  u.cost = Math.floor(u.baseCost * Math.pow(1.15, u.level));
  addXP(count);
  updateDailyTasks("upgrades", count);
  updateUI();
  save();
  showText(tArr("upgrades", idx) + " ⬆x" + count, "#4ade80");
  sfxBuy();
}

// FIX: раньше двойной клик покупал 1 + 10 + 1 (три покупки сразу).
// Теперь: клик = x1, Shift+клик / ПКМ / долгое нажатие (0.5 сек) = x10.
upgrades.forEach((u, i) => {
  const btn = $("upgrade" + (i+1));
  if (!btn) return;
  let pressTimer = null;
  let longPressed = false;
  btn.addEventListener("pointerdown", () => {
    longPressed = false;
    clearTimeout(pressTimer);
    pressTimer = setTimeout(() => { longPressed = true; buyUpgrade(i, 10); }, 500);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(ev =>
    btn.addEventListener(ev, () => clearTimeout(pressTimer)));
  btn.onclick = (e) => {
    if (longPressed) { longPressed = false; return; }
    buyUpgrade(i, e.shiftKey ? 10 : 1);
  };
  btn.addEventListener("contextmenu", (e) => { e.preventDefault(); buyUpgrade(i, 10); });
});

// -------- BOOSTS --------
const boostButtons = document.querySelectorAll(".boostCard");
const boostPrices = [12, 7, 5];

boostButtons.forEach((btn, i) => {
  btn.onclick = () => {
    if (game.boosts[i]) return;
    if (game.gems < boostPrices[i]) {
      showText(t("notEnough"), "#ff4444");
      return;
    }
    game.gems -= boostPrices[i];
    game.boosts[i] = true;
    btn.classList.add("boostBought");
    showText(tArr("boostMsgs", i), "#ffd700");
    sfxBuy();
    updateUI();
    save();
  };
});

// -------- DAILY --------
function getDayStart(ts) { const d = new Date(ts); d.setHours(0,0,0,0); return d.getTime(); }

function claimDaily() {
  const today = getDayStart(Date.now());
  if (game.lastDailyClaim >= today) { showText(t("alreadyClaimed"), "#aaa"); return; }
  // FIX: сравнение по календарным дням (раньше ломалось при переводе часов)
  const daysDiff = Math.round((today - getDayStart(game.lastDailyClaim || 0)) / 86400000);
  if (game.lastDailyClaim && daysDiff === 1) game.dailyStreak++;
  else game.dailyStreak = 1;
  game.lastDailyClaim = today;
  const reward = 50 + game.dailyStreak * 50;
  game.burgerini += reward;
  game.totalEarned += reward;
  updateDailyTasks("money", reward);
  checkMilestones();
  addXP(10);
  updateUI(); save();
  showText(t("daily") + fmt(reward) + t("dailyStreak") + game.dailyStreak + ")", "#fbbf24");
  sfxAchieve();
}
const dailyBtn = $("dailyBtn");
if (dailyBtn) dailyBtn.onclick = claimDaily;

// -------- DAILY TASKS --------
function generateDailyTasks() {
  const today = getDayStart(Date.now());
  if (game.dailyTasksDate === today && game.dailyTasks) return;
  game.dailyTasksDate = today;
  game.dailyTasks = [
    { text:tArr("tasksText",0), reward:0, goal:50, progress:0, done:false, type:"clicks" },
    { text:tArr("tasksText",1), reward:0, goal:500, progress:0, done:false, type:"money" },
    { text:tArr("tasksText",2), reward:1, goal:3, progress:0, done:false, type:"upgrades" }
  ];
}

function updateDailyTasks(type, amount) {
  generateDailyTasks(); // FIX: новый день — новые задания, даже если окно не открывали
  if (!game.dailyTasks) return;
  game.dailyTasks.forEach(task => {
    if (task.done || task.type !== type) return;
    task.progress = Math.min(task.goal, task.progress + amount);
    if (task.progress >= task.goal) {
      task.done = true;
      if (task.reward > 0) {
        game.gems += task.reward;
        showText(t("taskReward") + task.reward, "#6ee7ff");
        sfxAchieve();
      } else {
        showText(t("taskDone"), "#4ade80");
      }
    }
  });
}

function renderTasks() {
  generateDailyTasks();
  const list = $("tasksList");
  list.innerHTML = "";
  game.dailyTasks.forEach(task => {
    const pct = Math.min(100, task.progress / task.goal * 100);
    const card = document.createElement("div");
    card.className = "taskCard" + (task.done ? " done" : "");
    card.innerHTML =
      '<div class="taskIcon">' + (task.done ? "✅" : "📋") + '</div>' +
      '<div class="taskInfo">' +
        '<div class="taskText">' + task.text + '</div>' +
        '<div class="taskProgress"><div class="taskFill" style="width:' + pct + '%"></div></div>' +
        '<div class="taskCounter">' + Math.min(task.progress, task.goal) + ' / ' + task.goal + '</div>' +
      '</div>' +
      '<div class="taskReward">' + (task.reward > 0 ? "💎 " + task.reward : "✓") + '</div>';
    list.appendChild(card);
  });
}

const tasksBtn = $("tasksBtn");
const tasksWin = $("tasksWindow");
const tasksOverlay = $("tasksOverlay");
if (tasksBtn) tasksBtn.onclick = () => { renderTasks(); tasksWin.classList.remove("hidden"); tasksOverlay.classList.remove("hidden"); };
if (tasksOverlay) tasksOverlay.onclick = () => { tasksWin.classList.add("hidden"); tasksOverlay.classList.add("hidden"); };
const closeTasksBtn = $("closeTasks");
if (closeTasksBtn) closeTasksBtn.onclick = () => { tasksWin.classList.add("hidden"); tasksOverlay.classList.add("hidden"); };

// -------- PRESTIGE --------
// NEW: свой модал вместо confirm()
const prestigeBtn = $("prestige");
if (prestigeBtn) {
  prestigeBtn.onclick = () => {
    const next = Math.floor(Math.sqrt(game.totalEarned / 100000)) + 1;
    if (next <= game.prestigeMult) { showText(t("needMore"), "#aaa"); return; }
    showModal(t("prestigeTitle"), t("prestigeQ") + next + t("prestigeText") + "\n" + t("prestigeNote"));
    // FIX: у престижа не было отмены, а обработчик «подтвердить» оставался на кнопке
    // и срабатывал в других окнах (например, после мини-игры). Теперь — отдельные кнопки.
    const okBtn = $("modalClose");
    okBtn.innerText = t("delete");
    okBtn.style.background = "#dc2626";
    let cancelBtn = $("modalCancel");
    if (!cancelBtn) {
      cancelBtn = document.createElement("button");
      cancelBtn.id = "modalCancel";
      cancelBtn.className = "modalBtn";
      cancelBtn.style.cssText = "background:#666;margin-top:8px";
      okBtn.parentNode.appendChild(cancelBtn);
    }
    cancelBtn.innerText = t("cancel");
    cancelBtn.style.display = "";
    const restore = () => {
      okBtn.innerText = "OK";
      okBtn.style.background = "";
      okBtn.onclick = () => modal.classList.add("hidden");
      cancelBtn.style.display = "none";
      modal.classList.add("hidden");
    };
    cancelBtn.onclick = restore;
    okBtn.onclick = () => {
      restore();
      game.prestigeMult = next;
      game.burgerini = 0; game.clickPower = 1; game.income = 0;
      upgrades.forEach(u => { u.level = 0; u.cost = u.baseCost; });
      game.gems += 5;
      document.body.className = "";
      if (next >= 2) document.body.classList.add("prestige-2");
      if (next >= 3) document.body.classList.add("prestige-3");
      updateUI(); save();
      showText(t("prestigeDone") + next + t("prestigeGems"), "#ffd700");
      sfxLevel();
    };
  };
}

// -------- ACHIEVEMENTS --------
function checkAchievements() {
  achievements.forEach(a => {
    if (a.done) return;
    if (a.get() >= a.target) {
      a.done = true;
      const aIdx = achievements.indexOf(a);
      if (!game.achDone.includes(aIdx)) game.achDone.push(aIdx); // FIX: сохраняем выполненные
      if (a.reward > 0) {
        game.gems += a.reward;
        showAchievementPopup(a.name, a.reward);
        sfxAchieve();
      } else {
        showText("🏆 " + a.name, "#ffd700");
      }
      updateUI(); save();
    }
  });
}

function showAchievementPopup(name, reward) {
  const popup = $("achievementPopup");
  $("popupTitle").innerText = name;
  $("popupReward").innerText = "💎 +" + reward;
  popup.classList.add("show");
  setTimeout(() => popup.classList.remove("show"), 3000);
}

function renderAchievements() {
  const list = $("achievementList");
  list.innerHTML = "";
  achievements.forEach(a => {
    const current = Math.min(a.get(), a.target);
    const pct = Math.min(100, current / a.target * 100);
    const card = document.createElement("div");
    card.className = "achievementCard" + (a.done ? " done" : "");
    card.innerHTML =
      '<div class="achievementCard-inner">' +
        '<div class="achievementIcon">' + (a.done ? "✅" : "🏆") + '</div>' +
        '<div class="achievementInfo">' +
          '<div class="achievementName">' + a.name + '</div>' +
          '<div class="achievementDesc">' + a.text + '</div>' +
          '<div class="achievementReward">' + (a.reward > 0 ? "💎 " + a.reward : "🏅") + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="achievementProgress"><div class="achievementFill" style="width:' + pct + '%"></div></div>' +
      '<div class="achievementCounter">' + fmt(current) + ' / ' + fmt(a.target) + '</div>';
    list.appendChild(card);
  });
}

const achBtn = $("achievements");
const achWin = $("achievementWindow");
const achOverlay = $("achievementOverlay");
if (achBtn) achBtn.onclick = () => { renderAchievements(); achWin.classList.remove("hidden"); achOverlay.classList.remove("hidden"); };
if (achOverlay) achOverlay.onclick = () => { achWin.classList.add("hidden"); achOverlay.classList.add("hidden"); };
const closeAch = $("closeAchievements");
if (closeAch) closeAch.onclick = () => { achWin.classList.add("hidden"); achOverlay.classList.add("hidden"); };

// -------- SETTINGS --------
const settingsBtn = $("settingsBtn");
const settingsWin = $("settingsWindow");
if (settingsBtn) settingsBtn.onclick = () => {
  settingsWin.classList.remove("hidden");
  updateLangButtons();
};
const closeSet = $("closeSettings");
if (closeSet) closeSet.onclick = () => settingsWin.classList.add("hidden");

const musicBtn = $("musicBtn");
const soundBtn = $("soundBtn");
function saveSoundSettings() {
  try { localStorage.setItem("Burgerini67_settings", JSON.stringify({ sound: soundOn, music: musicOn })); } catch (e) {}
}
if (musicBtn) musicBtn.onclick = () => { musicOn = !musicOn; musicBtn.innerText = musicOn ? t("musicOn") : t("musicOff"); saveSoundSettings(); };
if (soundBtn) soundBtn.onclick = () => { soundOn = !soundOn; soundBtn.innerText = soundOn ? t("soundOn") : t("soundOff"); saveSoundSettings(); };

// Language selector
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.onclick = () => {
    currentLang = btn.dataset.lang;
    game.lang = currentLang;
    applyLanguage();
    updateLangButtons();
    save();
    sfxClick();
  };
});

// Secret code
const secretInput = $("secretCode");
if (secretInput) {
  secretInput.onkeydown = (e) => {
    if (e.key === "Enter") {
      if (secretInput.value.toUpperCase() === "BURGER67") {
        game.ownedSkins[8] = true;
        game.secretUnlocked = true;
        game.activeSkin = 8;
        // FIX: skins[8] теперь существует
        const neonSkin = skins.find(s => s.id === 8);
        if (neonSkin) burger.src = neonSkin.img;
        secretInput.value = "";
        showText(t("secretFound"), "#ff00ff");
        sfxAchieve();
        checkAchievements();
        save();
      } else {
        showText(t("secretWrong"), "#aaa");
        secretInput.value = "";
      }
    }
  };
}

// Reset
const resetBtn2 = $("resetBtn");
if (resetBtn2) resetBtn2.onclick = () => {
  settingsWin.classList.add("hidden");
  $("resetModal").classList.remove("hidden");
};
const resetNo = $("resetNo");
if (resetNo) resetNo.onclick = () => $("resetModal").classList.add("hidden");
const resetYes = $("resetYes");
if (resetYes) resetYes.onclick = () => {
  window.removeEventListener("beforeunload", save);
  localStorage.removeItem("Burgerini67");
  // FIX: проверка на null
  if (player) { try { player.setData({}, true); } catch(e){} }
  location.reload();
};

// -------- MODAL --------
const modal = $("modal");
const modalTitle = $("modalTitle");
const modalText = $("modalText");
const modalClose = $("modalClose");
if (modalClose) modalClose.onclick = () => modal.classList.add("hidden");
function showModal(title, text) {
  // сброс состояния кнопок после окна престижа
  modalClose.innerText = "OK";
  modalClose.style.background = "";
  modalClose.onclick = () => modal.classList.add("hidden");
  const mc = $("modalCancel");
  if (mc) mc.style.display = "none";
  modalTitle.innerText = title;
  modalText.innerText = text;
  modal.classList.remove("hidden");
}

// -------- SKINS --------
function renderSkins() {
  const list = $("skinsList");
  list.innerHTML = "";
  // FIX: итерируем по всем 9 скинам, включая скрытый
  for (let id = 0; id < 9; id++) {
    const s = skins.find(sk => sk.id === id);
    if (!s) continue;
    // Скрытый скин не показываем если не разблокирован
    if (id === 8 && !game.secretUnlocked) continue;

    const owned = game.ownedSkins[id];
    const skinData = tArr("skinsData", id);
    const skinBonus = tArr("skinsBonus", id);
    const card = document.createElement("div");
    card.className = "skinCard" + (game.activeSkin === id ? " active" : "") + (!owned ? " locked" : "");
    let statusHtml = "", actionHtml = "";
    const bonusHtml = skinBonus ? '<div class="skinBonus">⚡ ' + skinBonus + '</div>' : "";
    if (game.activeSkin === id) {
      statusHtml = '<div class="skinStatus active">' + t("active") + '</div>';
    } else if (owned) {
      statusHtml = '<div class="skinStatus owned">' + t("owned") + '</div>';
      actionHtml = '<button class="skinBuy" data-action="select" data-id="' + id + '">' + t("select") + '</button>';
    } else {
      statusHtml = '<div class="skinStatus locked">🔒 💎 ' + s.cost + '</div>';
      actionHtml = '<button class="skinBuy" data-action="buy" data-id="' + id + '">' + t("buy") + '</button>';
    }
    card.innerHTML =
      '<div class="skinPreview"><img src="' + s.img + '" alt="' + skinData.name + '" onerror="this.parentElement.innerHTML=\'<div class=skinPlaceholder>🍔</div>\'"></div>' +
      '<div class="skinInfo">' +
        '<div class="skinName">' + skinData.name + '</div>' +
        '<div class="skinDesc">' + skinData.desc + '</div>' +
        bonusHtml + statusHtml +
      '</div>' +
      actionHtml;
    if (owned) {
      card.onclick = (e) => {
        if (e.target.closest(".skinBuy")) return;
        selectSkin(id);
      };
    }
    const btn = card.querySelector(".skinBuy");
    if (btn) {
      btn.onclick = (e) => {
        e.stopPropagation();
        if (btn.dataset.action === "select") selectSkin(id);
        else buySkin(id);
      };
    }
    list.appendChild(card);
  }
}

function buySkin(id) {
  const skin = skins.find(s => s.id === id);
  if (!skin || game.ownedSkins[id]) return;
  if (game.gems < skin.cost) { showText(t("notEnough"), "#ff4444"); return; }
  game.gems -= skin.cost;
  game.ownedSkins[id] = true;
  selectSkin(id);
  const sd = tArr("skinsData", id);
  showText(t("skinBought") + sd.name + t("skinBoughtEnd"), "#ffd700");
  sfxBuy();
  updateUI(); save();
}

function selectSkin(id) {
  const skin = skins.find(s => s.id === id);
  if (!skin || !game.ownedSkins[id]) return;
  game.activeSkin = id;
  burger.src = skin.img;
  const sd = tArr("skinsData", id);
  showText(t("skinSelected") + sd.name, "#6ee7ff");
  renderSkins();
  save();
}

function closeSkinsFn() {
  $("skinsWindow").classList.add("hidden");
  $("skinsOverlay").classList.add("hidden");
}

const playerCard = $("playerCard");
const skinsWin = $("skinsWindow");
const skinsOverlay = $("skinsOverlay");
if (playerCard) {
  playerCard.onclick = () => {
    renderSkins();
    skinsWin.classList.remove("hidden");
    skinsOverlay.classList.remove("hidden");
  };
}
if (skinsOverlay) skinsOverlay.onclick = closeSkinsFn;
const closeSkinsBtn = $("closeSkins");
if (closeSkinsBtn) closeSkinsBtn.onclick = closeSkinsFn;

function applySavedSkin() {
  // FIX: используем find вместо индекса
  const skin = skins.find(s => s.id === game.activeSkin);
  if (skin && game.ownedSkins[game.activeSkin]) {
    burger.src = skin.img;
  }
}

// -------- MINI GAME --------
let miniGameActive = false;

function startMiniGame() {
  if (miniGameActive) return;
  miniGameActive = true;
  const miniGame = $("miniGame");
  const miniArea = $("miniArea");
  const miniTimerEl = $("miniTimer");
  const miniCaughtEl = $("miniCaught");
  miniGame.classList.remove("hidden");
  miniArea.innerHTML = "";
  let caught = 0;
  let timeLeft = 10;
  miniTimerEl.innerText = timeLeft;
  miniCaughtEl.innerText = "0";
  const spawnInterval = setInterval(() => {
    const b = document.createElement("div");
    b.className = "miniBurger";
    b.innerText = "🍔";
    b.style.left = (5 + Math.random() * 85) + "%";
    b.style.animationDuration = (1 + Math.random() * 1.5) + "s";
    b.onclick = () => { caught++; miniCaughtEl.innerText = caught; b.remove(); sfxClick(); };
    miniArea.appendChild(b);
    setTimeout(() => { if (b.parentNode) b.remove(); }, 2500);
  }, 500);
  const timerInterval = setInterval(() => {
    timeLeft--;
    miniTimerEl.innerText = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(spawnInterval);
      clearInterval(timerInterval);
      endMiniGame(caught);
    }
  }, 1000);
}

function endMiniGame(caught) {
  $("miniGame").classList.add("hidden");
  miniGameActive = false;
  game.miniGamesPlayed++;
  const reward = caught >= 10 ? 1 : 0;
  game.gems += reward;
  showModal(t("miniTitle"), t("miniCaught") + caught + t("miniBurgers") + (reward ? t("miniReward") : ""));
  if (reward > 0) sfxAchieve();
  updateUI();
  save();
}

// -------- SAVE / LOAD --------
function save() {
  game.lastExit = Date.now();
  try {
    localStorage.setItem("Burgerini67", JSON.stringify({ game, upgrades }));
    // NEW: индикатор автосейва
    showSaveIndicator();
  } catch(e) {}
}

// NEW: индикатор сохранения
function showSaveIndicator() {
  let ind = $("saveIndicator");
  if (!ind) {
    ind = document.createElement("div");
    ind.id = "saveIndicator";
    ind.style.cssText = "position:fixed;bottom:10px;right:10px;font-size:14px;opacity:0;transition:opacity .3s;z-index:99999;pointer-events:none;color:#4ade80;text-shadow:0 1px 3px black";
    document.body.appendChild(ind);
  }
  ind.innerText = "💾";
  ind.style.opacity = "1";
  setTimeout(() => { ind.style.opacity = "0"; }, 1200);
}

// FIX: защита от битых/старых сохранений (NaN, недостающие массивы, 8 скинов вместо 9)
function sanitizeGame() {
  ["burgerini","gems","clickPower","income","clicks","xp","totalEarned","upgradesBought","maxCombo","miniGamesPlayed"].forEach(k => {
    if (!Number.isFinite(game[k]) || game[k] < 0) game[k] = (k === "clickPower") ? 1 : 0;
  });
  if (!Number.isFinite(game.level) || game.level < 1) game.level = 1;
  if (!Number.isFinite(game.prestigeMult) || game.prestigeMult < 1) game.prestigeMult = 1;
  if (!Array.isArray(game.boosts) || game.boosts.length < 3) game.boosts = [false, false, false];
  if (!Array.isArray(game.ownedSkins)) game.ownedSkins = [true];
  while (game.ownedSkins.length < 9) game.ownedSkins.push(false);
  game.ownedSkins[0] = true;
  if (!game.ownedSkins[game.activeSkin]) game.activeSkin = 0;
  if (!Array.isArray(game.milestonesHit)) game.milestonesHit = [];
  if (!Array.isArray(game.achDone)) game.achDone = [];
  if (game.lastExit > Date.now()) game.lastExit = Date.now(); // часы переведены назад
}

function applyDoneAchievements() {
  game.achDone.forEach(i => { if (achievements[i]) achievements[i].done = true; });
  // старые сохранения без achDone: помечаем уже достигнутые без повторной выдачи наград
  if (!game.achDoneInit) {
    achievements.forEach((a, i) => {
      if (a.get() >= a.target) { a.done = true; if (!game.achDone.includes(i)) game.achDone.push(i); }
    });
    game.achDoneInit = true;
  }
}

function loadSoundSettings() {
  try {
    const st = JSON.parse(localStorage.getItem("Burgerini67_settings") || "{}");
    if (st.sound === false) soundOn = false;
    if (st.music === false) musicOn = false;
  } catch (e) {}
}

function load() {
  const raw = localStorage.getItem("Burgerini67");
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    if (data.game) Object.assign(game, data.game);
    if (data.upgrades) {
      data.upgrades.forEach((u, i) => {
        if (upgrades[i]) {
          upgrades[i].cost  = u.cost  || upgrades[i].cost;
          upgrades[i].level = u.level || 0;
        }
      });
    }
    if (game.lang && i18n[game.lang]) currentLang = game.lang;
    sanitizeGame();
    // Сброс временных полей
    game._stormMult = 1;
    game._critBoost = 1;
    game._frozen = false;
    game._visitorBoost = 1;
    game.frenzyActive = 0;
    game.frenzyCooldown = 0;

    if (game.lastExit) {
      let secs = Math.min(Math.floor((Date.now() - game.lastExit) / 1000), 28800);
      if (secs > 10) {
        let reward = secs * game.income * game.prestigeMult;
        if (game.boosts[1]) reward *= 2;
        reward *= getSkinBonus("incomeMult") * getSkinBonus("all");
        if (game.boosts[2]) reward *= 2;
        reward *= getSkinBonus("offlineMult");
        if (reward > 0) {
          game.burgerini += reward;
          game.totalEarned += reward;
          const capped = secs >= 28800 ? t("offlineCapped") : "";
          showModal(t("offlineTitle"), t("offlineText") + fmt(reward) + " " + t("burgerini") + capped);
        }
      }
    }
  } catch(e) { console.error(e); }
}

setInterval(save, 10000);
window.addEventListener("beforeunload", save);

const saveBtn = $("save");
if (saveBtn) saveBtn.onclick = () => { save(); showText(t("saved"), "#4ade80"); };

// -------- YANDEX SDK --------
let ysdk = null, player = null;

function initYandexSDK() {
  if (typeof YaGames === "undefined") return;
  YaGames.init().then(ys => {
    ysdk = ys;
    if (!game.lang || game.lang === "ru") {
      const lang = ysdk.environment.i18n.lang;
      if (i18n[lang]) currentLang = lang;
      else if (["be","kk","uk","uz"].includes(lang)) currentLang = "ru";
      else currentLang = "en";
      game.lang = currentLang;
    }
    applyLanguage();
    updateLangButtons();
    ysdk.getPlayer({ scopes: false }).then(p => {
      player = p;
      loadCloud();
    }).catch(() => {});
  }).catch(e => console.log("SDK err", e));
}

function saveCloud() {
  if (!player) return;
  try { player.setData({ game, upgrades }, true).catch(() => {}); } catch(e){}
}

function loadCloud() {
  if (!player) return;
  player.getData().then(data => {
    if (data && data.game) {
      Object.assign(game, data.game);
      if (data.upgrades) data.upgrades.forEach((u, i) => {
        if (upgrades[i]) { upgrades[i].cost = u.cost || upgrades[i].cost; upgrades[i].level = u.level || 0; }
      });
      if (game.lang && i18n[game.lang]) currentLang = game.lang;
      game._stormMult = 1;
      game._critBoost = 1;
      game._frozen = false;
      game._visitorBoost = 1;
      sanitizeGame();
      applyDoneAchievements();
      applySavedSkin();
      applyLanguage();
      updateUI();
    }
  }).catch(() => {});
}

function showRewardedAd(onReward) {
  if (!ysdk) { if (onReward) onReward(); return; }
  ysdk.adv.showRewardedVideo({
    callbacks: {
      onRewarded: () => { if (onReward) onReward(); },
      onError: (e) => console.log("Ad err", e)
    }
  });
}

const adBtn = $("adBtn");
if (adBtn) adBtn.onclick = () => {
  if (game.adCooldown > Date.now()) {
    showText(t("adCooldown") + Math.ceil((game.adCooldown - Date.now()) / 60000) + t("adMin"), "#aaa");
    return;
  }
  showRewardedAd(() => {
    game.gems += 1;
    game.adCooldown = Date.now() + 300000;
    updateUI(); save();
    showText(t("adReward"), "#6ee7ff");
    sfxAchieve();
  });
};

setInterval(saveCloud, 30000);

// -------- PLUS BUTTONS --------
document.querySelectorAll(".plusBtn").forEach(btn => {
  btn.onclick = (e) => {
    e.stopPropagation();
    const type = btn.dataset.currency;
    if (type === "money") showModal("🪙 " + t("burgerini"), t("moneyInfo"));
    else showModal("💎", t("gemsInfo"));
  };
});

// -------- INIT --------
const hadSaveAtStart = localStorage.getItem("Burgerini67") !== null;
initYandexSDK();
loadSoundSettings();
load();
sanitizeGame();
applyDoneAchievements();
generateDailyTasks();
updateUI();
applyLanguage();
updateLangButtons();

boostButtons.forEach((btn, i) => {
  if (game.boosts[i]) btn.classList.add("boostBought");
});

applySavedSkin();

if (game.prestigeMult >= 2) document.body.classList.add("prestige-2");
if (game.prestigeMult >= 3) document.body.classList.add("prestige-3");

// FIX: приветствие затирало окно «Оффлайн доход» — теперь показывается только при первом запуске
if (!hadSaveAtStart) showModal(t("welcome"), t("welcomeText"));    