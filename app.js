const PLANETS = [
  {
    id: "sun",
    name: "太陽",
    icon: "☉",
    title: "主角意志",
    core: "自我認同、生命力、想成為誰",
    lesson: "太陽像主角光源，代表你想發光的地方與核心身份。",
    example: "班上那位總想把作品做到最像自己風格的人，常常就很能表現太陽能量。"
  },
  {
    id: "moon",
    name: "月亮",
    icon: "☽",
    title: "情緒本能",
    core: "情緒安全感、習慣反應、內在需求",
    lesson: "月亮像心的房間，代表你怎麼感受、怎麼安頓自己。",
    example: "有人壓力來時想回家窩著，也有人需要找人聊天，這就是月亮差異。"
  },
  {
    id: "mercury",
    name: "水星",
    icon: "☿",
    title: "思考使者",
    core: "思考模式、溝通方式、學習與資訊處理",
    lesson: "水星像腦中的信使，掌管你怎麼說、怎麼學、怎麼整理資訊。",
    example: "考前有人做表格統整，有人邊說邊記，都是水星在工作。"
  },
  {
    id: "venus",
    name: "金星",
    icon: "♀",
    title: "吸引力女神",
    core: "喜歡什麼、審美、關係互動、價值感",
    lesson: "金星像你的品味雷達，告訴你會被什麼吸引，也決定你如何表達喜歡。",
    example: "有些人送卡片示愛，有些人直接安排浪漫行程，金星風格就不同。"
  },
  {
    id: "mars",
    name: "火星",
    icon: "♂",
    title: "行動戰士",
    core: "行動力、慾望、怒氣、競爭方式",
    lesson: "火星像戰鬥引擎，決定你怎麼出手、怎麼爭取、怎麼面對衝突。",
    example: "有人先衝再說，有人先布局再進攻，差別常來自火星。"
  },
  {
    id: "jupiter",
    name: "木星",
    icon: "♃",
    title: "擴張導師",
    core: "成長、信念、幸運、世界觀",
    lesson: "木星像放大鏡與老師，會擴張你願意相信與投資的方向。",
    example: "有人透過旅行打開視野，有人靠進修找到舞台，這是木星在推進。"
  },
  {
    id: "saturn",
    name: "土星",
    icon: "♄",
    title: "規則守門人",
    core: "責任、限制、耐力、成熟課題",
    lesson: "土星像嚴師與關卡，逼你練基本功，也讓你慢慢長出真本事。",
    example: "明明想快，卻一直被要求重做直到穩定，這常是土星的教育。"
  },
  {
    id: "uranus",
    name: "天王星",
    icon: "♅",
    title: "革命雷電",
    core: "突破、創新、自由、突發改變",
    lesson: "天王星像突然劈下的靈感閃電，要你跳出舊規則。",
    example: "有人突然改系、改工作路線，卻因此找到真正的自己，就是天王星感。"
  },
  {
    id: "neptune",
    name: "海王星",
    icon: "♆",
    title: "夢境潮汐",
    core: "想像、靈感、共感、迷霧與理想",
    lesson: "海王星像一片霧海，帶來浪漫與感受力，也可能讓界線變模糊。",
    example: "你很會感受氣氛與靈感，但有時也容易理想化對方，這就是海王星。"
  },
  {
    id: "pluto",
    name: "冥王星",
    icon: "♇",
    title: "深層變形者",
    core: "控制、蛻變、權力、深層心理",
    lesson: "冥王星像地下熔岩，雖然不總是顯眼，卻能把人生徹底重塑。",
    example: "經歷重大失敗後完全換了活法，這種重生感常帶著冥王星氣息。"
  }
];

const HOUSES = [
  ["第一宮", "自我表現", "外在氣場、第一印象、做事起手式", "別人最先看到你的樣子"],
  ["第二宮", "資源與價值", "金錢、能力、穩定感、擁有感", "你怎麼建立踏實與安全"],
  ["第三宮", "學習與交流", "說話、思考、兄弟姊妹、日常資訊", "你每天如何接收與輸出資訊"],
  ["第四宮", "家庭與根基", "家、情緒根基、內在基地、私領域", "你回到內心時會靠什麼安定"],
  ["第五宮", "創造與玩樂", "戀愛、舞台、創作、孩子氣、表現欲", "你如何玩得開心又有存在感"],
  ["第六宮", "工作與日常", "例行事務、健康、服務、細節管理", "你怎麼把事情落實到每天"],
  ["第七宮", "伴侶與合作", "一對一關係、伴侶、客戶、鏡像互動", "你如何在關係裡看見自己"],
  ["第八宮", "深層連結", "共享資源、信任、危機、轉化、心理深度", "你如何面對控制、失去與蛻變"],
  ["第九宮", "信念與遠方", "高等學習、旅行、哲學、世界觀", "你如何擴大生命視角"],
  ["第十宮", "成就與名聲", "事業、社會角色、責任、目標", "你想在世界留下什麼位置"],
  ["第十一宮", "社群與願景", "朋友、團隊、未來藍圖、共同理想", "你如何與群體共創未來"],
  ["第十二宮", "潛意識與療癒", "隱藏面、夢境、退隱、慈悲、放下", "你如何和看不見的自己相處"]
];

const SIGNS = [
  ["牡羊座", "直接衝鋒", "快、直、主動、先做再修正", "行動像先鋒隊長"],
  ["金牛座", "穩定累積", "慢、穩、重感官、重安全", "節奏像把成果一層層做厚"],
  ["雙子座", "靈活切換", "好奇、快速、擅交流、擅拆解", "像同時開很多聊天視窗"],
  ["巨蟹座", "情感守護", "敏感、照顧、保護、記憶強", "像把感受與人放進殼裡珍惜"],
  ["獅子座", "舞台發光", "自信、戲劇感、表現欲、熱情", "像自然會走到聚光燈中央"],
  ["處女座", "精準修整", "分析、整理、服務、改善", "像把細節一一校準的工匠"],
  ["天秤座", "關係平衡", "協調、美感、比較、對話", "像在人與人之間調整光線與距離"],
  ["天蠍座", "深度滲透", "專注、強烈、洞察、控制與轉化", "像一眼看進事情最核心"],
  ["射手座", "冒險擴張", "自由、信念、探索、遠方", "像把人生當成地圖去開圖"],
  ["摩羯座", "結構攀登", "紀律、耐力、現實、成就", "像慢慢爬上山頂的登山者"],
  ["水瓶座", "創新跳脫", "理性、前衛、獨特、群體意識", "像帶著新系統來更新世界"],
  ["雙魚座", "感受流動", "柔軟、想像、共感、浪漫", "像把邊界化成一片海"]
];

