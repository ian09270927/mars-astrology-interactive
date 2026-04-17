const houses = [
  ["第一宮", "自我與身體", "火星在第一宮讓人直接、有存在感，行動比解釋更快。你會用速度、膽量或外在姿態證明自己，也容易在壓力下先衝再說。", ["適合主動開局、運動、創業與需要臨場反應的工作。", "練習把憤怒變成清楚界線，避免把每次阻礙都當成挑戰。"]],
  ["第二宮", "金錢與價值", "火星在第二宮把生存感放進資源與自我價值。你會為收入、技能、身體享受與安全感而拚，也可能因佔有慾或花錢衝動而緊繃。", ["適合把體力與技術變現，靠實作累積底氣。", "金錢決策先慢三拍，分清楚想要、需要與不甘心。"]],
  ["第三宮", "溝通與學習", "火星在第三宮讓語言帶速度與刀鋒。想法反應快，辯論力強，適合寫作、銷售、短程移動與資訊戰，但容易語氣太急。", ["適合學習新工具、短影音、談判與議題倡議。", "聽完再回應，會讓你的鋒利變成說服力。"]],
  ["第四宮", "家庭與根基", "火星在第四宮把能量帶入家、私領域與內在安全感。保護家人的本能強，也可能在親密空間累積怒氣。", ["適合整理住家、處理家族議題、建立自己的基地。", "把情緒說成需求，不要只用冷戰或爆發表達。"]],
  ["第五宮", "創造與戀愛", "火星在第五宮追求熱烈、表演感與創作冒險。戀愛主動，玩心強，競賽、舞台、藝術與孩子議題都會被點燃。", ["適合創作發表、競技娛樂、設計與展演。", "別把喜歡變成征服，讓互動保留遊戲感。"]],
  ["第六宮", "工作與健康", "火星在第六宮把戰鬥力放在日常效率、技術、服務與身體管理。你能處理繁瑣任務，但也容易過勞或對細節發火。", ["適合訓練流程、健身、醫療照護、維修與專案執行。", "規律休息是戰術，不是懶散。"]],
  ["第七宮", "關係與合作", "火星在第七宮讓關係充滿火花。你會被有主見的人吸引，也容易在伴侶、客戶或對手身上看見自己的戰鬥本能。", ["適合一對一合作、談判、法律與公開競爭。", "衝突可以釐清關係，但別把親密變成擂台。"]],
  ["第八宮", "親密與轉化", "火星在第八宮追求深層掌控、慾望、共同資源與心理真相。你對危機敏銳，能面對禁忌，但也可能陷入猜疑或權力拉扯。", ["適合研究、投資風險、心理工作、危機處理。", "學會信任與透明，能讓強度成為療癒力。"]],
  ["第九宮", "信念與遠方", "火星在第九宮為理念、旅行、學術與信仰而戰。你需要遠方與更大的問題，容易直言價值觀，也可能把不同意見視為敵人。", ["適合教學、出版、法律、跨國行動與思想倡議。", "讓信念保持可更新，你的勇氣會更開闊。"]],
  ["第十宮", "事業與名聲", "火星在第十宮把野心放到公共舞台。你渴望成就與地位，能承擔壓力，也可能與權威衝突或急著證明自己。", ["適合領導、競爭型產業、獨立品牌與高壓任務。", "把野心變成長期策略，不必每一場都立刻贏。"]],
  ["第十一宮", "社群與願景", "火星在第十一宮把行動力投入團體、朋友、社會議題與未來計畫。你能號召人，也可能在團隊裡引發派系或理念衝突。", ["適合社群經營、科技、運動團隊、公共倡議。", "願景需要隊友，練習把主張轉成共同路線。"]],
  ["第十二宮", "潛意識與退隱", "火星在第十二宮常把怒氣與慾望藏在幕後。能量可能透過夢、焦慮、秘密行動或無形壓力出現，也有強大的療癒與靈性戰士潛質。", ["適合幕後工作、研究、冥想、藝術療癒與助人場域。", "承認自己想要什麼，是解除內耗的第一步。"]]
];

