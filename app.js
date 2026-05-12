const STORAGE_KEY = "escapingPovertySystemSave_v1";

const requiredQuests = [
  {
    id: "plan_top_3",
    name: "Morning System Check",
    desc: "Write your top 3 priorities for the day.",
    exp: 30,
    coins: 20,
    stats: { discipline: 20, systems: 10 }
  },
  {
    id: "business_check",
    name: "Business Check",
    desc: "Check orders, sales, customers, inventory, payments, or supplier updates.",
    exp: 30,
    coins: 20,
    stats: { business: 30 }
  },
  {
    id: "money_check",
    name: "Money Check",
    desc: "Track what came in and what went out today.",
    exp: 30,
    coins: 20,
    stats: { money: 30 }
  },
  {
    id: "business_task",
    name: "One Business Operation Task",
    desc: "Pack, sort, update, fix, message, list, or systemize one thing.",
    exp: 40,
    coins: 30,
    stats: { business: 25, discipline: 15 }
  },
  {
    id: "body_quest",
    name: "Body Quest",
    desc: "Gym, run, walk, stretch, or move your body.",
    exp: 40,
    coins: 25,
    stats: { body: 30, discipline: 10 }
  },
  {
    id: "mind_quest",
    name: "Mind Quest",
    desc: "Read, study, journal, or learn for at least 10 minutes.",
    exp: 30,
    coins: 20,
    stats: { mind: 30 }
  },
  {
    id: "hard_thing",
    name: "One Hard Thing",
    desc: "Do one uncomfortable task you've been avoiding.",
    exp: 100,
    coins: 60,
    stats: { discipline: 70, mind: 30 },
    lessonToken: 1
  },
  {
    id: "daily_lesson",
    name: "Daily Lesson",
    desc: "Write one thing today taught you.",
    exp: 40,
    coins: 25,
    stats: { mind: 20, discipline: 20 },
    lessonToken: 1
  }
];

const optionalQuests = [
  {
    id: "record_content",
    name: "Record Content",
    desc: "Record one clip, BTS, talking head, or product video.",
    exp: 50,
    coins: 30,
    stats: { content: 40, discipline: 10 }
  },
  {
    id: "post_content",
    name: "Post Content",
    desc: "Post one reel/story/product/business update.",
    exp: 60,
    coins: 35,
    stats: { content: 45, business: 15 }
  },
  {
    id: "study_viral",
    name: "Study One Viral Video",
    desc: "Break down the hook, pacing, caption, and why it worked.",
    exp: 35,
    coins: 20,
    stats: { content: 25, mind: 10 }
  },
  {
    id: "fix_system",
    name: "Fix One System",
    desc: "Improve website, tracker, inventory, order flow, or templates.",
    exp: 70,
    coins: 45,
    stats: { systems: 50, business: 20 }
  },
  {
    id: "clean_workspace",
    name: "Clean Inventory or Workspace",
    desc: "Make the business area easier to operate.",
    exp: 30,
    coins: 20,
    stats: { systems: 20, discipline: 10 }
  },
  {
    id: "customer_supplier",
    name: "Customer / Supplier Touchpoint",
    desc: "Talk to a customer, reseller, supplier, or potential partner.",
    exp: 45,
    coins: 25,
    stats: { leadership: 30, business: 15 }
  },
  {
    id: "no_bad_spend",
    name: "No Unnecessary Spending",
    desc: "Finish the day without buying useless stuff.",
    exp: 40,
    coins: 30,
    stats: { money: 30, discipline: 10 }
  },
  {
    id: "plan_tomorrow",
    name: "Plan Tomorrow",
    desc: "Set the next day’s priorities before sleeping.",
    exp: 30,
    coins: 20,
    stats: { systems: 15, discipline: 15 }
  }
];

const bossIdeas = [
  {
    title: "Clear Pending Orders",
    desc: "Finish all orders that need sorting, packing, or tracking."
  },
  {
    title: "7-Day Content Streak",
    desc: "Record or post content for 7 straight days."
  },
  {
    title: "No Untracked Expenses",
    desc: "Track every peso that enters or leaves for 7 days."
  },
  {
    title: "Fix One Repeated Business Problem",
    desc: "Create a system for a problem that keeps happening."
  },
  {
    title: "Customer Trust Recovery",
    desc: "Resolve delayed, missing, or problem orders properly."
  }
];