const ASPECTS = [
  ["合相", "0°", "力量混在一起", "兩顆行星像站在同一格，主題會很強烈也很直接。", "這種人常把兩種特質一起活出來，幾乎分不開。"],
  ["對分相", "180°", "拉扯與鏡像", "兩顆行星像站在天秤兩端，會感到對立，但也能互補。", "常見情況是先覺得矛盾，練久後反而學會平衡。"],
  ["四分相", "90°", "摩擦推進", "兩顆行星互相卡住，帶來壓力，也逼你成長。", "像打怪時被逼練等，雖然累，卻最能養出實力。"],
  ["三分相", "120°", "自然流動", "兩顆行星合作順手，天賦感明顯，但也要避免太安逸。", "這類人常覺得某些能力用起來特別自然。"],
  ["六分相", "60°", "合作機會", "兩顆行星之間有好機會，只要主動用，就會形成助力。", "像隊友願意配合你，但你要先伸手合作。"]
];

const THEMES = [
  "①多巴胺色",
  "②多巴胺遊戲化上癮",
  "③玻璃擬態",
  "④電影級攝影棚拍等級燈光背景",
  "⑤多巴胺玻璃擬態",
  "⑥賽博龐克霓紅",
  "⑦RPG遊戲化",
  "⑧多巴胺RPG遊戲化上癮",
  "⑨多巴胺玻璃擬態",
  "⑩超現實夢境",
  "⑪3D果凍質感",
  "⑫元宇宙空間",
  "⑬神性降臨（Divine Myth Style）",
  "⑭浮空島視覺",
  "⑮3D宇宙星系星雲",
  "⑯3D液態金屬",
  "⑰3D數據流光",
  "⑱超飽和色爆",
  "⑲3D宇宙星系星雲",
  "⑳3D新擬物"
];

const MONSTERS = [
  "果凍史萊姆",
  "糖霓虹獸",
  "玻璃幻影鳥",
  "聚光攝影魔偶",
  "炫彩泡泡龍",
  "霓虹機甲狼",
  "像素哥布林王",
  "多巴胺火焰獸",
  "鏡面魔晶蛇",
  "夢境飛魚后",
  "果凍巨靈",
  "元宇宙守門人",
  "神殿審判翼獅",
  "浮空島古龍",
  "星雲吞光獸",
  "液態金屬泰坦",
  "數據流光霸者",
  "超飽和裂界王",
  "銀河闇核皇",
  "最終魔王 星冕深淵龍"
];

const SPELLBOOK = [
  { id: "spark", name: "星火術", unlock: 2, mp: 4, power: 18, description: "把星火凝聚成直線光束，快速轟擊敵人。" },
  { id: "frost", name: "霜鏡術", unlock: 4, mp: 6, power: 24, description: "凍結空氣生成冰晶鏡面，造成更高傷害。" },
  { id: "nova", name: "流光新星", unlock: 7, mp: 9, power: 32, description: "釋放旋轉星環，把敵人包進爆裂光圈。" },
  { id: "meteor", name: "彗星墜擊", unlock: 11, mp: 12, power: 42, description: "從高空召喚彗星碎片，落下連段爆擊。" },
  { id: "nebula", name: "星雲審判", unlock: 15, mp: 16, power: 54, description: "召喚星雲渦流，把怪物壓進深空能量中。" },
  { id: "cosmos", name: "宇宙終焰", unlock: 20, mp: 22, power: 70, description: "終局級禁咒，將全部星光壓縮後一次釋放。" }
];

const STORAGE_KEY = "astro-rpg-academy-progress";
const LESSONS_PER_PLANET = 12 + 12 + 45;
const TOTAL_LESSONS = PLANETS.length * LESSONS_PER_PLANET;
const LEVEL_STEPS = Math.ceil(TOTAL_LESSONS / 19);

const state = {
  selectedPlanet: PLANETS[0].id,
  activeView: "houses",
  aspectPlanet: "all",
  aspectType: "all",
  seen: loadProgress(),
  lastLevel: 1,
  soundEnabled: true,
  audioReady: false,
  battle: null
};

const homeScreen = document.querySelector("#homeScreen");
const planetScreen = document.querySelector("#planetScreen");
const planetGrid = document.querySelector("#planetGrid");
const questList = document.querySelector("#questList");
const themeTrack = document.querySelector("#themeTrack");
const lessonGrid = document.querySelector("#lessonGrid");
const tabBar = document.querySelector("#tabBar");
const aspectToolbar = document.querySelector("#aspectToolbar");
const aspectPlanetFilter = document.querySelector("#aspectPlanetFilter");
const aspectTypeFilter = document.querySelector("#aspectTypeFilter");
const planetTitle = document.querySelector("#planetTitle");
const planetDescription = document.querySelector("#planetDescription");
const planetKicker = document.querySelector("#planetKicker");
const planetProgressText = document.querySelector("#planetProgressText");
const streamTitle = document.querySelector("#streamTitle");
const streamText = document.querySelector("#streamText");
const levelLabel = document.querySelector("#levelLabel");
const themeLabel = document.querySelector("#themeLabel");
const knowledgeCount = document.querySelector("#knowledgeCount");
const planetMastery = document.querySelector("#planetMastery");
const xpFill = document.querySelector("#xpFill");
const topHud = document.querySelector(".top-hud");
const introOverlay = document.querySelector("#introOverlay");
const battleOverlay = document.querySelector("#battleOverlay");
const battleKicker = document.querySelector("#battleKicker");
const battleTitle = document.querySelector("#battleTitle");
const battleText = document.querySelector("#battleText");
const heroSprite = document.querySelector("#heroSprite");
const monsterName = document.querySelector("#monsterName");
const monsterSprite = document.querySelector("#monsterSprite");
const monsterRole = document.querySelector("#monsterRole");
const heroFighter = document.querySelector("#heroFighter");
const monsterFighter = document.querySelector("#monsterFighter");
const heroHpText = document.querySelector("#heroHpText");
const heroMpText = document.querySelector("#heroMpText");
const monsterHpText = document.querySelector("#monsterHpText");
const heroHpBar = document.querySelector("#heroHpBar");
const heroMpBar = document.querySelector("#heroMpBar");
const monsterHpBar = document.querySelector("#monsterHpBar");
const battlePhase = document.querySelector("#battlePhase");
const battleLog = document.querySelector("#battleLog");
const attackButton = document.querySelector("#attackButton");
const toggleMagicButton = document.querySelector("#toggleMagicButton");
const spellMenu = document.querySelector("#spellMenu");
const battleReward = document.querySelector("#battleReward");
const slashEffect = document.querySelector("#slashEffect");
const spellEffect = document.querySelector("#spellEffect");
const themeTransition = document.querySelector("#themeTransition");
const transitionKicker = document.querySelector("#transitionKicker");
const transitionTitle = document.querySelector("#transitionTitle");
const collapseHudButton = document.querySelector("#collapseHudButton");
const expandHudButton = document.querySelector("#expandHudButton");
const soundToggleButton = document.querySelector("#soundToggleButton");
const lessonModal = document.querySelector("#lessonModal");
const lessonBadge = document.querySelector("#lessonBadge");
const lessonTitle = document.querySelector("#lessonTitle");
const lessonSummary = document.querySelector("#lessonSummary");
const lessonTeach = document.querySelector("#lessonTeach");
const lessonExample = document.querySelector("#lessonExample");
const lessonTips = document.querySelector("#lessonTips");

