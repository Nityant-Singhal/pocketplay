/* ==================== CORE HUB, THEMES, PROFILE, ELO & AUDIO ==================== */
(function () {
  const isLikelyMobile = () => {
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const narrow = window.innerWidth <= 768;
    const ua = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    return ua || (coarse && narrow) || narrow;
  };

  const DIFFICULTIES = [
    { key: 'very_easy', label: 'Very Easy' },
    { key: 'easy', label: 'Easy' },
    { key: 'medium', label: 'Medium' },
    { key: 'hard', label: 'Hard' },
    { key: 'very_hard', label: 'Very Hard' },
  ];

  const UI_THEMES = [
    { key: 'midnight', name: 'Midnight Neon', bar: 'linear-gradient(135deg,#0e152e,#4f8cff,#8b5cf6)' },
    { key: 'emerald', name: 'Emerald Classic', bar: 'linear-gradient(135deg,#0b1f1a,#10b981,#eab308)' },
    { key: 'sunset', name: 'Sunset Arcade', bar: 'linear-gradient(135deg,#241326,#f97316,#ec4899)' },
    { key: 'royal', name: 'Royal Ivory', bar: 'linear-gradient(135deg,#f3f5fa,#4338ca,#b45309)' },
    { key: 'cyber', name: 'Cyber Rose', bar: 'linear-gradient(135deg,#0a0918,#f43f5e,#38bdf8)' },
  ];

  const STORE_KEY = 'pocketplay_profile_v1';
  const USERNAMES_KEY = 'pocketplay_usernames_v1';
  const PREFS_KEY = 'pocketplay_prefs_v1';

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch { /* ignore quota errors */ }
  }

  const savedPrefs = loadJson(PREFS_KEY, { theme: 'midnight', viewMode: '3d' });
  const savedProfile = loadJson(STORE_KEY, null);

  const state = {
    isMobile: isLikelyMobile(),
    playMode: isLikelyMobile() ? 'local' : 'bot',
    difficulty: 'medium',
    theme: savedPrefs.theme || 'midnight',
    viewMode: savedPrefs.viewMode || '3d',
    soundOn: true,
    activeGame: null,
    games: {},
    currentCleanup: null,
    setupHandler: null,
    resultRestartHandler: null,
    playerNames: ['Player 1', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6'],
    profile: savedProfile || {
      name: 'Player 1',
      username: '',
      elo: 1200,
      wins: 0,
      losses: 0,
      draws: 0,
    },
    roomCode: null,
  };

  if (state.profile.name) {
    state.playerNames[0] = state.profile.name;
  }

  function applyAppearance() {
    document.body.dataset.theme = state.theme;
    document.body.dataset.view = state.viewMode;
    saveJson(PREFS_KEY, { theme: state.theme, viewMode: state.viewMode });
  }

  function getDifficultyLabel(key = state.difficulty) {
    const found = DIFFICULTIES.find((d) => d.key === key);
    return found ? found.label : 'Medium';
  }

  function getDifficultyElo(key = state.difficulty) {
    const map = { very_easy: 600, easy: 900, medium: 1200, hard: 1500, very_hard: 1850 };
    return map[key] || 1200;
  }

  // Standard Elo update (K = 32)
  function updateElo(opponentRating, resultScore) {
    // resultScore: 1 = win, 0.5 = draw, 0 = loss
    const oldElo = state.profile.elo || 1200;
    const expected = 1 / (1 + Math.pow(10, (opponentRating - oldElo) / 400));
    const K = 32;
    const delta = Math.round(K * (resultScore - expected));
    state.profile.elo = Math.max(100, oldElo + delta);
    if (resultScore === 1) state.profile.wins = (state.profile.wins || 0) + 1;
    else if (resultScore === 0) state.profile.losses = (state.profile.losses || 0) + 1;
    else state.profile.draws = (state.profile.draws || 0) + 1;
    saveJson(STORE_KEY, state.profile);
    updateProfileUI();
    return delta;
  }

  function getPlayerName(index, isBot = false) {
    if (isBot) return `Bot ${index}`;
    const custom = (state.playerNames[index] || '').trim();
    if (custom) return custom;
    if (index === 0 && state.profile.name) return state.profile.name;
    return `Player ${index + 1}`;
  }

  // Web Audio Synth for crisp SFX
  let audioCtx = null;
  function getCtx() {
    if (!state.soundOn) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function tone(freq, dur = 0.08, type = 'sine', gainVal = 0.08, slideTo = null) {
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  }

  const SFX = {
    click: () => tone(520, 0.05, 'triangle', 0.06),
    move: () => tone(340, 0.07, 'sine', 0.07, 460),
    capture: () => {
      tone(220, 0.09, 'square', 0.06, 110);
      setTimeout(() => tone(150, 0.12, 'sawtooth', 0.05, 80), 40);
    },
    dice: () => {
      for (let i = 0; i < 4; i++) {
        setTimeout(() => tone(260 + Math.random() * 260, 0.04, 'triangle', 0.05), i * 55);
      }
    },
    ladder: () => {
      [330, 440, 554, 659, 880].forEach((f, i) => setTimeout(() => tone(f, 0.11, 'triangle', 0.07), i * 65));
    },
    snake: () => {
      [520, 415, 330, 220, 146].forEach((f, i) => setTimeout(() => tone(f, 0.12, 'sawtooth', 0.05), i * 70));
    },
    check: () => {
      tone(660, 0.1, 'square', 0.06);
      setTimeout(() => tone(880, 0.15, 'square', 0.05), 100);
    },
    jump: () => tone(300, 0.11, 'sine', 0.06, 620),
    coin: () => {
      tone(880, 0.07, 'triangle', 0.06);
      setTimeout(() => tone(1174, 0.11, 'triangle', 0.06), 60);
    },
    win: () => {
      [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.2, 'triangle', 0.09), i * 110));
    },
    draw: () => {
      tone(392, 0.15, 'sine', 0.07);
      setTimeout(() => tone(349, 0.22, 'sine', 0.07), 160);
    },
  };

  const els = {
    hubView: document.getElementById('hubView'),
    setupView: document.getElementById('setupView'),
    setupPageEmoji: document.getElementById('setupPageEmoji'),
    setupPageTitle: document.getElementById('setupPageTitle'),
    setupPageSubtitle: document.getElementById('setupPageSubtitle'),
    setupPageBody: document.getElementById('setupPageBody'),
    btnSetupBackHub: document.getElementById('btnSetupBackHub'),
    btnSetupCancel: document.getElementById('btnSetupCancel'),
    btnSetupStart: document.getElementById('btnSetupStart'),
    gameView: document.getElementById('gameView'),
    boardMount: document.getElementById('boardMount'),
    deviceModePill: document.getElementById('deviceModePill'),
    btnOpenProfile: document.getElementById('btnOpenProfile'),
    headerProfileName: document.getElementById('headerProfileName'),
    headerElo: document.getElementById('headerElo'),
    btnOnlineLobby: document.getElementById('btnOnlineLobby'),
    btnCustomizeUI: document.getElementById('btnCustomizeUI'),
    btnSound: document.getElementById('btnSound'),
    soundIcon: document.getElementById('soundIcon'),
    btnBackHub: document.getElementById('btnBackHub'),
    btnHome: document.getElementById('btnHome'),
    heroBadge: document.getElementById('heroBadge'),
    stageTitle: document.getElementById('stageTitle'),
    stageSubtitle: document.getElementById('stageSubtitle'),
    btnGameSettings: document.getElementById('btnGameSettings'),
    btnRestartGame: document.getElementById('btnRestartGame'),
    turnDot: document.getElementById('turnDot'),
    turnText: document.getElementById('turnText'),
    botThinking: document.getElementById('botThinking'),
    themeModal: document.getElementById('themeModal'),
    themeGrid: document.getElementById('themeGrid'),
    btnCloseTheme: document.getElementById('btnCloseTheme'),
    btnDoneTheme: document.getElementById('btnDoneTheme'),
    profileModal: document.getElementById('profileModal'),
    btnCloseProfile: document.getElementById('btnCloseProfile'),
    profileNameInput: document.getElementById('profileNameInput'),
    profileUserInput: document.getElementById('profileUserInput'),
    profileHint: document.getElementById('profileHint'),
    btnSaveProfile: document.getElementById('btnSaveProfile'),
    statElo: document.getElementById('statElo'),
    statWins: document.getElementById('statWins'),
    statLosses: document.getElementById('statLosses'),
    statDraws: document.getElementById('statDraws'),
    onlineModal: document.getElementById('onlineModal'),
    btnCloseOnline: document.getElementById('btnCloseOnline'),
    btnCloseOnlineFoot: document.getElementById('btnCloseOnlineFoot'),
    createdRoomCode: document.getElementById('createdRoomCode'),
    btnCreateRoom: document.getElementById('btnCreateRoom'),
    joinRoomInput: document.getElementById('joinRoomInput'),
    btnJoinRoom: document.getElementById('btnJoinRoom'),
    onlineStatus: document.getElementById('onlineStatus'),
    resultModal: document.getElementById('resultModal'),
    resultEmoji: document.getElementById('resultEmoji'),
    resultTitle: document.getElementById('resultTitle'),
    resultMessage: document.getElementById('resultMessage'),
    resultEloDelta: document.getElementById('resultEloDelta'),
    btnResultHub: document.getElementById('btnResultHub'),
    btnResultAgain: document.getElementById('btnResultAgain'),
    promoModal: document.getElementById('promoModal'),
    promoChoices: document.getElementById('promoChoices'),
  };

  function updateModeUI() {
    if (state.isMobile) {
      els.deviceModePill.textContent = state.playMode === 'bot' ? 'Mobile · Vs Bot' : 'Mobile · Same Device';
      els.heroBadge.textContent = 'Mobile Face-to-Face Ready · 2D & 3D Themes';
    } else {
      els.deviceModePill.textContent = state.playMode === 'bot' ? 'Laptop · Vs Smart Bot' : 'Laptop · Pass & Play';
      els.heroBadge.textContent = 'Smart AI · Elo Rating · Room Codes';
    }
  }

  function updateProfileUI() {
    const p = state.profile;
    els.headerProfileName.textContent = p.username ? `@${p.username}` : (p.name || 'Profile');
    els.headerElo.textContent = p.elo || 1200;
    els.statElo.textContent = p.elo || 1200;
    els.statWins.textContent = p.wins || 0;
    els.statLosses.textContent = p.losses || 0;
    els.statDraws.textContent = p.draws || 0;
  }

  function setTurn(text, color = '#4f8cff', thinking = false) {
    els.turnText.textContent = text;
    els.turnDot.style.background = color;
    els.turnDot.style.color = color;
    els.botThinking.classList.toggle('hidden', !thinking);
  }

  function showResult(emoji, title, message, onRestart, eloDelta = null) {
    els.resultEmoji.textContent = emoji;
    els.resultTitle.textContent = title;
    els.resultMessage.textContent = message;
    if (eloDelta !== null && eloDelta !== undefined) {
      const sign = eloDelta >= 0 ? '+' : '';
      els.resultEloDelta.textContent = `Rating ${sign}${eloDelta} → ${state.profile.elo}`;
      els.resultEloDelta.style.color = eloDelta >= 0 ? '#10b981' : '#f43f5e';
      els.resultEloDelta.style.background = eloDelta >= 0 ? 'rgba(16,185,129,0.16)' : 'rgba(244,63,94,0.16)';
      els.resultEloDelta.classList.remove('hidden');
    } else {
      els.resultEloDelta.classList.add('hidden');
    }
    state.resultRestartHandler = onRestart || null;
    els.resultModal.classList.remove('hidden');
  }

  function hideResult() {
    els.resultModal.classList.add('hidden');
  }

  function buildModeSelectorHtml() {
    const diffPills = DIFFICULTIES.map(
      (d) => `<button type="button" class="opt-pill ${state.difficulty === d.key ? 'active' : ''}" data-globaldiff="${d.key}">${d.label}</button>`
    ).join('');

    return `
      <div class="setup-group">
        <label>How do you want to play?</label>
        <div class="mode-choice-grid">
          <button type="button" class="mode-choice-card ${state.playMode === 'bot' ? 'active' : ''}" data-playmode="bot">
            <span class="mode-choice-icon">🤖</span>
            <span class="mode-choice-title">Play with Smart Bots</span>
            <span class="mode-choice-desc">Solo match against AI that thinks ahead and varies moves.</span>
          </button>
          <button type="button" class="mode-choice-card ${state.playMode === 'local' ? 'active' : ''}" data-playmode="local">
            <span class="mode-choice-icon">👥</span>
            <span class="mode-choice-title">One Device (Friends)</span>
            <span class="mode-choice-desc">Custom player names for friends sitting around this device.</span>
          </button>
        </div>
      </div>
      <div class="setup-group ${state.playMode === 'bot' ? '' : 'hidden'}" id="globalDiffGroup">
        <label>Bot Difficulty</label>
        <div class="option-row">${diffPills}</div>
      </div>
      <div class="setup-group" id="globalNamesGroup">
        <label>Player Names (Customize Yours &amp; Friends')</label>
        <div class="names-grid">
          <input class="text-input" data-pname="0" maxlength="16" placeholder="Player 1" value="${state.playerNames[0] || ''}" />
          <input class="text-input" data-pname="1" maxlength="16" placeholder="Player 2" value="${state.playerNames[1] || ''}" />
        </div>
      </div>
    `;
  }

  function wireModeSelector(container) {
    const diffGroup = container.querySelector('#globalDiffGroup');
    container.querySelectorAll('[data-playmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        SFX.click();
        state.playMode = btn.dataset.playmode;
        container.querySelectorAll('[data-playmode]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (diffGroup) diffGroup.classList.toggle('hidden', state.playMode !== 'bot');
        updateModeUI();
      });
    });
    container.querySelectorAll('[data-globaldiff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        SFX.click();
        state.difficulty = btn.dataset.globaldiff;
        container.querySelectorAll('[data-globaldiff]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    container.querySelectorAll('[data-pname]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const idx = +inp.dataset.pname;
        state.playerNames[idx] = inp.value;
      });
    });
  }

  function openSetup(title, htmlContent, onMount, onConfirm, options = {}) {
    const game = state.games[state.activeGame];
    els.setupPageEmoji.textContent = (game && game.emoji) || '🎲';
    els.setupPageTitle.textContent = title;
    els.setupPageSubtitle.textContent = options.soloOnly
      ? 'Customize your run and beat your high score'
      : 'Choose players, names, mode & bot difficulty';
    els.setupPageBody.innerHTML = (options.soloOnly ? '' : buildModeSelectorHtml()) + htmlContent;
    state.setupHandler = onConfirm;

    if (!options.soloOnly) wireModeSelector(els.setupPageBody);
    if (onMount) onMount(els.setupPageBody);

    els.hubView.classList.add('hidden');
    els.gameView.classList.add('hidden');
    els.setupView.classList.remove('hidden');
    els.btnBackHub.classList.remove('hidden');
  }

  function closeSetup() {
    els.setupView.classList.add('hidden');
    state.setupHandler = null;
  }

  function askPromotion(color) {
    return new Promise((resolve) => {
      const pieces = color === 'w'
        ? [{ k: 'q', g: '♕' }, { k: 'r', g: '♖' }, { k: 'b', g: '♗' }, { k: 'n', g: '♘' }]
        : [{ k: 'q', g: '♛' }, { k: 'r', g: '♜' }, { k: 'b', g: '♝' }, { k: 'n', g: '♞' }];
      els.promoChoices.innerHTML = '';
      pieces.forEach((p) => {
        const b = document.createElement('button');
        b.className = 'promo-btn';
        b.textContent = p.g;
        b.onclick = () => {
          els.promoModal.classList.add('hidden');
          resolve(p.k);
        };
        els.promoChoices.appendChild(b);
      });
      els.promoModal.classList.remove('hidden');
    });
  }

  const GAME_META_UI = {
    snakes:     { cat: 'board',    classic: 'Snake & Ladder' },
    ludo:       { cat: 'board',    classic: 'Tactical Ludo' },
    chess:      { cat: 'strategy', classic: 'Grandmaster Chess' },
    tictactoe:  { cat: 'arcade',   classic: 'Tic Tac Toe' },
    connect4:   { cat: 'strategy', classic: 'Four in a Row' },
    dino:       { cat: 'arcade',   classic: 'Endless Runner' },
    monopoly:   { cat: 'board',    classic: 'City Tycoon' },
    mobrush:    { cat: 'action',   classic: '3D Crowd Action' },
  };
  let activeCategory = 'all';

  function setOwnChrome(isOwn, url) {
    document.body.dataset.gameChrome = isOwn ? 'own' : 'hub';
    const bar = document.getElementById('ownChromeBar');
    const fullTab = document.getElementById('btnOwnFullTab');
    if (bar) bar.classList.toggle('hidden', !isOwn);
    if (fullTab && url) fullTab.href = url;
  }

  function goHome() {
    SFX.click();
    if (state.currentCleanup) {
      state.currentCleanup();
      state.currentCleanup = null;
    }
    state.activeGame = null;
    setOwnChrome(false);
    hideResult();
    closeSetup();
    els.promoModal.classList.add('hidden');
    els.gameView.classList.add('hidden');
    els.setupView.classList.add('hidden');
    els.hubView.classList.remove('hidden');
    els.btnBackHub.classList.add('hidden');
    els.boardMount.innerHTML = '';
  }

  function launchGame(gameId, openConfigFirst = true) {
    const game = state.games[gameId];
    if (!game) return;
    SFX.click();
    if (state.currentCleanup) {
      state.currentCleanup();
      state.currentCleanup = null;
    }
    state.activeGame = gameId;
    const proceed = () => {
      els.hubView.classList.add('hidden');
      els.btnBackHub.classList.remove('hidden');
      els.stageTitle.textContent = game.title;
      els.stageSubtitle.textContent = game.subtitle();
      hideResult();
      if (openConfigFirst && game.openSetup) {
        setOwnChrome(false);
        game.openSetup(() => startGameInstance(game));
      } else {
        startGameInstance(game);
      }
    };
    if (game.hasOwnChrome) {
      // Every standalone game in games/ has its own full-screen cinematic intro & native Pause (zero duplicates!)
      proceed();
    } else {
      playCinematicIntro(gameId, proceed);
    }
  }

  function startGameInstance(game) {
    els.setupView.classList.add('hidden');
    els.hubView.classList.add('hidden');
    els.gameView.classList.remove('hidden');
    setOwnChrome(!!game.hasOwnChrome, game.url);
    els.stageSubtitle.textContent = game.subtitle();
    els.boardMount.innerHTML = '';
    const cleanup = game.start(els.boardMount);
    state.currentCleanup = typeof cleanup === 'function' ? cleanup : null;
  }

  function registerGame(id, definition) {
    state.games[id] = { id, ...definition };
    renderHubCards();
  }

  function openRulesFor(gameId) {
    SFX.click();
    const g = state.games[gameId];
    const list = GAME_RULES[gameId] || ['Select any game to view its rules.'];
    const rt = document.getElementById('rulesTitle');
    const rb = document.getElementById('rulesBody');
    const rm = document.getElementById('rulesModal');
    if (rt) rt.textContent = `📖 ${g ? g.cardTitle : 'PocketPlay'} — How to Play`;
    if (rb) rb.innerHTML = `<ul class="rules-list">${list.map((x) => `<li>${x}</li>`).join('')}</ul>`;
    if (rm) rm.classList.remove('hidden');
  }

  function renderHubCards() {
    const grid = document.getElementById('gameGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const ordered = Object.values(state.games).sort((a, b) => {
      const rank = { mobrush: 0, chess: 1, ludo: 2, monopoly: 3, snakes: 4, connect4: 5, dino: 6, tictactoe: 7 };
      return (rank[a.id] ?? 99) - (rank[b.id] ?? 99);
    });
    ordered.forEach((g) => {
      const ui = GAME_META_UI[g.id] || { cat: g.category || 'arcade', classic: '' };
      if (activeCategory !== 'all' && ui.cat !== activeCategory) return;
      const card = document.createElement('article');
      card.className = `game-card ${g.cardClass || 'card-chess'}`;
      card.dataset.game = g.id;
      const art = (window.GAME_INTRO_ART && window.GAME_INTRO_ART[g.id]) || '';
      const metaHtml = (g.meta || []).map((m) => `<span>${m}</span>`).join('');
      const classicSub = g.classicSub || ui.classic;
      card.innerHTML = `
        <div class="card-glow"></div>
        <div class="card-banner">
          <div class="card-banner-art">${art}</div>
          <span class="card-tag">${g.tag || '2 Players'}</span>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <div>
              <h3>${g.cardTitle || g.title}</h3>
              ${classicSub ? `<div class="card-classic">${classicSub}</div>` : ''}
            </div>
            <button type="button" class="card-rules-btn" title="How to play ${g.cardTitle}" aria-label="Rules for ${g.cardTitle}">?</button>
          </div>
          <p>${g.description || ''}</p>
          <div class="card-meta">${metaHtml}</div>
          <button class="play-btn" type="button">Play Now →</button>
        </div>
      `;
      card.querySelector('.card-rules-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        openRulesFor(g.id);
      });
      card.addEventListener('click', () => launchGame(g.id, true));
      grid.appendChild(card);
    });
  }

  function renderThemePicker() {
    els.themeGrid.innerHTML = '';
    UI_THEMES.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `theme-swatch ${state.theme === t.key ? 'active' : ''}`;
      b.innerHTML = `<div class="swatch-bar" style="background:${t.bar}"></div><strong style="font-size:12px;">${t.name}</strong>`;
      b.onclick = () => {
        SFX.click();
        state.theme = t.key;
        applyAppearance();
        renderThemePicker();
      };
      els.themeGrid.appendChild(b);
    });
    document.querySelectorAll('[data-viewmode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.viewmode === state.viewMode);
    });
  }

  function openProfileModal() {
    els.profileNameInput.value = state.profile.name || '';
    els.profileUserInput.value = state.profile.username || '';
    els.profileHint.style.color = '';
    updateProfileUI();
    els.profileModal.classList.remove('hidden');
  }

  function saveProfile() {
    const name = els.profileNameInput.value.trim();
    const rawUser = els.profileUserInput.value.trim().toLowerCase().replace(/^@/, '');
    const emailEl = document.getElementById('profileEmailInput');
    const email = emailEl ? emailEl.value.trim() : '';
    if (!name) {
      els.profileHint.textContent = 'Please enter your display name.';
      els.profileHint.style.color = '#f43f5e';
      return;
    }
    // Instagram / Twitter style username: letters, numbers, underscore, dot (no leading/trailing/double dot)
    const validUser = /^(?!\.)(?!.*\.$)(?!.*\.\.)[a-z0-9._]{3,30}$/.test(rawUser);
    if (!validUser) {
      els.profileHint.textContent = 'Username: 3–30 chars (letters, numbers, underscore, dot; no leading/double dot).';
      els.profileHint.style.color = '#f43f5e';
      return;
    }
    const registry = loadJson(USERNAMES_KEY, []);
    const takenByOther = registry.includes(rawUser) && rawUser !== state.profile.username;
    if (takenByOther) {
      els.profileHint.textContent = `@${rawUser} is already taken on this browser registry! Choose another.`;
      els.profileHint.style.color = '#f43f5e';
      return;
    }
    if (!registry.includes(rawUser)) {
      registry.push(rawUser);
      saveJson(USERNAMES_KEY, registry);
    }
    state.profile.name = name;
    state.profile.username = rawUser;
    state.profile.email = email;
    state.playerNames[0] = name;
    saveJson(STORE_KEY, state.profile);
    updateProfileUI();
    SFX.coin();
    els.profileModal.classList.add('hidden');
  }

  function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  }

  function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
  function randItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function pickSmartMove(scoredMoves, temperature = 0) {
    if (!scoredMoves.length) return null;
    scoredMoves.sort((a, b) => b.score - a.score);
    const best = scoredMoves[0].score;
    if (temperature <= 0) {
      const tied = scoredMoves.filter((m) => m.score === best);
      return randItem(tied).move;
    }
    const candidates = scoredMoves.filter((m) => best - m.score <= temperature);
    const weights = candidates.map((m) => Math.exp((m.score - best) / Math.max(0.5, temperature * 0.6)));
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < candidates.length; i++) {
      r -= weights[i];
      if (r <= 0) return candidates[i].move;
    }
    return candidates[0].move;
  }

  // Global event wiring
  els.btnCustomizeUI.addEventListener('click', () => {
    SFX.click();
    renderThemePicker();
    els.themeModal.classList.remove('hidden');
  });
  els.btnCloseTheme.addEventListener('click', () => els.themeModal.classList.add('hidden'));
  els.btnDoneTheme.addEventListener('click', () => els.themeModal.classList.add('hidden'));
  document.querySelectorAll('[data-viewmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      SFX.click();
      state.viewMode = btn.dataset.viewmode;
      applyAppearance();
      renderThemePicker();
    });
  });

  els.btnOpenProfile.addEventListener('click', () => { SFX.click(); openProfileModal(); });
  els.btnCloseProfile.addEventListener('click', () => els.profileModal.classList.add('hidden'));
  els.btnSaveProfile.addEventListener('click', saveProfile);

  els.btnOnlineLobby.addEventListener('click', () => { SFX.click(); els.onlineModal.classList.remove('hidden'); });
  els.btnCloseOnline.addEventListener('click', () => els.onlineModal.classList.add('hidden'));
  els.btnCloseOnlineFoot.addEventListener('click', () => els.onlineModal.classList.add('hidden'));
  els.btnCreateRoom.addEventListener('click', () => {
    SFX.coin();
    const code = generateRoomCode();
    state.roomCode = code;
    els.createdRoomCode.textContent = code;
    els.onlineStatus.textContent = `Room ${code} created! Share this code with a friend. (Tip: connect Firebase/Supabase for live cross-device sync.)`;
  });
  els.btnJoinRoom.addEventListener('click', () => {
    const code = els.joinRoomInput.value.trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(code)) {
      els.onlineStatus.textContent = 'Please enter a valid 6-character room code.';
      return;
    }
    SFX.click();
    state.roomCode = code;
    els.onlineStatus.textContent = `Joined room ${code} (local lobby ready — plug in a free Firebase/Supabase backend for real-time internet moves).`;
  });

  els.btnSound.addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    els.soundIcon.textContent = state.soundOn ? '🔊' : '🔇';
    if (state.soundOn) SFX.click();
  });

  // Fullscreen toggle
  const btnFullscreen = document.getElementById('btnFullscreen');
  if (btnFullscreen) {
    btnFullscreen.addEventListener('click', () => {
      SFX.click();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });
  }

  // Double-confirm Exit modal
  const exitConfirmModal = document.getElementById('exitConfirmModal');
  const btnConfirmExit = document.getElementById('btnConfirmExit');
  const btnCancelExit = document.getElementById('btnCancelExit');
  const btnExitGame = document.getElementById('btnExitGame');

  function requestExit() {
    SFX.click();
    if (state.activeGame && !els.gameView.classList.contains('hidden')) {
      exitConfirmModal.classList.remove('hidden');
    } else {
      goHome();
    }
  }

  // Own-chrome floating Exit button (zero duplicate Pause!)
  const btnOwnExit = document.getElementById('btnOwnExit');
  if (btnOwnExit) btnOwnExit.addEventListener('click', requestExit);

  // About Creators modal
  const aboutModal = document.getElementById('aboutModal');
  const openAbout = () => { SFX.click(); if (aboutModal) aboutModal.classList.remove('hidden'); };
  const closeAbout = () => { if (aboutModal) aboutModal.classList.add('hidden'); };
  document.getElementById('btnAboutCreators')?.addEventListener('click', openAbout);
  document.getElementById('btnSpotAbout')?.addEventListener('click', openAbout);
  document.getElementById('btnFooterAbout')?.addEventListener('click', openAbout);
  document.getElementById('btnCloseAbout')?.addEventListener('click', closeAbout);
  document.getElementById('btnDoneAbout')?.addEventListener('click', closeAbout);

  // Spotlight quick launches
  document.getElementById('btnSpotPlay')?.addEventListener('click', () => launchGame('mobrush', false));
  document.getElementById('btnSpotMob')?.addEventListener('click', () => launchGame('chess', false));

  // Category filter pills
  document.querySelectorAll('#filterBar .filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      SFX.click();
      activeCategory = pill.dataset.cat || 'all';
      document.querySelectorAll('#filterBar .filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderHubCards();
    });
  });

  if (btnExitGame) btnExitGame.addEventListener('click', requestExit);
  if (btnCancelExit) btnCancelExit.addEventListener('click', () => { SFX.click(); exitConfirmModal.classList.add('hidden'); });
  if (btnConfirmExit) btnConfirmExit.addEventListener('click', () => { exitConfirmModal.classList.add('hidden'); goHome(); });

  // Auth modal tabs (Profile / Log In)
  document.querySelectorAll('[data-authtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      SFX.click();
      const tab = btn.dataset.authtab;
      document.querySelectorAll('[data-authtab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('authTabProfile')?.classList.toggle('hidden', tab !== 'profile');
      document.getElementById('authTabLogin')?.classList.toggle('hidden', tab !== 'login');
    });
  });

  els.btnBackHub.addEventListener('click', requestExit);
  els.btnHome.addEventListener('click', goHome);
  els.btnRestartGame.addEventListener('click', () => {
    SFX.click();
    if (state.activeGame && state.games[state.activeGame]) startGameInstance(state.games[state.activeGame]);
  });
  els.btnGameSettings.addEventListener('click', () => {
    SFX.click();
    const g = state.games[state.activeGame];
    if (g && g.openSetup) g.openSetup(() => startGameInstance(g));
  });

  els.btnSetupBackHub.addEventListener('click', goHome);
  els.btnSetupCancel.addEventListener('click', goHome);
  els.btnSetupStart.addEventListener('click', () => {
    SFX.click();
    const fn = state.setupHandler;
    closeSetup();
    if (fn) fn();
  });

  els.btnResultHub.addEventListener('click', goHome);
  els.btnResultAgain.addEventListener('click', () => {
    SFX.click();
    hideResult();
    if (state.resultRestartHandler) state.resultRestartHandler();
    else if (state.activeGame && state.games[state.activeGame]) startGameInstance(state.games[state.activeGame]);
  });

  applyAppearance();
  updateModeUI();
  updateProfileUI();

  const GAME_RULES = {
    snakes: [
      'Take turns tapping the glowing dice in your own corner.',
      'Climb ladders to jump ahead; land on a snake head to slide down.',
      'Rolling a 6 gives you a bonus roll!',
      'Every new match generates a fresh, random board of snakes and ladders.',
      'First player to reach square 100 wins!',
    ],
    ludo: [
      'Roll a 6 to bring a token out of your home yard (Blue is always bottom-left for You!).',
      'Tap your glowing corner dice to roll, then tap a bouncing token to move.',
      'Stars (★) are safe zones—tokens there cannot be captured.',
      'Capturing an opponent sends them back to their yard and awards a bonus roll!',
      'First player to move all 4 tokens to the center home triangle wins.',
    ],
    chess: [
      'All official rules apply: castling, en passant, pawn promotion, check, checkmate & stalemate.',
      'Pick from 9 board themes (or Random) and a time control from 1 min to 2 hr.',
      'Use Draw or Resign anytime inside the side panel.',
      'Playing against bots updates your Elo rating (starts at 1200).',
    ],
    tictactoe: [
      'Get 3 of your marks (X or O) in a row horizontally, vertically, or diagonally.',
      'On mobile same-device mode, Player O sits opposite you across the screen.',
      'The Smart Bot uses minimax with varied openings so matches never feel identical.',
    ],
    dino: [
      'Jump over cacti and duck under flying birds as the desert speeds up.',
      'Laptop: Space or Up Arrow to Jump, Down Arrow to Duck.',
      'Mobile: Tap the canvas or hold the big Jump / Duck buttons below.',
      'Your best score is automatically saved on this device.',
    ],
    connect4: [
      'Take turns dropping discs into any of the 7 columns.',
      'Be the first to line up 4 discs in a row — horizontal, vertical, or diagonal!',
      'The Smart Bot looks ahead to block threats and build winning forks.',
    ],
    mobrush: [
      'Steer with mouse follow/hold, WASD/Arrows, or floating touch joystick.',
      'First 20 seconds are a Truce — recruit neutral pedestrians & collect metals (+5/+10/+15)!',
      'Use Q (+20), E/Space (Sprint), M (Magnet), R (Shield), and F (Repel).',
      'Bigger crowd absorbs smaller rival teams; dodge traffic bursts and pits!',
    ],
    monopoly: [
      '2–6 players roll dice to travel around the city board and buy open properties.',
      'Pass GO to collect $200. Landing on someone else’s city means paying rent!',
      'Draw Chance cards for surprise bonuses or fines. Go to Jail skips your next turn.',
      'Last player remaining without going bankrupt wins the game!',
    ],
  };

  const GAME_INTROS = {
    hub: {
      crest: 'PP', eyebrow: 'POCKETPLAY STUDIOS', emoji: '🎲', kicker: 'ULTIMATE GAMES ARCADE',
      title: 'POCKETPLAY', a: '#1b3c7a', b: '#4c1d95', gold: '#ffc107', cyan: '#00d9ff',
      pills: [['2D & 3D MODES', true], ['SMART AI BOTS'], ['MOBILE & LAPTOP']],
      statuses: ['BOOTING ARCADE ENGINE…', 'LOADING ALL 8 GAMES…', 'CALIBRATING SMART AI…', 'READY TO PLAY'],
      tip: 'Tap any <b>?</b> icon on a game card to read rules before you jump in!',
    },
    snakes: {
      crest: 'VA', eyebrow: 'SNAKE & LADDER', emoji: '🐍', kicker: 'FRESH RANDOM BOARD',
      title: 'VENOM ASCENT', a: '#065f46', b: '#7c2d12', gold: '#facc15', cyan: '#34d399',
      pills: [['2–4 PLAYERS', true], ['8 BOARDS'], ['RANDOM MAPS']],
      statuses: ['GENERATING RANDOM BOARD…', 'PLACING SNAKES & LADDERS…', 'POLISHING DICE…', 'READY TO ROLL'],
      tip: 'Every new match builds a <b>FRESH BOARD</b>—roll a 6 for a bonus roll and race to 100!',
    },
    ludo: {
      crest: 'CC', eyebrow: 'TACTICAL LUDO', emoji: '🎯', kicker: '10 COLORS · 5 PATTERNS',
      title: 'CROWN CLASH', a: '#1d4ed8', b: '#b91c1c', gold: '#fde047', cyan: '#38bdf8',
      pills: [['2–4 PLAYERS', true], ['10 GOTI COLORS'], ['8 BOARDS']],
      statuses: ['SETTING HOME YARDS…', 'MARKING SAFE STARS…', 'WAKING SMART BOT…', 'READY TO PLAY'],
      tip: 'You always start in the <b>BOTTOM-LEFT</b> corner against bots—safe stars protect you from capture!',
    },
    chess: {
      crest: 'IG', eyebrow: 'GRANDMASTER CHESS', emoji: '♟️', kicker: 'ELO RATED ARENA',
      title: 'IRON GAMBIT', a: '#1e3a5f', b: '#3f2c12', gold: '#fbbf24', cyan: '#7dd3fc',
      pills: [['1 MIN – 2 HR CLOCK', true], ['ELO RATING'], ['9 BOARD THEMES']],
      statuses: ['POLISHING PIECES…', 'STARTING CHESS CLOCK…', 'THINKING ENGINE READY…', 'YOUR MOVE'],
      tip: 'Bot uses <b>HUMAN-LIKE THINK TIME</b> so you can win on time or checkmate. Draw & Resign anytime!',
    },
    tictactoe: {
      crest: 'NG', eyebrow: 'TIC TAC TOE', emoji: '❌', kicker: 'FAST STRATEGY DUEL',
      title: 'NEON GRID', a: '#312e81', b: '#831843', gold: '#fde047', cyan: '#22d3ee',
      pills: [['2 PLAYERS', true], ['8 BOARDS'], ['5-TIER AI']],
      statuses: ['DRAWING NEON GRID…', 'TUNING MINIMAX AI…', 'ZEROING SCOREBOARD…', 'READY TO DUEL'],
      tip: 'Hold the center square to create <b>DOUBLE-THREAT FORKS</b> and outsmart the minimax bot!',
    },
    connect4: {
      crest: 'GD', eyebrow: 'FOUR IN A ROW', emoji: '🔴', kicker: 'TACTICAL DROP DUEL',
      title: 'GRAVITY DROP', a: '#1e40af', b: '#991b1b', gold: '#facc15', cyan: '#60a5fa',
      pills: [['7×6 GRID', true], ['8 BOARDS'], ['5-TIER AI']],
      statuses: ['LOCKING VERTICAL BOARD…', 'STACKING DISCS…', 'SCANNING DIAGONALS…', 'READY TO DROP'],
      tip: 'Control the <b>MIDDLE COLUMN</b>—it unlocks the most horizontal and diagonal winning lines!',
    },
    dino: {
      crest: 'DS', eyebrow: 'ENDLESS RUNNER', emoji: '🦖', kicker: '8 WORLDS · HIGH SCORE',
      title: 'DUNE SPRINT', a: '#78350f', b: '#0c4a6e', gold: '#fbbf24', cyan: '#38bdf8',
      pills: [['HIGH SCORE SAVED', true], ['8 WORLDS'], ['JUMP & DUCK']],
      statuses: ['WARMING DESERT SUN…', 'SPAWNING CACTI…', 'TUNING JUMP ARC…', 'RUN!'],
      tip: 'Use <b>SPACE / UP</b> to jump cacti and <b>DOWN</b> to duck under flying birds as speed ramps up!',
    },
    monopoly: {
      crest: 'ER', eyebrow: 'CITY TYCOON', emoji: '🏦', kicker: '2–6 PLAYER ECONOMY',
      title: 'EMPIRE RUSH', a: '#065f46', b: '#78350f', gold: '#fcd34d', cyan: '#6ee7b7',
      pills: [['2–6 PLAYERS', true], ['8 BOARDS'], ['CHANCE & JAIL']],
      statuses: ['PRINTING BANKNOTES…', 'DEEDING CITIES…', 'SHUFFLING CHANCE DECK…', 'OPEN FOR BUSINESS'],
      tip: 'Pass <b>GO</b> for $200 cash—buy open cities early to collect rent from rivals!',
    },
    mobrush: {
      crest: 'MR', eyebrow: 'THREE.JS 3D ACTION', emoji: '🔥', kicker: 'EMBER DISTRICT v3.0',
      title: 'MOB RUSH', a: '#7c2d12', b: '#1e1b4b', gold: '#fb923c', cyan: '#38bdf8',
      pills: [['10 SPECIES', true], ['54 QUESTS'], ['3D CROWD WAR']],
      statuses: ['LOADING EMBER DISTRICT…', 'RECRUITING SQUAD…', 'SPAWNING METALS…', 'RUSH TIME!'],
      tip: 'First 20 seconds are a <b>TRUCE</b>—recruit neutrals fast and grab +5/+10/+15 metals!',
    },
  };

  let introTimers = [];
  let introRaf = 0;
  let introDoneCb = null;

  function clearIntroLoops() {
    introTimers.forEach((t) => clearTimeout(t));
    introTimers = [];
    if (introRaf) cancelAnimationFrame(introRaf);
    introRaf = 0;
  }

  function startSplashEmbers(canvas, colorA, colorB) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    const parts = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.2 + Math.random() * 2.8,
      vy: 0.4 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.45,
      a: 0.25 + Math.random() * 0.65,
      c: Math.random() > 0.45 ? colorA : colorB,
    }));
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of parts) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      introRaf = requestAnimationFrame(tick);
    };
    tick();
  }

  function dismissIntro() {
    const splash = document.getElementById('introSplash');
    clearIntroLoops();
    const cb = introDoneCb;
    introDoneCb = null;
    if (cb) cb();
    if (!splash) return;
    splash.classList.add('leaving');
    setTimeout(() => {
      splash.classList.add('hidden');
      splash.classList.remove('reveal', 'leaving');
    }, 480);
  }

  function playCinematicIntro(key, onDone) {
    const splash = document.getElementById('introSplash');
    if (!splash) { if (onDone) onDone(); return; }
    const cfg = GAME_INTROS[key] || GAME_INTROS.hub;
    clearIntroLoops();
    introDoneCb = onDone || null;

    splash.style.setProperty('--sp-a', cfg.a);
    splash.style.setProperty('--sp-b', cfg.b);
    splash.style.setProperty('--sp-gold', cfg.gold);
    splash.style.setProperty('--sp-cyan', cfg.cyan);

    const STYLE_MAP = {
      hub: 'style-portal', snakes: 'style-jungle', ludo: 'style-crown',
      chess: 'style-royal', tictactoe: 'style-laser', connect4: 'style-cascade',
      dino: 'style-horizon', monopoly: 'style-tycoon', mobrush: 'style-warp',
    };
    const artEl = document.getElementById('uhHeroArt');
    const emojiEl = document.getElementById('uhHeroEmoji');
    const svgArt = (window.GAME_INTRO_ART && window.GAME_INTRO_ART[key]) || '';
    if (artEl && svgArt) {
      artEl.innerHTML = svgArt;
      artEl.classList.remove('hidden');
      if (emojiEl) emojiEl.classList.add('hidden');
    } else if (emojiEl) {
      if (artEl) artEl.classList.add('hidden');
      emojiEl.textContent = cfg.emoji;
      emojiEl.classList.remove('hidden');
    }
    document.getElementById('uhSplashCrest').textContent = cfg.crest;
    document.getElementById('uhSplashEyebrow').textContent = cfg.eyebrow;
    document.getElementById('uhHeroKicker').textContent = cfg.kicker;
    document.getElementById('uhHeroTitle').textContent = cfg.title;
    splash.className = `uh-splash ${STYLE_MAP[key] || 'style-portal'}`;
    document.getElementById('uhSplashPills').innerHTML = cfg.pills
      .map(([txt, isGold]) => `<span class="${isGold ? 'gold' : ''}">${txt}</span>`).join('');
    document.getElementById('uhSplashTip').innerHTML = `<b>PRO TIP:</b> ${cfg.tip}`;

    const fill = document.getElementById('uhSplashFill');
    const pctEl = document.getElementById('uhSplashPct');
    const statusEl = document.getElementById('uhSplashStatus');
    fill.style.width = '0%';
    pctEl.textContent = '0%';
    statusEl.textContent = cfg.statuses[0] || 'LOADING…';

    splash.classList.remove('hidden', 'reveal', 'leaving');
    void splash.offsetWidth; // restart animations cleanly
    startSplashEmbers(document.getElementById('uhSplashEmbers'), cfg.gold, cfg.cyan);

    // Phase 1 -> Phase 2 reveal
    introTimers.push(setTimeout(() => {
      splash.classList.add('reveal');
      const totalMs = 2050;
      const start = performance.now();
      const step = () => {
        const p = Math.min(1, (performance.now() - start) / totalMs);
        const pct = Math.round(p * 100);
        fill.style.width = `${pct}%`;
        pctEl.textContent = `${pct}%`;
        const si = Math.min(cfg.statuses.length - 1, Math.floor(p * cfg.statuses.length));
        statusEl.textContent = cfg.statuses[si];
        if (p < 1) {
          introTimers.push(setTimeout(step, 45));
        } else {
          introTimers.push(setTimeout(dismissIntro, 240));
        }
      };
      step();
    }, 850));
  }

  const btnSkipIntro = document.getElementById('btnSkipIntro');
  if (btnSkipIntro) btnSkipIntro.addEventListener('click', dismissIntro);
  playCinematicIntro('hub', () => {
    if (!state.profile.username) {
      setTimeout(() => openProfileModal(), 300);
    }
  });

  const btnGameRules = document.getElementById('btnGameRules');
  const rulesModal = document.getElementById('rulesModal');
  const rulesTitle = document.getElementById('rulesTitle');
  const rulesBody = document.getElementById('rulesBody');
  const btnCloseRules = document.getElementById('btnCloseRules');
  const btnDoneRules = document.getElementById('btnDoneRules');

  if (btnGameRules) {
    btnGameRules.addEventListener('click', () => openRulesFor(state.activeGame));
  }
  if (btnCloseRules) btnCloseRules.addEventListener('click', () => rulesModal.classList.add('hidden'));
  if (btnDoneRules) btnDoneRules.addEventListener('click', () => rulesModal.classList.add('hidden'));

  const btnPauseGame = document.getElementById('btnPauseGame');
  const pauseModal = document.getElementById('pauseModal');
  const btnResumeGame = document.getElementById('btnResumeGame');
  const btnPauseHub = document.getElementById('btnPauseHub');
  state.paused = false;

  if (btnPauseGame) {
    btnPauseGame.addEventListener('click', () => {
      SFX.click();
      state.paused = true;
      pauseModal.classList.remove('hidden');
    });
  }
  if (btnResumeGame) {
    btnResumeGame.addEventListener('click', () => {
      SFX.click();
      state.paused = false;
      pauseModal.classList.add('hidden');
    });
  }
  if (btnPauseHub) {
    btnPauseHub.addEventListener('click', () => {
      state.paused = false;
      pauseModal.classList.add('hidden');
      goHome();
    });
  }

  // First-time visitor profile prompt is triggered after the opening cinematic intro finishes.

  window.Hub = {
    state,
    DIFFICULTIES,
    UI_THEMES,
    getDifficultyLabel,
    getDifficultyElo,
    updateElo,
    getPlayerName,
    SFX,
    setTurn,
    showResult,
    hideResult,
    openSetup,
    askPromotion,
    registerGame,
    playCinematicIntro,
    sleep,
    randItem,
    pickSmartMove,
  };
})();