const defaultFailures = [
  {
    what: "Don’t confuse busy with productive.",
    cause: "Being tired does not always mean progress was made.",
    rule: "Start the day with top 3 priorities."
  },
  {
    what: "Don’t mistake revenue for profit.",
    cause: "Sales feel good, but expenses decide what you keep.",
    rule: "Track money daily before sleeping."
  },
  {
    what: "Don’t let one bad day become a bad week.",
    cause: "Missing once is normal. Disappearing is the real danger.",
    rule: "Return to the system the next day."
  },
  {
    what: "Don’t ignore customer concerns.",
    cause: "Problems get bigger when customers feel unseen.",
    rule: "Update early even if the answer is not perfect yet."
  }
];

const stageData = [
  {
    min: 1,
    max: 5,
    className: "awakening",
    name: "Awakening Phase",
    desc: "Starting from zero. The system has awakened.",
    title: "F-Rank — Surviving"
  },
  {
    min: 6,
    max: 10,
    className: "discipline",
    name: "Discipline Phase",
    desc: "You are showing up more often than you disappear.",
    title: "E-Rank — Starting the Escape"
  },
  {
    min: 11,
    max: 20,
    className: "operator",
    name: "Operator Phase",
    desc: "You are not just working hard. You are learning how to operate.",
    title: "D-Rank — Building Discipline"
  },
  {
    min: 21,
    max: 35,
    className: "operator",
    name: "Builder Phase",
    desc: "You are building systems, not just surviving problems.",
    title: "C-Rank — Consistent Operator"
  },
  {
    min: 36,
    max: 50,
    className: "srank",
    name: "S-Rank Phase",
    desc: "You can handle pressure, money, customers, and execution.",
    title: "S-Rank — Elite Operator"
  },
  {
    min: 51,
    max: Infinity,
    className: "monarch",
    name: "Monarch Phase",
    desc: "You are no longer escaping. You are building freedom.",
    title: "Monarch Rank — Poverty System Breaker"
  }
];

const statLabels = {
  discipline: "Discipline",
  business: "Business",
  money: "Money",
  body: "Body",
  mind: "Mind",
  content: "Content",
  systems: "Systems",
  leadership: "Leadership"
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function defaultState() {
  return {
    profile: {
      name: "Benz Villamin",
      mission: "Build the system that won’t let you go back."
    },
    totalExp: 0,
    coins: 0,
    streak: 0,
    lessonTokens: 0,
    lastActiveDate: null,
    completed: {},
    stats: {
      discipline: 0,
      business: 0,
      money: 0,
      body: 0,
      mind: 0,
      content: 0,
      systems: 0,
      leadership: 0
    },
    lessons: [],
    failures: defaultFailures,
    hooks: [],
    reviews: [],
    boss: {
      title: "Clear Pending Orders",
      desc: "Finish all orders that need sorting, packing, or tracking.",
      progress: 0
    }
  };
}

let state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? mergeDefaults(saved) : defaultState();
  } catch (err) {
    return defaultState();
  }
}