const PIXEL_PATTERNS = {
  hero: [
    "0000011111000000",
    "0000122222100000",
    "0001233333210000",
    "0001234433210000",
    "0000122222100000",
    "0000135531000000",
    "0001256655210000",
    "0001266666210000",
    "0012566666521000",
    "0012566666521110",
    "0001256675217771",
    "0000125572100771",
    "0000015511000771",
    "0000010011007700",
    "0000100000107000",
    "0000000000000000"
  ],
  slime: [
    "0001111111000000",
    "0011222222100000",
    "0112222222210000",
    "0122333332211000",
    "1223333333322100",
    "1233344433332210",
    "1233444444333210",
    "1233444444333210",
    "0123344444332100",
    "0012333333321000",
    "0112330033211000",
    "1123300003321100",
    "1223000000332210",
    "0122000000222100",
    "0011000000111000",
    "0000000000000000"
  ],
  bat: [
    "0001000000001000",
    "0011100000011100",
    "0112211001122110",
    "1222222112222221",
    "1222222222222221",
    "0122233333222210",
    "0012334444332100",
    "0112334444332110",
    "1222334444332221",
    "0122233443332210",
    "0012223333222100",
    "0112100000012110",
    "1221000000001221",
    "0110000000000110",
    "0010000000000100",
    "0000000000000000"
  ],
  knight: [
    "0000111111000000",
    "0001222222100000",
    "0012233322210000",
    "0012334433210000",
    "0012334433210000",
    "0001222222100000",
    "0001232232100000",
    "0011222222110000",
    "0122333333221000",
    "0123344433321000",
    "0012334433210000",
    "0012230032210000",
    "0112200002211000",
    "1221000000122100",
    "0110000000011000",
    "0000000000000000"
  ],
  golem: [
    "0001110011100000",
    "0012221122210000",
    "0122233333221000",
    "1223333333332100",
    "1233344444333210",
    "1233444444433210",
    "1223444344432210",
    "0123443334432100",
    "0012333333321000",
    "0112230033221100",
    "1222300000332210",
    "1223001100032210",
    "0122001100222100",
    "0011000000111000",
    "0001000000010000",
    "0000000000000000"
  ],
  dragon: [
    "0000111111110000",
    "0001222222221000",
    "0012233333322100",
    "0122334444333210",
    "1223344444443321",
    "1233444434444321",
    "1234444333444321",
    "1234443333344321",
    "0123443333343210",
    "0012333333332100",
    "0112230003322110",
    "1222300010333221",
    "0122001110022210",
    "0011001010011100",
    "0000100000001000",
    "0000000000000000"
  ]
};

const MONSTER_COLORS = [
  ["transparent", "#4b2b0f", "#71f79f", "#21c48b", "#ffffff"],
  ["transparent", "#3a2046", "#ff72c2", "#8f63ff", "#fff6aa"],
  ["transparent", "#2f3757", "#8ed6ff", "#4a8eff", "#ffffff"],
  ["transparent", "#493120", "#ffc072", "#ff7d57", "#fff2c4"],
  ["transparent", "#212852", "#6cf5ff", "#1ea8ff", "#ffffff"],
  ["transparent", "#341336", "#ff5fcf", "#7a48ff", "#ffe46b"],
  ["transparent", "#43311f", "#d7b478", "#8c5b26", "#fff5e1"],
  ["transparent", "#501632", "#ff6a6a", "#ffb11b", "#fff485"],
  ["transparent", "#31466c", "#a4f6ff", "#71c8ff", "#ffffff"],
  ["transparent", "#47315e", "#ffb9d9", "#86a3ff", "#ffffff"],
  ["transparent", "#63386f", "#ff99df", "#c47cff", "#ffffff"],
  ["transparent", "#263c50", "#8ff4ff", "#36d2c1", "#ffffff"],
  ["transparent", "#594620", "#ffd58a", "#d3a33b", "#fff9db"],
  ["transparent", "#2e496e", "#b4f8ff", "#56c0ff", "#ffffff"],
  ["transparent", "#251c50", "#8cb8ff", "#8c74ff", "#ffffff"],
  ["transparent", "#5d6775", "#d9e1ea", "#9aa8b9", "#ffffff"],
  ["transparent", "#163f5e", "#7eeeff", "#2fb6ff", "#ffffff"],
  ["transparent", "#5b2038", "#ff7f7f", "#ff3b5c", "#fff2a8"],
  ["transparent", "#231f4a", "#9ad8ff", "#ff88ff", "#ffffff"],
  ["transparent", "#28111f", "#ff715a", "#6f1f9e", "#ffe98d"]
];

const HERO_COLORS = [
  "transparent",
  "#2c2347",
  "#f9d6b7",
  "#171717",
  "#ffffff",
  "#f5c84c",
  "#5e88ff",
  "#ff694b"
];

