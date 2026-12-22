/* ==================== UNIQUE ILLUSTRATIVE ANIMATED INTRO SCENES ==================== */
window.GAME_INTRO_ART = {
  hub: `
    <svg class="ia-svg ia-hub" viewBox="0 0 360 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="hg1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#00d9ff" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#00d9ff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="hg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffc107"/>
          <stop offset="100%" stop-color="#ff6b35"/>
        </linearGradient>
      </defs>
      <circle cx="180" cy="105" r="95" fill="url(#hg1)"/>
      <g class="ia-spin-slow" style="transform-origin:180px 105px">
        <circle cx="180" cy="105" r="78" stroke="#00d9ff" stroke-width="2" stroke-dasharray="10 8" opacity="0.7"/>
        <circle cx="102" cy="105" r="9" fill="#f43f5e"/>
        <circle cx="258" cy="105" r="9" fill="#22c55e"/>
        <circle cx="180" cy="27" r="9" fill="#ffc107"/>
        <circle cx="180" cy="183" r="9" fill="#a855f7"/>
      </g>
      <g class="ia-spin-rev" style="transform-origin:180px 105px">
        <circle cx="180" cy="105" r="54" stroke="#ffc107" stroke-width="2.5" stroke-dasharray="16 10" opacity="0.85"/>
      </g>
      <g class="ia-float">
        <rect x="148" y="73" width="64" height="64" rx="16" fill="url(#hg2)" stroke="#fff7ed" stroke-width="3"/>
        <circle cx="164" cy="89" r="5.5" fill="#1e1b4b"/>
        <circle cx="196" cy="89" r="5.5" fill="#1e1b4b"/>
        <circle cx="180" cy="105" r="5.5" fill="#1e1b4b"/>
        <circle cx="164" cy="121" r="5.5" fill="#1e1b4b"/>
        <circle cx="196" cy="121" r="5.5" fill="#1e1b4b"/>
      </g>
    </svg>`,

  snakes: `
    <svg class="ia-svg ia-snakes" viewBox="0 0 360 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="slLad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#fde047"/>
        </linearGradient>
        <linearGradient id="slSnk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4ade80"/><stop offset="100%" stop-color="#059669"/>
        </linearGradient>
      </defs>
      <g opacity="0.22">
        <rect x="70" y="25" width="220" height="160" rx="14" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
        <path d="M70 65H290M70 105H290M70 145H290M125 25V185M180 25V185M235 25V185" stroke="#6ee7b7" stroke-width="1"/>
      </g>
      <g class="ia-climb">
        <line x1="98" y1="175" x2="178" y2="35" stroke="url(#slLad)" stroke-width="7" stroke-linecap="round"/>
        <line x1="126" y1="183" x2="206" y2="43" stroke="url(#slLad)" stroke-width="7" stroke-linecap="round"/>
        <path d="M104 162L134 170M119 136L149 144M134 110L164 118M149 84L179 92M164 58L194 66" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g class="ia-slither">
        <path d="M250 42 C295 62, 200 95, 255 122 C300 144, 212 162, 232 184" stroke="url(#slSnk)" stroke-width="14" stroke-linecap="round"/>
        <path d="M250 42 C295 62, 200 95, 255 122 C300 144, 212 162, 232 184" stroke="#dcfce7" stroke-width="3" stroke-dasharray="6 10" stroke-linecap="round" opacity="0.65"/>
        <circle cx="248" cy="40" r="13" fill="#22c55e" stroke="#052e16" stroke-width="2.5"/>
        <circle cx="243" cy="36" r="2.6" fill="#fff"/><circle cx="253" cy="36" r="2.6" fill="#fff"/>
        <circle cx="243" cy="36" r="1.2" fill="#052e16"/><circle cx="253" cy="36" r="1.2" fill="#052e16"/>
        <path d="M240 46L229 52M229 52L224 49M229 52L226 57" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round" class="ia-blink"/>
      </g>
      <circle cx="155" cy="96" r="11" fill="#fbbf24" stroke="#fff" stroke-width="2.5" class="ia-bounce"/>
    </svg>`,

  ludo: `
    <svg class="ia-svg ia-ludo" viewBox="0 0 360 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g class="ia-float-sm">
        <rect x="95" y="20" width="170" height="170" rx="22" fill="#f8fafc" stroke="#1e293b" stroke-width="5"/>
        <rect x="103" y="28" width="66" height="66" rx="12" fill="#e11d48"/>
        <rect x="191" y="28" width="66" height="66" rx="12" fill="#16a34a"/>
        <rect x="103" y="116" width="66" height="66" rx="12" fill="#0ea5e9"/>
        <rect x="191" y="116" width="66" height="66" rx="12" fill="#eab308"/>
        <rect x="115" y="40" width="42" height="42" rx="8" fill="#fff"/>
        <rect x="203" y="40" width="42" height="42" rx="8" fill="#fff"/>
        <rect x="115" y="128" width="42" height="42" rx="8" fill="#fff"/>
        <rect x="203" y="128" width="42" height="42" rx="8" fill="#fff"/>
        <polygon points="180,105 162,88 198,88" fill="#16a34a"/>
        <polygon points="180,105 198,88 198,122" fill="#eab308"/>
        <polygon points="180,105 198,122 162,122" fill="#0ea5e9"/>
        <polygon points="180,105 162,122 162,88" fill="#e11d48"/>
        <circle cx="136" cy="61" r="9" fill="#e11d48" stroke="#fff" stroke-width="2" class="ia-bounce"/>
        <circle cx="224" cy="61" r="9" fill="#16a34a" stroke="#fff" stroke-width="2" class="ia-bounce-d1"/>
        <circle cx="136" cy="149" r="9" fill="#0ea5e9" stroke="#fff" stroke-width="2" class="ia-bounce-d2"/>
        <circle cx="224" cy="149" r="9" fill="#eab308" stroke="#fff" stroke-width="2" class="ia-bounce"/>
        <circle cx="180" cy="105" r="14" fill="#fde047" stroke="#78350f" stroke-width="2.5" class="ia-pulse"/>
        <path d="M174 108L175 100L180 104L185 100L186 108Z" fill="#78350f"/>
      </g>
    </svg>`,

  chess: `
    <svg class="ia-svg ia-chess" viewBox="0 0 360 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="chGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
      </defs>
      <polygon points="40,185 320,185 268,128 92,128" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
      <g opacity="0.6">
        <path d="M110 128L82 185M145 128L130 185M180 128V185M215 128L230 185M250 128L278 185M70 156H290" stroke="#94a3b8" stroke-width="1.5"/>
      </g>
      <g class="ia-slide-l">
        <path d="M138 158H102L108 134C108 112 96 100 102 80C106 66 118 58 132 58L128 46L142 54C148 64 146 78 136 86L148 98L138 106L134 100L130 118C136 128 138 142 138 158Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3"/>
      </g>
      <g class="ia-slide-r">
        <rect x="218" y="144" width="44" height="14" rx="5" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>
        <path d="M224 144L228 84H252L256 144Z" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>
        <circle cx="240" cy="70" r="14" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>
        <path d="M240 42V58M232 50H248" stroke="url(#chGold)" stroke-width="4" stroke-linecap="round" class="ia-pulse"/>
      </g>
      <circle cx="180" cy="84" r="5" fill="#fde047" class="ia-pulse"/>
    </svg>`,

  tictactoe: `
    <svg class="ia-svg ia-ttt" viewBox="0 0 360 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#38bdf8" stroke-width="6" stroke-linecap="round" class="ia-draw">
        <line x1="150" y1="25" x2="150" y2="185"/>
        <line x1="210" y1="25" x2="210" y2="185"/>
        <line x1="95" y1="78" x2="265" y2="78"/>
        <line x1="95" y1="132" x2="265" y2="132"/>
      </g>
      <g stroke="#f472b6" stroke-width="7" stroke-linecap="round">
        <path d="M108 38L136 66M136 38L108 66"/>
        <path d="M166 91L194 119M194 91L166 119"/>
        <path d="M224 144L252 172M252 144L224 172"/>
      </g>
      <circle cx="238" cy="52" r="14" stroke="#fde047" stroke-width="6"/>
      <circle cx="122" cy="158" r="14" stroke="#fde047" stroke-width="6"/>
      <line x1="100" y1="30" x2="260" y2="180" stroke="#22d3ee" stroke-width="8" stroke-linecap="round" class="ia-strike"/>
    </svg>`,

  connect4: `
    <svg class="ia-svg ia-c4" viewBox="0 0 360 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="82" y="42" width="196" height="146" rx="16" fill="#1d4ed8" stroke="#93c5fd" stroke-width="4"/>
      <g>
        <circle cx="116" cy="76" r="15" fill="#0f172a"/><circle cx="158" cy="76" r="15" fill="#0f172a"/>
        <circle cx="202" cy="76" r="15" fill="#0f172a"/><circle cx="244" cy="76" r="15" fill="#0f172a"/>
        <circle cx="116" cy="116" r="15" fill="#0f172a"/><circle cx="158" cy="116" r="15" fill="#ef4444" class="ia-drop-2"/>
        <circle cx="202" cy="116" r="15" fill="#0f172a"/><circle cx="244" cy="116" r="15" fill="#facc15" class="ia-drop-3"/>
        <circle cx="116" cy="156" r="15" fill="#facc15" class="ia-drop-1"/>
        <circle cx="158" cy="156" r="15" fill="#facc15" class="ia-drop-2"/>
        <circle cx="202" cy="156" r="15" fill="#facc15" class="ia-drop-3"/>
        <circle cx="244" cy="156" r="15" fill="#ef4444" class="ia-drop-1"/>
      </g>
      <circle cx="202" cy="30" r="15" fill="#ef4444" stroke="#fff" stroke-width="2" class="ia-bounce"/>
      <line x1="108" y1="156" x2="210" y2="156" stroke="#22c55e" stroke-width="5" stroke-linecap="round" opacity="0.9" class="ia-pulse"/>
    </svg>`,

  dino: `
    <svg class="ia-svg ia-dino" viewBox="0 0 360 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="272" cy="52" r="24" fill="#fbbf24" class="ia-pulse"/>
      <path d="M20 158H340" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <g class="ia-scroll-x">
        <path d="M220 158V116H232V158M212 132H220V140H212M232 126H240V136H232" fill="#22c55e"/>
        <path d="M300 158V124H310V158M293 136H300V143H293" fill="#16a34a"/>
      </g>
      <g class="ia-flap">
        <path d="M286 72L302 64L312 74L296 76Z" fill="#f472b6"/>
      </g>
      <g class="ia-hop">
        <rect x="74" y="106" width="44" height="34" rx="5" fill="#f8fafc"/>
        <rect x="96" y="84" width="34" height="26" rx="5" fill="#f8fafc"/>
        <rect x="116" y="92" width="6" height="6" rx="1" fill="#0f172a"/>
        <rect x="60" y="114" width="16" height="10" rx="3" fill="#f8fafc"/>
        <rect x="80" y="140" width="9" height="18" rx="2" fill="#e2e8f0"/>
        <rect x="102" y="140" width="9" height="18" rx="2" fill="#e2e8f0"/>
      </g>
    </svg>`,

  monopoly: `
    <svg class="ia-svg ia-mono" viewBox="0 0 360 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g class="ia-rise-1">
        <rect x="72" y="88" width="42" height="90" rx="4" fill="#059669" stroke="#a7f3d0" stroke-width="2"/>
        <rect x="82" y="100" width="8" height="10" fill="#fef08a"/><rect x="96" y="100" width="8" height="10" fill="#fef08a"/>
        <rect x="82" y="120" width="8" height="10" fill="#fef08a"/><rect x="96" y="120" width="8" height="10" fill="#fef08a"/>
      </g>
      <g class="ia-rise-2">
        <rect x="128" y="48" width="52" height="130" rx="5" fill="#047857" stroke="#fde047" stroke-width="2.5"/>
        <rect x="140" y="62" width="10" height="12" fill="#fef08a"/><rect x="158" y="62" width="10" height="12" fill="#fef08a"/>
        <rect x="140" y="84" width="10" height="12" fill="#fef08a"/><rect x="158" y="84" width="10" height="12" fill="#fef08a"/>
        <rect x="140" y="106" width="10" height="12" fill="#fef08a"/><rect x="158" y="106" width="10" height="12" fill="#fef08a"/>
      </g>
      <g class="ia-rise-1">
        <rect x="194" y="70" width="44" height="108" rx="4" fill="#0d9488" stroke="#6ee7b7" stroke-width="2"/>
        <rect x="206" y="86" width="8" height="10" fill="#fef08a"/><rect x="220" y="86" width="8" height="10" fill="#fef08a"/>
        <rect x="206" y="108" width="8" height="10" fill="#fef08a"/><rect x="220" y="108" width="8" height="10" fill="#fef08a"/>
      </g>
      <g class="ia-bounce">
        <circle cx="272" cy="84" r="24" fill="#facc15" stroke="#fef08a" stroke-width="4"/>
        <text x="272" y="92" text-anchor="middle" fill="#78350f" font-size="26" font-weight="900" font-family="Fredoka,sans-serif">$</text>
      </g>
      <circle cx="104" cy="54" r="10" fill="#fde047" class="ia-float-sm"/>
      <circle cx="238" cy="40" r="8" fill="#fbbf24" class="ia-float"/>
    </svg>`,

  mobrush: `
    <svg class="ia-svg ia-mob" viewBox="0 0 360 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,190 320,190 220,40 140,40" fill="#1e1b4b" stroke="#fb923c" stroke-width="2.5" opacity="0.8"/>
      <line x1="180" y1="40" x2="180" y2="190" stroke="#fde047" stroke-width="3" stroke-dasharray="10 10" class="ia-pulse"/>
      <g class="ia-rush">
        <circle cx="180" cy="112" r="14" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
        <circle cx="152" cy="134" r="12" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
        <circle cx="208" cy="134" r="12" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
        <circle cx="130" cy="158" r="11" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
        <circle cx="164" cy="158" r="11" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
        <circle cx="196" cy="158" r="11" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
        <circle cx="230" cy="158" r="11" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
      </g>
      <circle cx="180" cy="128" r="56" stroke="#fb923c" stroke-width="3" stroke-dasharray="14 10" class="ia-spin-slow" style="transform-origin:180px 128px"/>
      <circle cx="180" cy="48" r="10" fill="#f43f5e" class="ia-pulse"/>
    </svg>`,
};