const signs = [
  ["牡羊座", "直線衝刺", "火星入廟，行動快速、勇敢、反應本能強。想要就出手，受挫也恢復得快。陰影是急躁、好勝與缺少收尾耐心。"],
  ["金牛座", "慢熱耐久", "火星在金牛把力量變成耐力與身體感。啟動慢，但一旦決定就很難被撼動。陰影是固執、佔有與不願改變節奏。"],
  ["雙子座", "語言武器", "火星在雙子用資訊、話語與機智作戰。擅長多工、辯論與快速學習。陰影是分心、嘴快傷人與行動太碎。"],
  ["巨蟹座", "防衛本能", "火星在巨蟹以保護、情緒與記憶推動行動。為家人與安全感而勇敢。陰影是被動攻擊、情緒化與難以直接表達怒氣。"],
  ["獅子座", "戲劇膽量", "火星在獅子追求熱情、尊嚴與創造舞台。行動帶表演感，願意為愛與作品冒險。陰影是自尊受傷後的誇張反擊。"],
  ["處女座", "精準修正", "火星在處女用技術、分析與改良推進。擅長把混亂拆成步驟。陰影是挑剔、焦慮與把身體操成永不關機的機器。"],
  ["天秤座", "關係策略", "火星在天秤會透過協商、魅力與比較行動。重視公平與對手品質。陰影是猶豫、壓抑怒氣，或把衝突包裝得太優雅。"],
  ["天蠍座", "深水爆發", "火星入廟，意志深、慾望強、耐痛力高。擅長危機、偵查與轉化。陰影是控制、報復與把脆弱藏成冷酷。"],
  ["射手座", "遠征信念", "火星在射手為自由、真理與遠方行動。樂觀、冒險、直率。陰影是魯莽承諾、說教感與不愛處理細節。"],
  ["摩羯座", "高地戰術", "火星在摩羯擢升，懂得延遲滿足、紀律與長期攀登。陰影是過度壓抑、只准成功，或把情緒視為效率障礙。"],
  ["水瓶座", "破格實驗", "火星在水瓶用觀念、科技與群體革新行動。獨立，不愛被命令。陰影是冷硬、反骨成癮與忽略個人情緒溫度。"],
  ["雙魚座", "潮汐意志", "火星在雙魚靠直覺、想像與共感前進。適合藝術、療癒與幕後投入。陰影是逃避、界線模糊，或在混沌裡消耗戰力。"]
];

const planets = [
  ["太陽", "意志、自我、生命方向"],
  ["月亮", "情緒、安全感、身體記憶"],
  ["水星", "思考、語言、學習方式"],
  ["金星", "愛、審美、吸引力與享受"],
  ["木星", "擴張、信念、機會與冒險"],
  ["土星", "限制、責任、結構與時間"],
  ["天王星", "自由、突變、獨特性與覺醒"],
  ["海王星", "想像、迷霧、慈悲與理想"],
  ["冥王星", "權力、深層慾望、死亡與重生"]
];

const aspectTypes = [
  ["合相", "0度", "融合放大"],
  ["對分相", "180度", "拉扯投射"],
  ["四分相", "90度", "摩擦推進"],
  ["三分相", "120度", "自然流動"],
  ["六分相", "60度", "可練習的機會"]
];