let audioContext;
let transitionTimer;
let battleTimer;

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.seen));
}

function getPlanet(planetId) {
  return PLANETS.find((planet) => planet.id === planetId);
}

function getLevel(count) {
  if (count >= TOTAL_LESSONS) return 20;
  return Math.min(19, Math.floor(count / LEVEL_STEPS) + 1);
}

function getLevelTitle(level) {
  if (level >= 20) return "星盤傳說勇者";
  if (level >= 16) return "星界大導師";
  if (level >= 11) return "相位戰術師";
  if (level >= 6) return "宮位冒險家";
  return "新手觀星者";
}

function getXPPercent(count) {
  if (count >= TOTAL_LESSONS) return 100;
  const currentLevel = getLevel(count);
  const levelStart = (currentLevel - 1) * LEVEL_STEPS;
  const levelEnd = currentLevel * LEVEL_STEPS;
  return ((count - levelStart) / (levelEnd - levelStart)) * 100;
}

function countPlanetProgress(planetId) {
  return state.seen.filter((key) => key.startsWith(`${planetId}|`)).length;
}

function countMasteredPlanets() {
  return PLANETS.filter((planet) => countPlanetProgress(planet.id) === LESSONS_PER_PLANET).length;
}

function getUnlearnedPlanet() {
  return PLANETS.find((planet) => countPlanetProgress(planet.id) < LESSONS_PER_PLANET) || PLANETS[0];
}

function updateSoundButton() {
  soundToggleButton.textContent = state.soundEnabled ? "音效開啟" : "音效關閉";
}

function ensureAudioReady() {
  if (!state.soundEnabled) return false;
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  state.audioReady = audioContext.state === "running";
  return state.audioReady;
}

function playTone(freq, start, duration, type, gainValue) {
  if (!ensureAudioReady()) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

function playBattleSound(level, finalClear) {
  if (!ensureAudioReady()) return;
  const now = audioContext.currentTime + 0.02;
  const levelScale = [440, 554.37, 659.25, 880];
  levelScale.forEach((freq, index) => {
    playTone(freq, now + index * 0.08, 0.18, "square", 0.08);
  });
  playTone(140 + level * 4, now, 0.12, "triangle", 0.05);
  playTone(110 + level * 3, now + 0.14, 0.16, "sawtooth", 0.04);

  if (finalClear) {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
      playTone(freq, now + 0.5 + index * 0.1, 0.32, "triangle", 0.09);
    });
  }
}

function getMonsterType(level, finalClear) {
  if (finalClear || level >= 20) return "dragon";
  if (level >= 16) return "dragon";
  if (level >= 11) return "golem";
  if (level >= 6) return "knight";
  if (level >= 3) return "bat";
  return "slime";
}

function buildHeroSvg() {
  const pixels = [];
  PIXEL_PATTERNS.hero.forEach((row, y) => {
    row.split("").forEach((cell, x) => {
      const paletteIndex = Number(cell);
      if (!paletteIndex) return;
      pixels.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${HERO_COLORS[paletteIndex]}"/>`);
    });
  });

  return `
    <svg viewBox="-2 -2 20 20" role="img" aria-label="pixel hero" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="hero-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="0.5" stdDeviation="0.75" flood-color="#ffe46b" flood-opacity="0.65"/>
        </filter>
      </defs>
      <rect x="-2" y="-2" width="20" height="20" rx="3" fill="rgba(255,255,255,0.03)"/>
      <circle cx="8" cy="8" r="8" fill="#ffe46b" opacity="0.14"/>
      <g filter="url(#hero-glow)">${pixels.join("")}</g>
    </svg>
  `;
}

function buildMonsterSvg(level, finalClear) {
  const type = getMonsterType(level, finalClear);
  const pattern = PIXEL_PATTERNS[type];
  const colors = MONSTER_COLORS[Math.max(0, Math.min(level - 1, MONSTER_COLORS.length - 1))];
  const pixels = [];

  pattern.forEach((row, y) => {
    row.split("").forEach((cell, x) => {
      const paletteIndex = Number(cell);
      if (!paletteIndex) return;
      pixels.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${colors[paletteIndex]}"/>`);
    });
  });

  const aura = finalClear ? "#ffcf5a" : colors[3];
  return `
    <svg viewBox="-2 -2 20 20" role="img" aria-label="pixel monster" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="0.5" stdDeviation="0.8" flood-color="${aura}" flood-opacity="0.65"/>
        </filter>
      </defs>
      <rect x="-2" y="-2" width="20" height="20" rx="3" fill="rgba(255,255,255,0.03)"/>
      <circle cx="8" cy="8" r="8" fill="${aura}" opacity="0.12"/>
      <g filter="url(#glow)">${pixels.join("")}</g>
    </svg>
  `;
}

function renderMonsterSprite(level, finalClear) {
  monsterSprite.innerHTML = buildMonsterSvg(level, finalClear);
}

function renderHeroSprite() {
  heroSprite.innerHTML = buildHeroSvg();
}

function playThemeTransition(level, finalClear) {
  clearTimeout(transitionTimer);
  transitionKicker.textContent = finalClear ? "Final Gate Open" : `Theme Shift Lv.${level}`;
  transitionTitle.textContent = finalClear
    ? "魔王城開門，最終決戰開始"
    : `新主題解鎖：${THEMES[level - 1]}`;
  themeTransition.classList.remove("hidden");
  transitionTimer = window.setTimeout(() => {
    themeTransition.classList.add("hidden");
  }, 1100);
}

function getUnlockedSpells(level) {
  return SPELLBOOK.filter((spell) => level >= spell.unlock);
}

function buildBattle(level, finalClear) {
  const hero = {
    maxHp: 64 + level * 10,
    hp: 64 + level * 10,
    maxMp: 14 + level * 5,
    mp: 14 + level * 5
  };

  const monster = {
    name: MONSTERS[level - 1],
    maxHp: finalClear ? 180 : 42 + level * 14,
    hp: finalClear ? 180 : 42 + level * 14,
    power: finalClear ? 24 : 8 + level * 2
  };

  const unlockedSpell = SPELLBOOK.find((spell) => spell.unlock === level) || null;

  return {
    level,
    finalClear,
    hero,
    monster,
    spells: getUnlockedSpells(level),
    unlockedSpell,
    logs: [
      { side: "system", text: finalClear ? "魔王現身，最終決戰開始。" : `${monster.name} 擋在升級之路前方。` },
      { side: "system", text: "請選擇指令：武器攻擊或消耗 MP 發動魔法。" }
    ],
    phase: "player",
    over: false,
    rewardText: ""
  };
}