function mergeDefaults(saved) {
  const fresh = defaultState();
  return {
    ...fresh,
    ...saved,
    profile: { ...fresh.profile, ...(saved.profile || {}) },
    stats: { ...fresh.stats, ...(saved.stats || {}) },
    boss: { ...fresh.boss, ...(saved.boss || {}) },
    failures: saved.failures && saved.failures.length ? saved.failures : fresh.failures
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function expForLevel(level) {
  return level * 100;
}

function getLevelInfo(totalExp) {
  let level = 1;
  let remaining = totalExp;
  while (remaining >= expForLevel(level)) {
    remaining -= expForLevel(level);
    level++;
  }
  return {
    level,
    currentExp: remaining,
    neededExp: expForLevel(level),
    percent: Math.min(100, (remaining / expForLevel(level)) * 100)
  };
}

function getStage(level) {
  return stageData.find(stage => level >= stage.min && level <= stage.max) || stageData[0];
}

function allQuests() {
  return [...requiredQuests, ...optionalQuests];
}

function isCompleted(id) {
  const day = todayKey();
  return Boolean(state.completed[day]?.[id]);
}

function setCompleted(id, value) {
  const day = todayKey();
  if (!state.completed[day]) state.completed[day] = {};
  const quest = allQuests().find(q => q.id === id);
  if (!quest) return;

  if (value && !state.completed[day][id]) {
    state.completed[day][id] = true;
    applyReward(quest);
    touchStreak();
    showToast("QUEST CLEARED", `You earned +${quest.exp} EXP. ${quest.lessonToken ? "Lesson Token acquired." : ""}`);
  } else if (!value && state.completed[day][id]) {
    state.completed[day][id] = false;
    removeReward(quest);
    showToast("QUEST RESET", `${quest.name} was unchecked.`);
  }

  saveState();
  render();
}

function touchStreak() {
  const today = todayKey();
  if (state.lastActiveDate === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);

  if (state.lastActiveDate === yesterdayKey) {
    state.streak += 1;
  } else if (!state.lastActiveDate) {
    state.streak = 1;
  } else {
    state.streak = 1;
  }
  state.lastActiveDate = today;
}

function applyReward(quest) {
  state.totalExp += quest.exp;
  state.coins += quest.coins;
  if (quest.lessonToken) state.lessonTokens += quest.lessonToken;

  Object.entries(quest.stats || {}).forEach(([key, value]) => {
    state.stats[key] = (state.stats[key] || 0) + value;
  });

  const completedRequired = requiredQuests.filter(q => isCompleted(q.id)).length + 1;
  if (completedRequired === requiredQuests.length) {
    state.totalExp += 100;
    state.coins += 75;
    showToast("FULL DAILY CLEAR BONUS", "You earned +100 bonus EXP for clearing required quests.");
  }
}

function removeReward(quest) {
  state.totalExp = Math.max(0, state.totalExp - quest.exp);
  state.coins = Math.max(0, state.coins - quest.coins);
  if (quest.lessonToken) state.lessonTokens = Math.max(0, state.lessonTokens - quest.lessonToken);

  Object.entries(quest.stats || {}).forEach(([key, value]) => {
    state.stats[key] = Math.max(0, (state.stats[key] || 0) - value);
  });
}

function render() {
  renderProfile();
  renderQuests();
  renderStats();
  renderCharacter();
  renderLogs();
  renderBoss();
  hydrateSettings();
}

function renderProfile() {
  const levelInfo = getLevelInfo(state.totalExp);
  const stage = getStage(levelInfo.level);

  document.getElementById("profileName").textContent = state.profile.name;
  document.getElementById("profileTitle").textContent = stage.title;
  document.getElementById("levelText").textContent = `Level ${levelInfo.level}`;
  document.getElementById("expText").textContent = `${levelInfo.currentExp} / ${levelInfo.neededExp} EXP`;
  document.getElementById("expFill").style.width = `${levelInfo.percent}%`;
  document.getElementById("coinText").textContent = state.coins.toLocaleString();
  document.getElementById("streakText").textContent = state.streak;
  document.getElementById("lessonTokenText").textContent = state.lessonTokens;

  const requiredDone = requiredQuests.filter(q => isCompleted(q.id)).length;
  document.getElementById("todayProgress").textContent = `${requiredDone} / ${requiredQuests.length} cleared`;
  document.getElementById("todayRank").textContent = getDayRank(requiredDone);

  document.querySelector(".sidebar-footer strong").textContent = state.profile.mission;
}

function getDayRank(done) {
  const percent = done / requiredQuests.length;
  if (percent >= 1) return "S-Rank Day";
  if (percent >= .85) return "A-Rank Day";
  if (percent >= .7) return "B-Rank Day";
  if (percent >= .5) return "C-Rank Day";
  if (percent > 0) return "D-Rank Day";
  return "E-Rank Day";
}

function renderQuests() {
  const requiredWrap = document.getElementById("requiredQuestList");
  const optionalWrap = document.getElementById("optionalQuestList");
  const dashWrap = document.getElementById("dashboardQuestList");

  requiredWrap.innerHTML = "";
  optionalWrap.innerHTML = "";
  dashWrap.innerHTML = "";

  requiredQuests.forEach(q => {
    requiredWrap.appendChild(questElement(q));
    dashWrap.appendChild(questElement(q));
  });

  optionalQuests.forEach(q => optionalWrap.appendChild(questElement(q)));
}

function questElement(q) {
  const row = document.createElement("div");
  row.className = `quest-item ${isCompleted(q.id) ? "done" : ""}`;
  row.innerHTML = `
    <button class="quest-check" aria-label="Toggle quest">${isCompleted(q.id) ? "✓" : ""}</button>
    <div class="quest-meta">
      <h3>${escapeHtml(q.name)}</h3>
      <p>${escapeHtml(q.desc)}</p>
    </div>
    <div class="reward">+${q.exp} EXP</div>
  `;
  row.querySelector(".quest-check").addEventListener("click", () => {
    setCompleted(q.id, !isCompleted(q.id));
  });
  return row;
}

function renderStats() {
  const wrap = document.getElementById("statsList");
  wrap.innerHTML = "";

  Object.entries(statLabels).forEach(([key, label]) => {
    const value = state.stats[key] || 0;
    const level = Math.floor(value / 100) + 1;
    const percent = value % 100;
    const row = document.createElement("div");
    row.className = "stat-row";
    row.innerHTML = `
      <strong><span>${label}</span><span>Lv. ${level}</span></strong>
      <div class="exp-bar"><div style="width:${percent}%"></div></div>
      <p class="muted">${value} total stat EXP</p>
    `;
    wrap.appendChild(row);
  });
}

function renderCharacter() {
  const levelInfo = getLevelInfo(state.totalExp);
  const stage = getStage(levelInfo.level);
  const avatar = document.getElementById("avatar");
  const avatarLarge = document.getElementById("avatarLarge");

  avatar.className = `avatar ${stage.className}`;
  avatarLarge.className = `avatar ${stage.className}`;

  document.getElementById("characterStageName").textContent = stage.name;
  document.getElementById("characterStageDesc").textContent = stage.desc;

  const unlocks = [
    { level: 1, title: "System Awakened", desc: "Basic character unlocked." },
    { level: 6, title: "Discipline Aura", desc: "Subtle aura appears after consistency starts." },
    { level: 11, title: "Operator Fit", desc: "Character starts looking like a serious builder." },
    { level: 21, title: "Builder Background", desc: "Business/system energy becomes visible." },
    { level: 36, title: "S-Rank Aura", desc: "Elite blue aura unlocked." },
    { level: 51, title: "Monarch Form", desc: "Final evolution stage unlocked." }
  ];

  const wrap = document.getElementById("unlockList");
  wrap.innerHTML = "";
  unlocks.forEach(item => {
    const unlocked = levelInfo.level >= item.level;
    const div = document.createElement("div");
    div.className = `unlock-item ${unlocked ? "" : "locked"}`;
    div.innerHTML = `
      <h3>${unlocked ? "Unlocked" : "Locked"} — Lv. ${item.level}: ${item.title}</h3>
      <p>${item.desc}</p>
    `;
    wrap.appendChild(div);
  });
}

function renderLogs() {
  renderLessonList();
  renderFailureList();
  renderHookList();
  renderReviewList();
}

function renderLessonList() {
  const wrap = document.getElementById("lessonList");
  wrap.innerHTML = "";

  if (!state.lessons.length) {
    wrap.innerHTML = `<div class="log-item"><h3>No lessons yet</h3><p>Complete hard quests and record what life taught you.</p></div>`;
    return;
  }

  state.lessons.slice().reverse().forEach(lesson => {
    const div = document.createElement("div");
    div.className = "log-item";
    div.innerHTML = `
      <h3>${escapeHtml(lesson.title)} <span class="muted">• ${escapeHtml(lesson.category)}</span></h3>
      <p>${escapeHtml(lesson.note)}</p>
      <p class="muted">${escapeHtml(lesson.date)}</p>
    `;
    wrap.appendChild(div);
  });
}

function renderFailureList() {
  const wrap = document.getElementById("failureList");
  wrap.innerHTML = "";

  state.failures.slice().reverse().forEach(item => {
    const div = document.createElement("div");
    div.className = "log-item";
    div.innerHTML = `
      <h3>${escapeHtml(item.what)}</h3>
      <p><strong>Cause:</strong> ${escapeHtml(item.cause || "N/A")}</p>
      <p><strong>Rule:</strong> ${escapeHtml(item.rule || "N/A")}</p>
    `;
    wrap.appendChild(div);
  });
}

function renderHookList() {
  const wrap = document.getElementById("hookList");
  wrap.innerHTML = "";

  if (!state.hooks.length) {
    wrap.innerHTML = `<div class="log-item"><h3>No practice saved</h3><p>Write hooks, captions, or video ideas to train your content skill.</p></div>`;
    return;
  }

  state.hooks.slice().reverse().forEach(item => {
    const div = document.createElement("div");
    div.className = "log-item";
    div.innerHTML = `
      <h3>Content Practice</h3>
      <p>${escapeHtml(item.text)}</p>
      <p class="muted">${escapeHtml(item.date)}</p>
    `;
    wrap.appendChild(div);
  });
}

function renderReviewList() {
  const wrap = document.getElementById("reviewList");
  wrap.innerHTML = "";

  if (!state.reviews.length) return;

  state.reviews.slice().reverse().forEach(item => {
    const div = document.createElement("div");
    div.className = "log-item";
    div.innerHTML = `
      <h3>Weekly Review — ${escapeHtml(item.date)}</h3>
      <p><strong>Completed:</strong> ${escapeHtml(item.completed)}</p>
      <p><strong>Avoided:</strong> ${escapeHtml(item.avoided)}</p>
      <p><strong>Money:</strong> ${escapeHtml(item.money)}</p>
      <p><strong>Next:</strong> ${escapeHtml(item.next)}</p>
    `;
    wrap.appendChild(div);
  });
}

function renderBoss() {
  document.getElementById("weeklyBossTitle").textContent = state.boss.title;
  document.getElementById("weeklyBossDesc").textContent = state.boss.desc;
  document.getElementById("bossPageTitle").textContent = state.boss.title;
  document.getElementById("bossPageDesc").textContent = state.boss.desc;
  document.getElementById("bossProgressText").textContent = `${state.boss.progress}%`;
  document.getElementById("bossFill").style.width = `${state.boss.progress}%`;
  document.getElementById("bossProgressInput").value = state.boss.progress;

  const ideas = document.getElementById("bossIdeas");
  ideas.innerHTML = "";
  bossIdeas.forEach(boss => {
    const div = document.createElement("div");
    div.className = "idea-item";
    div.innerHTML = `<h3>${boss.title}</h3><p>${boss.desc}</p>`;
    div.addEventListener("click", () => {
      state.boss = { ...boss, progress: 0 };
      saveState();
      render();
      showToast("BOSS SELECTED", boss.title);
    });
    ideas.appendChild(div);
  });
}

function addLesson(title, category, note) {
  const cleanTitle = title.trim() || "Untitled Lesson";
  const cleanNote = note.trim();
  if (!cleanNote) {
    showToast("SYSTEM NOTICE", "Write the lesson first.");
    return;
  }

  state.lessons.push({
    title: cleanTitle,
    category,
    note: cleanNote,
    date: new Date().toLocaleString()
  });

  state.lessonTokens += 1;
  state.totalExp += 40;
  state.stats.mind += 20;
  state.stats.discipline += 10;
  saveState();
  render();
  showToast("LESSON RECORDED", "Pain converted into wisdom. +40 EXP");
}

function showToast(title, message) {
  const toast = document.getElementById("toast");
  toast.innerHTML = `<strong>${escapeHtml(title)}</strong><span>${escapeHtml(message)}</span>`;
  toast.classList.remove("hidden");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.add("hidden"), 3200);
}

function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function switchPage(page) {
  document.querySelectorAll(".page").forEach(el => el.classList.remove("active"));
  document.getElementById(page).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });

  document.getElementById("mobileNav").value = page;
  document.getElementById("pageTitle").textContent = {
    dashboard: "Dashboard",
    quests: "Daily Quests",
    character: "Character",
    stats: "Stats",
    boss: "Boss Fights",
    lessons: "Lessons",
    failure: "Failure Log",
    content: "Content Training",
    weekly: "Weekly Review",
    settings: "Settings"
  }[page] || "Dashboard";
}