const aspectText = {
  "太陽": {
    "合相": "行動力與自我意志合體，存在感強，想靠自己的方式開路。適合領導與競爭，課題是別把所有反對都視為否定自己。",
    "對分相": "自我方向與衝動行為互相拉扯，常在關係或對手身上看見競爭。學會合作式對抗，能把張力變成清楚定位。",
    "四分相": "想證明自己的壓力強，容易急著出手或與權威衝突。這是高動能配置，適合訓練耐心與策略。",
    "三分相": "意志與行動自然同頻，敢做也做得順。能把熱情轉成表現，適合需要自信、速度與開創性的領域。",
    "六分相": "自我目標能透過主動練習逐步完成。機會通常來自行動、運動、競賽或願意先跨出一步。"
  },
  "月亮": {
    "合相": "情緒反應很快，保護本能強。你可能一感覺到不安全就行動，優點是直覺勇敢，課題是讓感受先被辨認。",
    "對分相": "需求與衝動互相牽動，容易在親密關係裡忽冷忽熱。把情緒需求說清楚，可以減少防衛式攻擊。",
    "四分相": "情緒壓力容易點燃怒氣，家庭或安全感議題特別敏感。身體活動與情緒書寫有助於釋放內在火藥。",
    "三分相": "本能與行動配合良好，懂得照顧也懂得保護。適合用身體、直覺與熱情帶動他人。",
    "六分相": "情緒能成為行動提示，只要願意練習覺察，就能在需要時勇敢表態。"
  },
  "水星": {
    "合相": "語言帶火，思考迅速，適合辯論、寫作、談判與即時反應。課題是話出口前先檢查目的。",
    "對分相": "想法與行動常被他人意見激發，容易爭辯。若能把對立觀點當作資料，溝通會更有穿透力。",
    "四分相": "嘴快、急躁、資訊焦慮明顯。這個相位適合高壓解題，但要避免把溝通變成攻擊。",
    "三分相": "腦與手配合流暢，學得快、說得清、做得準。適合教學、媒體、策略與技術應用。",
    "六分相": "透過練習可培養有力表達，適合簡報、寫作、語言學習與商務溝通。"
  },
  "金星": {
    "合相": "愛與慾望靠得很近，魅力直接，追求熱烈。創作與吸引力強，課題是分清愛、欲望與佔有。",
    "對分相": "關係裡的吸引與衝突並存，容易被差異強的人吸引。學會協商慾望，能讓火花不變成消耗。",
    "四分相": "享受與衝動互相刺激，戀愛、金錢和情慾容易失衡。把渴望轉成創作，比壓抑更有效。",
    "三分相": "熱情與美感流動自然，適合藝術、表演、社交與親密互動。你能把行動做得迷人。",
    "六分相": "願意主動表達欣賞，就能打開關係與創作機會。適合練習約會、合作與美感技能。"
  },
  "木星": {
    "合相": "膽量、信念與行動一起放大，冒險精神強。適合開拓，但要注意過度自信與承諾太滿。",
    "對分相": "衝動與擴張互相拉扯，容易在他人期待或大計畫中過量。學會衡量尺度，能把大願景落地。",
    "四分相": "行動過猛、判斷過樂觀，容易高估體力、金錢或時間。這是創業型動能，但需要風險控管。",
    "三分相": "勇氣與機會自然接軌，適合旅行、教學、運動、法律與跨界發展。你越行動，視野越大。",
    "六分相": "小冒險會帶來大開展。透過訓練、學習與主動結盟，可把機會變成可持續成長。"
  },
  "土星": {
    "合相": "火星被土星鍛造成紀律與耐力，行動謹慎但很能扛。早期可能感到受限，成熟後是強大的執行骨架。",
    "對分相": "衝動與限制互相對峙，容易在權威、責任或恐懼中卡住。真正的力量來自穩定節奏，而非硬衝。",
    "四分相": "挫折感、壓抑怒氣與自我要求強。這個相位像重量訓練，越願意規劃與重複，越能長出硬實力。",
    "三分相": "行動與結構協調，能長期投入、穩定完成。適合工程、管理、運動訓練與任何需要耐性的目標。",
    "六分相": "透過規則、時間表和責任感，火星會更有效率。機會來自願意慢慢打底。"
  },
  "天王星": {
    "合相": "行動帶電，獨立、突變、討厭被控制。適合創新與改革，課題是別讓反叛變成無法合作。",
    "對分相": "自由需求與外界關係互相拉扯，容易突然切換方向。保留彈性空間，可減少爆裂式決定。",
    "四分相": "急變、衝動與神經張力高，容易與規則衝突。把突破放進實驗框架，能讓天才感更可用。",
    "三分相": "創新行動自然流暢，敢試新路，也能快速適應。適合科技、社運、前衛藝術與創業。",
    "六分相": "小型實驗會打開自由。願意更新工具與方法，就能讓行動更聰明。"
  },
  "海王星": {
    "合相": "火星被想像、理想與共感染色。適合藝術、療癒與靈性行動，但要小心方向模糊或逃避衝突。",
    "對分相": "慾望與理想互相投射，容易被拯救情節或迷人對象牽動。界線越清楚，慈悲越有力量。",
    "四分相": "行動力容易被迷霧、疲憊或不確定感消耗。需要把夢想拆成具體步驟，避免用幻想替代行動。",
    "三分相": "直覺與行動配合柔順，創作、助人、影像、音樂與身心靈領域有流動感。",
    "六分相": "靈感能透過練習落地。適合把冥想、藝術、服務或想像力放進日常行動。"
  },
  "冥王星": {
    "合相": "意志深沉，慾望與生存力極強。適合轉化、危機處理與深度研究，課題是避免控制一切。",
    "對分相": "力量議題常透過關係或對手出現，吸引強烈人物與權力拉扯。學會共享權力，是真正的強大。",
    "四分相": "壓抑、憤怒、恐懼與掌控感容易激烈爆發。這是深層轉化相位，需要誠實面對慾望與陰影。",
    "三分相": "行動力與轉化力自然結合，耐壓、專注、能在危機中重生。適合心理、金融、研究與改革。",
    "六分相": "透過深度訓練與自我覺察，可把強烈意志變成治癒、洞察與策略力量。"
  }
};

const state = {
  planet: "全部",
  aspect: "全部",
  search: ""
};

const houseGrid = document.querySelector("#houseGrid");
const signGrid = document.querySelector("#signGrid");
const aspectGrid = document.querySelector("#aspectGrid");
const planetRail = document.querySelector("#planetRail");
const planetFilter = document.querySelector("#planetFilter");
const aspectFilter = document.querySelector("#aspectFilter");
const searchInput = document.querySelector("#searchInput");

function makeCard([title, subtitle, text, notes]) {
  const itemList = notes ? `<ul>${notes.map(note => `<li>${note}</li>`).join("")}</ul>` : "";
  return `
    <article class="info-card" data-search="${title} ${subtitle} ${text} ${(notes || []).join(" ")}">
      <span class="card-kicker">${subtitle}</span>
      <h3>${title}</h3>
      <p>${text}</p>
      ${itemList}
    </article>
  `;
}