function addBattleLog(side, text) {
  if (!state.battle) return;
  state.battle.logs.push({ side, text });
  renderBattleUI();
}

function setBattleActionState(disabled) {
  attackButton.disabled = disabled;
  toggleMagicButton.disabled = disabled;
  spellMenu.querySelectorAll("button").forEach((button) => {
    button.disabled = disabled || button.dataset.disabled === "true";
  });
}

function renderBattleUI() {
  if (!state.battle) return;
  const { hero, monster, spells, logs, phase, over, rewardText } = state.battle;
  heroHpText.textContent = `${hero.hp} / ${hero.maxHp}`;
  heroMpText.textContent = `${hero.mp} / ${hero.maxMp}`;
  monsterHpText.textContent = `${monster.hp} / ${monster.maxHp}`;
  heroHpBar.style.width = `${Math.max(0, (hero.hp / hero.maxHp) * 100)}%`;
  heroMpBar.style.width = `${Math.max(0, (hero.mp / hero.maxMp) * 100)}%`;
  monsterHpBar.style.width = `${Math.max(0, (monster.hp / monster.maxHp) * 100)}%`;
  monsterName.textContent = monster.name;
  monsterRole.textContent = over ? "被擊倒的魔物" : phase === "enemy" ? "正在反擊的魔物" : "守關怪物";
  battlePhase.textContent = over ? "戰鬥結束" : phase === "player" ? "你的回合" : "敵人回合";
  battleLog.innerHTML = logs.map((entry) => `<div class="battle-line ${entry.side}">${entry.text}</div>`).join("");
  battleLog.scrollTop = battleLog.scrollHeight;
  spellMenu.innerHTML = spells.map((spell) => {
    const canCast = hero.mp >= spell.mp && !over;
    return `
      <button class="spell-button" type="button" data-spell="${spell.id}" data-disabled="${canCast ? "false" : "true"}" ${canCast ? "" : "disabled"}>
        <strong>${spell.name} ・ MP ${spell.mp}</strong>
        <span>${spell.description}</span>
      </button>
    `;
  }).join("");
  battleReward.classList.toggle("hidden", !rewardText);
  battleReward.innerHTML = rewardText;
  battleText.textContent = over
    ? state.battle.finalClear
      ? "魔王戰勝利。你已經把整個星盤學院徹底破關。"
      : `升級戰勝利。Lv.${state.battle.level} 的世界與戰技已正式解鎖。`
    : "選擇你的行動，讓勇者把這次升級真正打下來。";
  closeBattleButton.classList.toggle("hidden", !over);
  setBattleActionState(over || phase !== "player");
}

function resetBattleEffects() {
  heroFighter.classList.remove("attack", "cast", "hit");
  monsterFighter.classList.remove("attack", "cast", "hit");
  document.querySelector(".battle-effects").classList.remove("slash-active", "spell-active");
}

function animateBattleAction(type) {
  resetBattleEffects();
  if (type === "attack") {
    heroFighter.classList.add("attack");
    monsterFighter.classList.add("hit");
    document.querySelector(".battle-effects").classList.add("slash-active");
  } else if (type === "magic") {
    heroFighter.classList.add("cast");
    monsterFighter.classList.add("hit");
    document.querySelector(".battle-effects").classList.add("spell-active");
  } else if (type === "enemy") {
    monsterFighter.classList.add("attack");
    heroFighter.classList.add("hit");
  }

  window.setTimeout(resetBattleEffects, 520);
}

function playActionSound(type) {
  if (!ensureAudioReady()) return;
  const now = audioContext.currentTime + 0.02;
  if (type === "attack") {
    playTone(196, now, 0.08, "square", 0.05);
    playTone(110, now + 0.04, 0.12, "sawtooth", 0.04);
  } else if (type === "magic") {
    [523.25, 659.25, 783.99].forEach((freq, index) => {
      playTone(freq, now + index * 0.05, 0.16, "triangle", 0.05);
    });
  } else if (type === "enemy") {
    playTone(146.83, now, 0.12, "square", 0.05);
  } else if (type === "win") {
    [523.25, 659.25, 783.99, 987.77].forEach((freq, index) => {
      playTone(freq, now + index * 0.06, 0.18, "triangle", 0.06);
    });
  }
}

function finishBattle() {
  const { unlockedSpell, finalClear } = state.battle;
  state.battle.over = true;
  state.battle.phase = "done";
  if (unlockedSpell) {
    state.battle.rewardText = `<strong>新魔法習得：</strong>${unlockedSpell.name} 解鎖。之後的升級戰你可以消耗 MP 使用它。`;
    addBattleLog("system", `勇者學會了新魔法「${unlockedSpell.name}」。`);
  } else if (finalClear) {
    state.battle.rewardText = "<strong>最終獎勵：</strong>你已完成十行星、十二宮、十二星座與全部主要相位的 RPG 學習旅程。";
  } else {
    state.battle.rewardText = "<strong>戰利品：</strong>主題世界切換成功，勇者的戰鬥經驗也一併提升。";
  }
  playActionSound("win");
  renderBattleUI();
}

function enemyTurn() {
  if (!state.battle || state.battle.over) return;
  state.battle.phase = "enemy";
  renderBattleUI();

  window.setTimeout(() => {
    if (!state.battle || state.battle.over) return;
    animateBattleAction("enemy");
    playActionSound("enemy");
    const damage = Math.min(state.battle.monster.power + Math.floor(state.battle.level * 1.2), state.battle.hero.hp - 1);
    if (damage > 0) {
      state.battle.hero.hp -= damage;
      addBattleLog("enemy", `${state.battle.monster.name} 反擊，勇者受到 ${damage} 點傷害。`);
    } else {
      addBattleLog("system", "升級之光守住了最後一絲生命，勇者沒有倒下。");
    }
    state.battle.phase = "player";
    renderBattleUI();
  }, 720);
}