function hydrateSettings() {
  document.getElementById("settingName").value = state.profile.name;
  document.getElementById("settingMission").value = state.profile.mission;
}

function initEvents() {
  document.getElementById("enterBtn").addEventListener("click", () => {
    document.getElementById("enterScreen").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
  });

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchPage(btn.dataset.page));
  });

  document.getElementById("mobileNav").addEventListener("change", e => switchPage(e.target.value));

  document.getElementById("resetTodayBtn").addEventListener("click", () => {
    state.completed[todayKey()] = {};
    saveState();
    render();
    showToast("TODAY RESET", "Today's checkmarks were cleared. EXP already earned was kept.");
  });

  document.getElementById("clearAllRequiredBtn").addEventListener("click", () => {
    requiredQuests.forEach(q => {
      if (!isCompleted(q.id)) setCompleted(q.id, true);
    });
  });

  document.getElementById("quickLessonBtn").addEventListener("click", () => {
    const note = document.getElementById("quickLessonInput").value;
    addLesson("Daily Lesson", "Life", note);
    document.getElementById("quickLessonInput").value = "";
  });

  document.getElementById("addLessonBtn").addEventListener("click", () => {
    addLesson(
      document.getElementById("lessonTitle").value,
      document.getElementById("lessonCategory").value,
      document.getElementById("lessonNote").value
    );
    document.getElementById("lessonTitle").value = "";
    document.getElementById("lessonNote").value = "";
  });

  document.getElementById("addFailureBtn").addEventListener("click", () => {
    const what = document.getElementById("failureWhat").value.trim();
    const cause = document.getElementById("failureCause").value.trim();
    const rule = document.getElementById("failureRule").value.trim();

    if (!what || !rule) {
      showToast("SYSTEM NOTICE", "Add what happened and the rule that prevents it.");
      return;
    }

    state.failures.push({ what, cause, rule });
    state.totalExp += 35;
    state.stats.mind += 15;
    state.stats.systems += 20;
    saveState();
    render();

    document.getElementById("failureWhat").value = "";
    document.getElementById("failureCause").value = "";
    document.getElementById("failureRule").value = "";

    showToast("FAILURE CONVERTED", "Mistake turned into a system. +35 EXP");
  });

  document.getElementById("saveHookBtn").addEventListener("click", () => {
    const text = document.getElementById("hookInput").value.trim();
    if (!text) {
      showToast("SYSTEM NOTICE", "Write a hook, caption, or content idea first.");
      return;
    }

    state.hooks.push({ text, date: new Date().toLocaleString() });
    state.totalExp += 35;
    state.coins += 20;
    state.stats.content += 30;
    saveState();
    render();
    document.getElementById("hookInput").value = "";
    showToast("CONTENT PRACTICE SAVED", "+35 EXP. Content skill increased.");
  });

  document.getElementById("saveReviewBtn").addEventListener("click", () => {
    const review = {
      completed: document.getElementById("reviewCompleted").value.trim(),
      avoided: document.getElementById("reviewAvoided").value.trim(),
      money: document.getElementById("reviewMoney").value.trim(),
      next: document.getElementById("reviewNext").value.trim(),
      date: new Date().toLocaleDateString()
    };

    if (!review.completed && !review.avoided && !review.money && !review.next) {
      showToast("SYSTEM NOTICE", "Write at least one weekly review answer.");
      return;
    }

    state.reviews.push(review);
    state.totalExp += 150;
    state.coins += 100;
    state.stats.mind += 50;
    state.stats.systems += 50;
    state.stats.discipline += 50;
    saveState();
    render();

    ["reviewCompleted", "reviewAvoided", "reviewMoney", "reviewNext"].forEach(id => {
      document.getElementById(id).value = "";
    });

    showToast("WEEKLY REVIEW SAVED", "+150 EXP. You reviewed the system.");
  });

  document.getElementById("bossProgressBtn").addEventListener("click", () => {
    state.boss.progress = Math.min(100, state.boss.progress + 10);
    saveState();
    render();
    showToast("BOSS PROGRESS", `${state.boss.progress}% complete.`);
  });

  document.getElementById("saveBossBtn").addEventListener("click", () => {
    state.boss.progress = Number(document.getElementById("bossProgressInput").value);
    saveState();
    render();
    showToast("BOSS UPDATED", `${state.boss.progress}% progress saved.`);
  });

  document.getElementById("defeatBossBtn").addEventListener("click", () => {
    state.boss.progress = 100;
    state.totalExp += 400;
    state.coins += 250;
    state.stats.business += 100;
    state.stats.discipline += 100;
    state.stats.systems += 100;
    state.lessonTokens += 1;
    saveState();
    render();
    showToast("BOSS DEFEATED", "+400 EXP. Lesson Token acquired.");
  });

  document.getElementById("saveSettingsBtn").addEventListener("click", () => {
    state.profile.name = document.getElementById("settingName").value.trim() || "Benz Villamin";
    state.profile.mission = document.getElementById("settingMission").value.trim() || "Build the system that won’t let you go back.";
    saveState();
    render();
    showToast("SETTINGS SAVED", "Profile updated.");
  });

  document.getElementById("hardResetBtn").addEventListener("click", () => {
    const ok = confirm("Hard reset Escaping the Poverty System? This deletes all progress in this browser.");
    if (!ok) return;
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    saveState();
    render();
    showToast("SYSTEM RESET", "Fresh start loaded.");
  });

  document.getElementById("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "escaping-poverty-system-save.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("SAVE EXPORTED", "Your local save downloaded as JSON.");
  });
}

initEvents();
render();