function renderPlacements() {
  houseGrid.innerHTML = houses.map(makeCard).join("");
  signGrid.innerHTML = signs.map(([title, subtitle, text]) => makeCard([title, subtitle, text, null])).join("");
}

function renderFilters() {
  planetFilter.innerHTML = ["全部", ...planets.map(([name]) => name)].map(value => `<option>${value}</option>`).join("");
  aspectFilter.innerHTML = ["全部", ...aspectTypes.map(([name]) => name)].map(value => `<option>${value}</option>`).join("");
  planetRail.innerHTML = `
    <button class="planet-button active" type="button" data-planet="全部">
      全部<br><small>顯示 45 組火星相位</small>
    </button>
  ` + planets.map(([name, meaning]) => `
    <button class="planet-button" type="button" data-planet="${name}">
      ${name}<br><small>${meaning}</small>
    </button>
  `).join("");
}

function aspectCard(planet, aspectName, degree, mode) {
  const text = aspectText[planet][aspectName];
  return `
    <article class="aspect-card" data-search="火星 ${planet} ${aspectName} ${degree} ${mode} ${text}">
      <div class="aspect-meta">
        <span class="tag">火星 × ${planet}</span>
        <span class="tag blue">${aspectName}</span>
        <span class="tag green">${degree}</span>
        <span class="tag pink">${mode}</span>
      </div>
      <h3>火星${aspectName}${planet}</h3>
      <p>${text}</p>
    </article>
  `;
}

function renderAspects() {
  const selectedPlanets = state.planet === "全部" ? planets.map(([name]) => name) : [state.planet];
  const selectedAspects = state.aspect === "全部" ? aspectTypes : aspectTypes.filter(([name]) => name === state.aspect);
  aspectGrid.innerHTML = selectedPlanets.flatMap(planet =>
    selectedAspects.map(([aspectName, degree, mode]) => aspectCard(planet, aspectName, degree, mode))
  ).join("");
  applySearch();
}

function applySearch() {
  const keyword = state.search.trim().toLowerCase();
  document.querySelectorAll("[data-search]").forEach(card => {
    const content = card.dataset.search.toLowerCase();
    card.classList.toggle("hidden", keyword.length > 0 && !content.includes(keyword));
  });
}

function setPlanet(planet) {
  state.planet = planet;
  planetFilter.value = planet;
  document.querySelectorAll(".planet-button").forEach(button => {
    button.classList.toggle("active", button.dataset.planet === planet);
  });
  renderAspects();
}

function initInteractions() {
  planetFilter.addEventListener("change", event => setPlanet(event.target.value));
  aspectFilter.addEventListener("change", event => {
    state.aspect = event.target.value;
    renderAspects();
  });
  planetRail.addEventListener("click", event => {
    const button = event.target.closest("[data-planet]");
    if (button) setPlanet(button.dataset.planet);
  });
  searchInput.addEventListener("input", event => {
    state.search = event.target.value;
    applySearch();
  });
}

function initMathCanvas() {
  const canvas = document.querySelector("#mathCanvas");
  const ctx = canvas.getContext("2d");
  const chars = ["0", "1", "60", "90", "120", "180", "π", "△", "□", "☌", "☍", "✶"];
  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * ratio));
    canvas.height = Math.max(1, Math.floor(height * ratio));
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = Array.from({ length: Math.round(width / 16) }, (_, index) => ({
      angle: index * 0.38,
      radius: 30 + (index % 12) * 16,
      speed: 0.004 + (index % 5) * 0.001,
      char: chars[index % chars.length],
      color: ["#ffd83d", "#23a9e1", "#ff5aa5", "#ffffff", "#0ea66b"][index % 5]
    }));
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(23, 23, 23, 0.28)";
    ctx.fillRect(0, 0, width, height);
    const cx = width * 0.62;
    const cy = height * 0.5;

    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
    for (let ring = 1; ring < 7; ring += 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, ring * 42, 0, Math.PI * 2);
      ctx.stroke();
    }

    particles.forEach((particle, index) => {
      const angle = particle.angle + time * particle.speed;
      const wave = Math.sin(time * 0.001 + index) * 24;
      const x = cx + Math.cos(angle) * (particle.radius + wave);
      const y = cy + Math.sin(angle * 1.7) * (particle.radius * 0.72);
      ctx.fillStyle = particle.color;
      ctx.font = `${14 + (index % 4) * 4}px "Noto Sans TC", sans-serif`;
      ctx.fillText(particle.char, x, y);
    });

    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
}

renderPlacements();
renderFilters();
renderAspects();
initInteractions();
initMathCanvas();