function performAttack() {
  if (!state.battle || state.battle.over || state.battle.phase !== "player") return;
  state.battle.phase = "animating";
  renderBattleUI();
  animateBattleAction("attack");
  playActionSound("attack");
  const damage = 12 + state.battle.level * 3 + Math.floor((state.battle.level % 4) * 2);
  window.setTimeout(() => {
    if (!state.battle) return;
    state.battle.monster.hp = Math.max(0, state.battle.monster.hp - damage);
    addBattleLog("hero", `勇者揮出武器攻擊，對 ${state.battle.monster.name} 造成 ${damage} 點傷害。`);
    if (state.battle.monster.hp <= 0) {
      finishBattle();
      return;
    }
    enemyTurn();
  }, 420);
}

function castSpell(spellId) {
  if (!state.battle || state.battle.over || state.battle.phase !== "player") return;
  const spell = state.battle.spells.find((item) => item.id === spellId);
  if (!spell || state.battle.hero.mp < spell.mp) return;
  state.battle.phase = "animating";
  state.battle.hero.mp -= spell.mp;
  renderBattleUI();
  animateBattleAction("magic");
  playActionSound("magic");
  const damage = spell.power + state.battle.level * 2;
  window.setTimeout(() => {
    if (!state.battle) return;
    state.battle.monster.hp = Math.max(0, state.battle.monster.hp - damage);
    addBattleLog("hero", `勇者詠唱「${spell.name}」，消耗 ${spell.mp} MP，造成 ${damage} 點魔法傷害。`);
    if (state.battle.monster.hp <= 0) {
      finishBattle();
      return;
    }
    enemyTurn();
  }, 520);
}

function buildHouseLesson(planet, house, index) {
  const key = `${planet.id}|house|${index}`;
  const title = `${planet.name}落${house[0]}`;
  const summary = `${planet.name}代表${planet.core}；${house[0]}代表${house[1]}。合在一起時，會讓這顆行星的力量主要在「${house[2]}」被看見。`;
  const teach = `老師會這樣教：先把${planet.name}看成「${planet.title}」，再把${house[0]}看成「${house[3]}」。所以${title}的人，會把${planet.core}帶進${house[1]}。換句話說，這不是單純有某個特質，而是這個人會在這個人生領域特別想表現、感受或處理${planet.name}的主題。`;
  const example = `例子：如果一位學生是${title}，他在面對${house[1]}情境時，會自然啟動${planet.name}風格。像是遇到${house[1]}任務時，會以「${planet.lesson}」的方式出現，別人也最容易在這個場景感受到他的特色。`;
  const tips = [
    `背法：行星回答「用什麼能量」，宮位回答「在哪個舞台」。`,
    `判讀時先抓${planet.name}核心，再問這個核心被放到${house[0]}後會怎麼表現。`,
    `${house[0]}若是生活主場，${planet.name}就會在那裡特別有戲。`
  ];
  return {
    key,
    type: "houses",
    badge: house[0],
    title,
    summary,
    teach,
    example,
    tips
  };
}

function buildSignLesson(planet, sign, index) {
  const key = `${planet.id}|sign|${index}`;
  const title = `${planet.name}在${sign[0]}`;
  const summary = `${planet.name}代表${planet.core}；${sign[0]}代表「${sign[1]}」的表現風格。所以這顆行星會用${sign[2]}的方式運作。`;
  const teach = `老師會這樣講：行星像演員，星座像演法。${title}不是說這顆行星變成另一顆，而是它表達自己的方式染上了${sign[0]}氣質。也就是說，當你在使用${planet.name}能量時，常會透過「${sign[3]}」的節奏表現出來。`;
  const example = `例子：${title}的人在需要啟動${planet.name}時，會傾向用${sign[1]}的方式處理。若是${planet.name}代表喜歡與行動，他就不只是有這份需求，而是會以${sign[2]}的風格去說、去愛、去做。`;
  const tips = [
    `背法：行星是功能，星座是口氣與風格。`,
    `同樣是${planet.name}，落不同星座時，表達方式會完全不同。`,
    `判讀關鍵：先想「這股能量想做什麼」，再想「它用什麼風格做」。`
  ];
  return {
    key,
    type: "signs",
    badge: sign[0],
    title,
    summary,
    teach,
    example,
    tips
  };
}

function buildAspectLesson(planet, otherPlanet, aspect, aspectIndex) {
  const key = `${planet.id}|aspect|${otherPlanet.id}|${aspectIndex}`;
  const title = `${planet.name}與${otherPlanet.name}${aspect[0]}`;
  const summary = `${planet.name}掌管${planet.core}，${otherPlanet.name}掌管${otherPlanet.core}。當兩者形成${aspect[0]}（${aspect[1]}）時，主題是「${aspect[2]}」。`;
  const teach = `老師會這樣拆解：先看${planet.name}想做什麼，再看${otherPlanet.name}帶來什麼需求。${aspect[0]}表示這兩股能量之間的互動方式。${aspect[3]} 因此${title}的人，在做決定時，常會同時感受到「${planet.core}」和「${otherPlanet.core}」正在彼此影響。`;
  const example = `例子：一位有${title}的學生，面對團隊報告時，可能一邊想照著${planet.name}的本能行動，一邊又會被${otherPlanet.name}的主題拉住或幫助。${aspect[4]} 所以他的人生功課，會在這兩顆行星之間慢慢練出平衡與運用。`;
  const tips = [
    `背法：相位回答「兩顆行星是合作、拉扯，還是撞擊」。`,
    `先判斷兩顆行星各自的功能，再加上相位性質，解讀就會清楚。`,
    `${aspect[0]}不只影響個性，也常影響做選擇時的內心劇場。`
  ];
  return {
    key,
    type: "aspects",
    badge: `${otherPlanet.name} × ${aspect[0]}`,
    title,
    summary,
    teach,
    example,
    tips
  };
}

function getLessonsForPlanet(planetId, view) {
  const planet = getPlanet(planetId);

  if (view === "houses") {
    return HOUSES.map((house, index) => buildHouseLesson(planet, house, index + 1));
  }

  if (view === "signs") {
    return SIGNS.map((sign, index) => buildSignLesson(planet, sign, index + 1));
  }

  const pairs = PLANETS.filter((item) => item.id !== planet.id).flatMap((otherPlanet) =>
    ASPECTS.map((aspect, index) => buildAspectLesson(planet, otherPlanet, aspect, index + 1))
  );

  return pairs.filter((lesson) => {
    const matchesPlanet = state.aspectPlanet === "all" || lesson.title.includes(state.aspectPlanet);
    const matchesType = state.aspectType === "all" || lesson.title.includes(state.aspectType);
    return matchesPlanet && matchesType;
  });
}

