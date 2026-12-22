/* ==================== ALL 8 STANDALONE HTML GAMES (SINGLE games/ FOLDER, ZERO DUPLICATE CHROME) ==================== */
(function () {
  function registerStandalone(def) {
    Hub.registerGame(def.id, {
      title: def.title,
      cardTitle: def.cardTitle,
      classicSub: def.classicSub,
      category: def.category,
      emoji: def.emoji,
      tag: def.tag,
      cardClass: def.cardClass,
      hasOwnChrome: true, // Every game owns its own Splash, Setup, Pause, Rules, Audio & Settings!
      url: def.url,
      description: def.description,
      meta: def.meta,
      subtitle: () => def.subtitle,
      openSetup: null,

      start(mount) {
        const frame = document.createElement('iframe');
        frame.src = def.url;
        frame.title = def.cardTitle;
        frame.allow = 'fullscreen; autoplay; clipboard-write';
        frame.className = 'standalone-game-frame';
        mount.appendChild(frame);
        return () => {
          frame.src = 'about:blank';
        };
      },
    });
  }

  registerStandalone({
    id: 'mobrush',
    title: 'Mob Rush',
    cardTitle: 'Mob Rush',
    classicSub: '3D Crowd Action',
    category: 'action',
    emoji: '🔥',
    tag: '3D Action',
    cardClass: 'card-mob',
    description: 'Lead a surging 3D crowd across Ember District—grab metals, dodge traffic, trigger powerups & crush rival teams.',
    meta: ['10 Species', '54 Quests'],
    subtitle: 'Three.js 3D v3.0 · Built by Nityant Singhal',
    url: 'games/mob-rush.html',
  });

  registerStandalone({
    id: 'chess',
    title: 'Iron Gambit',
    cardTitle: 'Iron Gambit',
    classicSub: 'Grandmaster Chess',
    category: 'strategy',
    emoji: '♟️',
    tag: '2 Players / Bot',
    cardClass: 'card-chess',
    description: '9 board themes, 1m–2hr clocks, Hint, Undo, Flip, PGN export, Draw/Resign & saved Elo rating.',
    meta: ['9 Boards', 'Elo & PGN'],
    subtitle: 'Full Legal Chess · Standalone HTML',
    url: 'games/iron-gambit.html',
  });

  registerStandalone({
    id: 'ludo',
    title: 'Crown Clash',
    cardTitle: 'Crown Clash',
    classicSub: 'Tactical Ludo',
    category: 'board',
    emoji: '🎯',
    tag: '2–4 Players',
    cardClass: 'card-ludo',
    description: '10 goti colors, 8 boards, 5 patterns, corner dice, live capture feed, progress bars & tactical AI.',
    meta: ['10 Colors', '5 Patterns'],
    subtitle: 'Tactical Ludo · Standalone HTML',
    url: 'games/crown-clash.html',
  });

  registerStandalone({
    id: 'monopoly',
    title: 'Empire Rush',
    cardTitle: 'Empire Rush',
    classicSub: 'City Tycoon',
    category: 'board',
    emoji: '🏦',
    tag: '2–6 Players',
    cardClass: 'card-monopoly',
    description: 'Buy cities, build Houses & Hotels, collect multiplied rent, draw Chance cards & climb the net-worth board.',
    meta: ['Houses/Hotels', '8 Boards'],
    subtitle: '2–6P City Tycoon · Standalone HTML',
    url: 'games/empire-rush.html',
  });

  registerStandalone({
    id: 'snakes',
    title: 'Venom Ascent',
    cardTitle: 'Venom Ascent',
    classicSub: 'Snake & Ladder',
    category: 'board',
    emoji: '🐍',
    tag: '2–4 Players',
    cardClass: 'card-snakes',
    description: 'Easy/Balanced/Chaos hazard presets, fresh random boards, 8 themes, Auto-roll & live event feed.',
    meta: ['3 Hazard Modes', '8 Boards'],
    subtitle: 'Dynamic Snake & Ladder · Standalone HTML',
    url: 'games/venom-ascent.html',
  });

  registerStandalone({
    id: 'connect4',
    title: 'Gravity Drop',
    cardTitle: 'Gravity Drop',
    classicSub: 'Four in a Row',
    category: 'strategy',
    emoji: '🔴',
    tag: '2 Players / Bot',
    cardClass: 'card-ttt',
    description: '8 board themes, hover drop preview, Undo, Hint, move history, win-streak tracking & 5-tier AI.',
    meta: ['Hint & Undo', '8 Boards'],
    subtitle: '7×6 Strategy Duel · Standalone HTML',
    url: 'games/gravity-drop.html',
  });

  registerStandalone({
    id: 'dino',
    title: 'Dune Sprint',
    cardTitle: 'Dune Sprint',
    classicSub: 'Endless Runner',
    category: 'arcade',
    emoji: '🦖',
    tag: 'Solo Arcade',
    cardClass: 'card-dino',
    description: '8 world themes, day/night cycle, collectible coins, Shield/2×/Slow-Mo powerups & saved records.',
    meta: ['Powerups', '8 Worlds'],
    subtitle: 'Endless Runner · Standalone HTML',
    url: 'games/dune-sprint.html',
  });

  registerStandalone({
    id: 'tictactoe',
    title: 'Neon Grid',
    cardTitle: 'Neon Grid',
    classicSub: 'Tic Tac Toe',
    category: 'arcade',
    emoji: '❌',
    tag: '2 Players / Bot',
    cardClass: 'card-ttt',
    description: '3×3 Classic, 4×4 Extended & 5×5 Pro grids, 8 themes, Hint, Undo, career streaks & 5-tier AI.',
    meta: ['3×3 / 4×4 / 5×5', '8 Boards'],
    subtitle: 'Ultimate Grid Duel · Standalone HTML',
    url: 'games/neon-grid.html',
  });
})();