function renderHUD() {
  const count = state.seen.length;
  const level = getLevel(count);
  state.lastLevel = level;
  document.body.dataset.theme = `theme-${level}`;
  levelLabel.textContent = `Lv.${level} ${getLevelTitle(level)}`;
  themeLabel.textContent = THEMES[level - 1];
  knowledgeCount.textContent = `${count} / ${TOTAL_LESSONS} 知識`;
  planetMastery.textContent = `已完成 ${countMasteredPlanets()} / ${PLANETS.length} 行星`;
  xpFill.style.width = `${Math.max(6, getXPPercent(count))}%`;
}

function renderThemeTrack() {
  const level = getLevel(state.seen.length);
  themeTrack.innerHTML = THEMES.map((theme, index) => {
    const stage = index + 1;
    const classes = [
      "theme-chip",
      stage < level ? "done" : "",
      stage === level ? "current" : ""
    ].filter(Boolean).join(" ");
    return `
      <article class="${classes}">
        <strong>Lv.${stage}</strong>
        <span>${theme}</span>
      </article>
    `;
  }).join("");
}

function renderQuests() {
  const nextPlanet = getUnlearnedPlanet();
  const houseCount = state.seen.filter((key) => key.includes("|house|")).length;
  const signCount = state.seen.filter((key) => key.includes("|sign|")).length;
  const aspectCount = state.seen.filter((key) => key.includes("|aspect|")).length;

  questList.innerHTML = `
    <li>主線任務：挑戰 <strong>${nextPlanet.name}</strong>，把這顆行星的 69 張知識卡全點完。</li>
    <li>宮位修行：已掌握 <strong>${houseCount}</strong> / 120 張，繼續熟悉行星在哪個人生舞台發光。</li>
    <li>星座風格：已掌握 <strong>${signCount}</strong> / 120 張，練習區分能量功能與表達方式。</li>
    <li>相位戰技：已掌握 <strong>${aspectCount}</strong> / 450 張，學會看懂兩顆行星如何互動。</li>
  `;
}

function renderHome() {
  planetGrid.innerHTML = PLANETS.map((planet) => {
    const learned = countPlanetProgress(planet.id);
    const percent = (learned / LESSONS_PER_PLANET) * 100;
    return `
      <button class="planet-card" data-planet="${planet.id}" type="button">
        <div class="planet-head">
          <span class="planet-icon">${planet.icon}</span>
          <span class="planet-count">${learned} / ${LESSONS_PER_PLANET}</span>
        </div>
        <div>
          <p class="kicker">${planet.title}</p>
          <h3>${planet.name}</h3>
        </div>
        <p>${planet.lesson}</p>
        <progress max="100" value="${percent}"></progress>
      </button>
    `;
  }).join("");
}

function renderAspectFilters() {
  const planet = getPlanet(state.selectedPlanet);
  aspectPlanetFilter.innerHTML = [`<option value="all">全部配對</option>`]
    .concat(
      PLANETS.filter((item) => item.id !== planet.id).map(
        (item) => `<option value="${item.name}">${item.name}</option>`
      )
    )
    .join("");

  aspectTypeFilter.innerHTML = [`<option value="all">全部相位</option>`]
    .concat(ASPECTS.map((aspect) => `<option value="${aspect[0]}">${aspect[0]}</option>`))
    .join("");

  aspectPlanetFilter.value = state.aspectPlanet;
  aspectTypeFilter.value = state.aspectType;
}

function renderPlanetScreen() {
  const planet = getPlanet(state.selectedPlanet);
  const lessons = getLessonsForPlanet(state.selectedPlanet, state.activeView);
  const learned = countPlanetProgress(planet.id);

  planetKicker.textContent = `${planet.icon} ${planet.title}`;
  planetTitle.textContent = `${planet.name}學院`;
  planetDescription.textContent = `${planet.lesson} 進入這條主線後，你會依序學會 ${planet.name} 落入十二宮、十二星座，以及和其餘九顆行星形成的五大相位。`;
  planetProgressText.textContent = `${learned} / ${LESSONS_PER_PLANET}`;

  streamTitle.textContent = `${planet.name}資料流光分析中`;
  streamText.textContent = `${planet.example} 現在請從「${state.activeView === "houses" ? "十二宮" : state.activeView === "signs" ? "十二星座" : "全部相位"}」開始點擊知識卡，把內容一張張學會。`;

  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === state.activeView);
  });

  aspectToolbar.classList.toggle("hidden", state.activeView !== "aspects");
  if (state.activeView === "aspects") renderAspectFilters();

  lessonGrid.innerHTML = lessons.map((lesson) => {
    const learnedClass = state.seen.includes(lesson.key) ? "learned" : "";
    return `
      <button class="lesson-card ${learnedClass}" data-lesson="${lesson.key}" type="button">
        <div class="lesson-top">
          <strong>${lesson.badge}</strong>
          <span class="lesson-tag">${state.activeView === "aspects" ? "相位戰技" : state.activeView === "signs" ? "星座風格" : "宮位舞台"}</span>
        </div>
        <div>
          <h3>${lesson.title}</h3>
          <p>${lesson.summary}</p>
        </div>
      </button>
    `;
  }).join("");
}

function getLessonByKey(key) {
  for (const planet of PLANETS) {
    for (const view of ["houses", "signs", "aspects"]) {
      const lessons = getLessonsForPlanet(planet.id, view);
      const match = lessons.find((lesson) => lesson.key === key);
      if (match) return match;
    }
  }
  return null;
}

function showLesson(key) {
  const lesson = getLessonByKey(key);
  if (!lesson) return;

  const beforeCount = state.seen.length;
  const beforeLevel = getLevel(beforeCount);
  if (!state.seen.includes(key)) {
    state.seen.push(key);
    saveProgress();
  }
  const afterCount = state.seen.length;
  const afterLevel = getLevel(afterCount);

  lessonBadge.textContent = lesson.badge;
  lessonTitle.textContent = lesson.title;
  lessonSummary.textContent = lesson.summary;
  lessonTeach.textContent = lesson.teach;
  lessonExample.textContent = lesson.example;
  lessonTips.innerHTML = lesson.tips.map((tip) => `<li>${tip}</li>`).join("");
  lessonModal.classList.remove("hidden");

  renderHUD();
  renderThemeTrack();
  renderQuests();
  renderHome();
  renderPlanetScreen();

  if (afterLevel > beforeLevel) {
    showBattle(afterLevel);
  }
}

function showBattle(level) {
  clearTimeout(battleTimer);
  const finalClear = level === 20 && state.seen.length >= TOTAL_LESSONS;
  state.battle = buildBattle(level, finalClear);
  renderMonsterSprite(level, finalClear);
  playThemeTransition(level, finalClear);
  playBattleSound(level, finalClear);
  battleKicker.textContent = finalClear ? "Final Clear" : `Level ${level} Up`;
  battleTitle.textContent = finalClear ? "勇者挑戰最終魔王" : "勇者遭遇升級守關怪物";
  monsterName.textContent = state.battle.monster.name;
  spellMenu.classList.add("hidden");
  renderBattleUI();
  battleTimer = window.setTimeout(() => {
    battleOverlay.classList.remove("hidden");
  }, 460);
}

function openPlanet(planetId) {
  state.selectedPlanet = planetId;
  state.activeView = "houses";
  state.aspectPlanet = "all";
  state.aspectType = "all";
  homeScreen.classList.add("hidden");
  planetScreen.classList.remove("hidden");
  renderPlanetScreen();
}

function goHome() {
  homeScreen.classList.remove("hidden");
  planetScreen.classList.add("hidden");
}

function closeLesson() {
  lessonModal.classList.add("hidden");
}

function openIntro() {
  introOverlay.classList.remove("hidden");
}

function closeIntro() {
  introOverlay.classList.add("hidden");
  ensureAudioReady();
}

function collapseHud() {
  topHud.classList.add("hidden-hud");
  expandHudButton.classList.remove("hidden");
}

function expandHud() {
  topHud.classList.remove("hidden-hud");
  expandHudButton.classList.add("hidden");
}

function initEvents() {
  document.querySelector("#enterAppButton").addEventListener("click", closeIntro);
  document.querySelector("#skipIntroButton").addEventListener("click", closeIntro);
  document.querySelector("#replayIntroButton").addEventListener("click", openIntro);
  document.querySelector("#backHomeButton").addEventListener("click", goHome);
  collapseHudButton.addEventListener("click", collapseHud);
  expandHudButton.addEventListener("click", expandHud);
  document.querySelector("#closeBattleButton").addEventListener("click", () => {
    battleOverlay.classList.add("hidden");
    spellMenu.classList.add("hidden");
    state.battle = null;
  });
  document.querySelector("#closeLessonButton").addEventListener("click", closeLesson);
  soundToggleButton.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    if (state.soundEnabled) {
      ensureAudioReady();
      playTone(523.25, audioContext.currentTime + 0.02, 0.14, "triangle", 0.05);
    }
    updateSoundButton();
  });

  document.addEventListener("pointerdown", ensureAudioReady, { once: true });
  attackButton.addEventListener("click", performAttack);
  toggleMagicButton.addEventListener("click", () => {
    spellMenu.classList.toggle("hidden");
  });
  spellMenu.addEventListener("click", (event) => {
    const button = event.target.closest("[data-spell]");
    if (button) castSpell(button.dataset.spell);
  });

  planetGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-planet]");
    if (button) openPlanet(button.dataset.planet);
  });

  tabBar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-view]");
    if (!button) return;
    state.activeView = button.dataset.view;
    if (state.activeView !== "aspects") {
      state.aspectPlanet = "all";
      state.aspectType = "all";
    }
    renderPlanetScreen();
  });

  lessonGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lesson]");
    if (button) showLesson(button.dataset.lesson);
  });

  aspectPlanetFilter.addEventListener("change", (event) => {
    state.aspectPlanet = event.target.value;
    renderPlanetScreen();
  });

  aspectTypeFilter.addEventListener("change", (event) => {
    state.aspectType = event.target.value;
    renderPlanetScreen();
  });

  lessonModal.addEventListener("click", (event) => {
    if (event.target === lessonModal) closeLesson();
  });

  battleOverlay.addEventListener("click", (event) => {
    if (event.target === battleOverlay && state.battle?.over) {
      battleOverlay.classList.add("hidden");
      state.battle = null;
    }
  });
}

function initStreamCanvas() {
  const canvas = document.querySelector("#streamCanvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let streams = [];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    streams = Array.from({ length: Math.max(18, Math.floor(width / 40)) }, (_, index) => ({
      x: index * 38 + 20,
      y: Math.random() * height,
      speed: 0.6 + (index % 6) * 0.25,
      radius: 2 + (index % 3),
      text: ["☉", "☽", "☿", "♀", "♂", "△", "□", "☌", "⚹"][index % 9]
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(4, 12, 27, 0.24)";
    ctx.fillRect(0, 0, width, height);

    streams.forEach((stream, index) => {
      stream.y += stream.speed;
      if (stream.y > height + 30) stream.y = -20;

      const gradient = ctx.createLinearGradient(stream.x, stream.y - 70, stream.x, stream.y + 70);
      gradient.addColorStop(0, "rgba(32, 214, 255, 0)");
      gradient.addColorStop(0.5, "rgba(32, 214, 255, 0.65)");
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(stream.x, stream.y - 60);
      ctx.lineTo(stream.x, stream.y + 60);
      ctx.stroke();

      ctx.fillStyle = index % 2 === 0 ? "#7df0ff" : "#ffffff";
      ctx.beginPath();
      ctx.arc(stream.x, stream.y, stream.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = index % 3 === 0 ? "#ffe44d" : "#8fd2ff";
      ctx.font = '16px "Noto Sans TC", sans-serif';
      ctx.fillText(stream.text, stream.x - 8, stream.y - 10);
    });

    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
}

function init() {
  renderHUD();
  renderThemeTrack();
  renderQuests();
  renderHome();
  renderPlanetScreen();
  goHome();
  updateSoundButton();
  renderHeroSprite();
  renderMonsterSprite(1, false);
  initEvents();
  initStreamCanvas();
}

init();
