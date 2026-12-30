# PocketPlay â€” Complete Application Documentation

> **Built by Nityant Singhal**  
> **Copyright Â© 2026 Nityant Singhal. All Rights Reserved.**  
> **Version:** 1.0 (GitHub Pages Launch Edition)  
> **Tech Stack:** Pure HTML5, CSS3, Vanilla JavaScript (ES6+), Canvas 2D, SVG, WebGL2, Three.js (zero build step)

---

## Table of Contents
1. [Vision & The 1,000-Save Ambition](#1-vision--the-1000-save-ambition)
2. [Copyright, Cloning & Usage Terms](#2-copyright-cloning--usage-terms)
3. [Project Architecture & File Map](#3-project-architecture--file-map)
4. [Hub Platform Features (PocketPlay Launcher)](#4-hub-platform-features-pocketplay-launcher)
5. [Complete Breakdown of All 8 Standalone Games](#5-complete-breakdown-of-all-8-standalone-games)
   - [Mob Rush](#51-mob-rush-3d-crowd-action)
   - [Iron Gambit](#52-iron-gambit-grandmaster-chess)
   - [Crown Clash](#53-crown-clash-tactical-ludo)
   - [Empire Rush](#54-empire-rush-city-tycoon)
   - [Venom Ascent](#55-venom-ascent-snake--ladder)
   - [Gravity Drop](#56-gravity-drop-four-in-a-row)
   - [Dune Sprint](#57-dune-sprint-endless-runner)
   - [Neon Grid](#58-neon-grid-ultimate-tic-tac-toe)
6. [Storage Keys (`localStorage`)](#6-storage-keys-localstorage)
7. [Cloning & Running Locally](#7-cloning--running-locally)
8. [How to Add More Games Later](#8-how-to-add-more-games-later)
9. [Future Scaling Roadmap (After 1,000 Saves)](#9-future-scaling-roadmap-after-1000-saves)

---

## 1. Vision & The 1,000-Save Ambition

**PocketPlay** was created to prove that browser games don't need app stores, gigabyte downloads, forced ads, or slow loading screens. Open one link on a **laptop** or **mobile phone** and instantly jump into 8 polished gamesâ€”either solo against smart, non-repetitive bots or face-to-face on the same device.

### ðŸŽ¯ Our Milestone Goal: **1,000 Saves / Stars**
This public launch is **Phase 1**. Our ambition is to reach **1,000 saves / GitHub stars / bookmarks** from players and fellow builders around the world. Once we hit **1,000 saves**, we plan to scale PocketPlay into **Phase 2**:
- Add brand-new games (Reversi, Checkers, Memory Flip, Carrom / Air Hockey, Word Arena)
- Connect a free cloud backend (**Supabase / Firebase**) for globally unique `@usernames` and cross-device login
- Enable live **online multiplayer** via Room Codes (play with friends across the world)
- Launch global **Elo & High-Score leaderboards**
- Package PocketPlay as an installable **PWA** (offline play + home-screen icon)

If you enjoy PocketPlay, **star or save the repository** to help unlock Phase 2!

---

## 2. Copyright, Cloning & Usage Terms

**Copyright Â© 2026 Nityant Singhal. All Rights Reserved.**

- Anyone is welcome to **open, play, clone, and explore** this repository for **personal use, learning, and local play**.
- **Attribution & Ownership:** Original code, game concepts, branding (**PocketPlay**), and credits (**Built by Nityant Singhal**) remain the intellectual property of **Nityant Singhal**.
- Do **not** remove the copyright headers or creator credits, or re-publish the project claiming original authorship without explicit written permission from the creator.

---

## 3. Project Architecture & File Map

PocketPlay uses a **zero-build, static architecture** so it runs straight off disk or GitHub Pages. Every single game lives inside the **`games/`** folder as a **fully self-contained standalone HTML file** (you can even double-click any game directly without opening the hub!).

```text
pocket-games-hub/
â”œâ”€â”€ index.html              # Main PocketPlay launcher UI & modals
â”œâ”€â”€ styles.css              # Complete design system, 5 themes, 2D/3D styles, animations
â”œâ”€â”€ README.md               # Quick-start overview & GitHub Pages steps
â”œâ”€â”€ Documentation.md        # This complete technical & feature manual
â”œâ”€â”€ js/
â”‚   â”œâ”€â”€ intros.js           # Custom animated SVG banner art for all 10 screens
â”‚   â”œâ”€â”€ core.js             # Launcher engine: themes, profile, rules, modals, routing
â”‚   â””â”€â”€ embedded.js         # Registers all 8 standalone games (hasOwnChrome: true)
â””â”€â”€ games/                  # ALL 8 standalone single-file HTML games live here
    â”œâ”€â”€ mob-rush.html       # ~172 KB â€” Three.js 3D crowd action game (v3.0)
    â”œâ”€â”€ iron-gambit.html    # ~49 KB  â€” Grandmaster Chess (Alpha-Beta, Opening Book, Puzzles)
    â”œâ”€â”€ crown-clash.html    # ~39 KB  â€” Tactical Ludo (10 colors, 8 boards, Power Ludo)
    â”œâ”€â”€ empire-rush.html    # ~36 KB  â€” City Tycoon (2â€“6P, Deeds, Houses/Hotels, Mortgage)
    â”œâ”€â”€ venom-ascent.html   # ~31 KB  â€” Snake & Ladder (Random boards, Mystery Shields)
    â”œâ”€â”€ gravity-drop.html   # ~29 KB  â€” Four in a Row (7Ã—6 & 8Ã—7, Hint, Undo, 5-tier bots)
    â”œâ”€â”€ dune-sprint.html    # ~27 KB  â€” Endless Runner (Double Jump, 4 Powerups, Achievements)
    â””â”€â”€ neon-grid.html      # ~27 KB  â€” Ultimate Tic Tac Toe (3Ã—3, 4Ã—4, 5Ã—5 Pro)
```

> **Note on legacy files:** Older modular prototypes (`js/chess.js`, `js/connect4.js`, `js/dino.js`, `js/ludo.js`, `js/monopoly.js`, `js/snakes.js`, `js/tictactoe.js`) are no longer loaded by `index.html` and may be safely deleted when cleaning the repo. **Never delete** `js/intros.js`, `js/core.js`, or `js/embedded.js`.

---

## 4. Hub Platform Features (PocketPlay Launcher)

| Feature | Details |
|---|---|
| **Two-Phase Cinematic Intro** | Dark obsidian crest reveal (`BUILT BY NITYANT SINGHAL`) â†’ animated hero stage, rising ember `<canvas>`, strobe glow, diagonal gold/cyan glint sweep, feature pills, progress bar, **PRO TIP**, and instant `SKIP â†’`. |
| **Spotlight Hero Banner** | Featured launcher section with one-click **`ðŸ”¥ Launch Mob Rush`**, **`â™Ÿ Play Iron Gambit`**, **`About Creator`**, and live stats (`8 Games`, `60+ Board Themes`, `5 Bot Tiers`, `2â€“6P Local Play`). |
| **Category Filter Bar** | Instant filtering: `All Games`, `3D Action`, `Strategy`, `Board & Party`, `Quick Arcade`. |
| **Illustrated Game Cards** | Each card features bespoke inline SVG artwork, bold studio title, classic subtitle, player tag, feature chips, and a dedicated **`?`** quick-rules button. |
| **Zero Duplicate Controls** | Every standalone game declares `hasOwnChrome: true`. When launched, PocketPlay hides its own topbar, `Pause`, `Rules`, `Setup`, and `Turn` bars so each game occupies `100vw Ã— 100dvh` with **only one** floating `â† Hub` / `â†— Full Tab` pill and **only its own native Pause button**. |
| **Automatic Device Detection** | Detects mobile/touch vs. laptop/desktop and adjusts default hints accordingly (vs. smart bot on laptop; face-to-face same device on mobile). |
| **UI Themes & 2D/3D Toggle** | 5 global hub color combinations (`Midnight`, `Emerald`, `Sunset`, `Royal`, `Cyber`) plus global **Flat 2D / Tactile 3D** view style toggle. |
| **Profile & Unique `@username`** | First-time visitor setup with Display Name and Instagram/Twitter-style username validation (`3â€“30` chars, letters/numbers/`.`/`_`, no leading/trailing/double dots). Local registry prevents duplicate usernames in the same browser. *(Note: OTP/email recovery was intentionally removed.)* |
| **Online Lobby / Room Codes** | Generates/validates 6-character Room Codes in the UI, ready for future WebRTC / Supabase real-time sync. |
| **About Creator Modal** | Dedicated showcase featuring **Nityant Singhal** (*Mob Rush* & PocketPlay creator). |
| **Fullscreen, Sound & Exit Safety** | One-click Fullscreen toggle (`â›¶`), global audio mute (`ðŸ”Š`/`ðŸ”‡`), and double-confirm **Exit** modal (`Keep Playing` / `Yes, Exit`) to prevent accidental game loss. |
| **Web Audio Synth SFX** | Zero external audio files requiredâ€”procedural clicks, dice rattles, captures, climbs, slides, jumps, coins, checks, and victory fanfares generated via Web Audio API. |

---

## 5. Complete Breakdown of All 8 Standalone Games

### 5.1 Mob Rush *(3D Crowd Action)*
- **File:** `games/mob-rush.html` (~172 KB)
- **Creator:** Nityant Singhal
- **Engine:** Three.js r128 3D engine (v3.0).
- **Core Features:**
  - Ember District 3D crowd combat arena with **20-second opening truce**
  - **10 species**, **44 colors**, **54 quests/challenges**, metals (`+5/+10/+15`)
  - **Active abilities:** `Q` (+20), `E`/`Space` (Sprint), `M` (Magnet), `R` (Shield), `F` (Repel)
  - **Controls:** Mouse follow/hold, `WASD`/Arrows, or floating mobile touch joystick.

### 5.3 Iron Gambit *(Grandmaster Chess)*
- **File:** `games/iron-gambit.html` (~49 KB)
- **Modes:** Vs Alpha-Beta Bot | 2P Same Device | **6 Tactical Puzzles**
- **Play As:** White / Black / Random
- **Chess Engine:** Full **Alpha-Beta Negamax** with **Piece-Square Tables** (all 6 piece types), **MVV-LVA move ordering**, checkmate-distance scoring, **5 Elo tiers (`600`, `950`, `1250`, `1550`, `1900`)**, and **realistic human-like think time** so players can also win on clock!
- **Rules & Features:**
  - Complete legal chess: castling (kingside & queenside), en passant, pawn promotion modal, check, checkmate, stalemate, 50-move rule
  - **Live Opening Book detection:** Italian Game, Ruy Lopez, Scotch Game, Sicilian, French, Caro-Kann, Scandinavian, Kingâ€™s Gambit, Queenâ€™s Gambit, Kingâ€™s Indian, London System, English, RÃ©ti
  - **Live Evaluation Bar** (animated White vs. Black positional advantage bar)
  - **9 Board & Piece Themes + `Random`:** Tournament Green, Walnut Wood, Ocean Blue, Slate Glass, Coral Rose, Marble Ivory, Royal Purple, Obsidian Gold, Cyber Mint
  - **Time Controls:** `No Limit`, `1m`, `2m`, `3m`, `5m`, `10m`, `15m`, `30m`, `1h`, `2h` + **Increment** (`+0s` to `+10s`) with low-time red alert
  - **Tools:** `2D/3D` toggle, `Hint` (highlights from & to squares), `Undo`, `Flip`, **Captured pieces + `+N` material advantage**, **SAN Move History**, **Copy PGN**, **Download `.pgn`**, **Offer Draw**, **Resign**
  - **6 Built-in Puzzles:** Scholarâ€™s Mate, Back Rank Strike, Queen Ladder, Smothered Knight, Corner Squeeze, Rook Finale
  - **Saved Career:** Elo Rating (starts at 1200, K=32), Wins, Losses, Draws, Puzzles Solved.

### 5.4 Crown Clash *(Tactical Ludo)*
- **File:** `games/crown-clash.html` (~39 KB)
- **Players:** 2, 3, or 4 (Vs Tactical Bots or Same Device)
- **Seat Logic:** Human Player 1 always starts in the **bottom-left corner** against bots.
- **Rules Presets:**
  - **Classic:** Roll 6 to exit yard; triple-6 forfeits turn
  - **Quick Sprint:** Start with 1 goti already out on the board
  - **âš¡ Power Ludo:** Mystery lightning tiles grant `+2` / `+3` surge or a Bonus Roll
- **Customization:**
  - **10 Goti Colors:** Royal Blue, Crimson, Emerald, Gold, Amethyst, Coral, Hot Pink, Teal, Indigo, Lime
  - **8 Board Themes + `Random`:** Classic Cream, Royal Gold, Midnight Slate, Warm Wood, Mint Garden, Sunset Velvet, Arctic Frost, Candy Pop
  - **5 Board Patterns + `Random`:** Smooth, Diamonds, Polka Dots, Chevrons, Woven Grid
  - **2D/3D Toggle**, Custom Player Names, Bot Speed (`Normal` / `Fast` / `Turbo`), Auto-Roll
- **Analytics & Bots:** Tactical bot evaluates captures, safe stars, home entry & yard exits across 5 difficulty tiers; live `%` race progress bars, capture/event feed, match counters, and persistent Career Records.

### 5.5 Empire Rush *(City Tycoon)*
- **File:** `games/empire-rush.html` (~36 KB)
- **Players:** 2â€“6 (Vs Smart Bots or Same Device)
- **Starting Cash:** `$1000` (Fast), `$1500` (Classic), `$2200` (Billionaire)
- **Core Economy:**
  - 32-space Indian-city board (Jaipur, Pune, Goa, Surat, Kochi, Lucknow, Indore, Nagpur, Bhopal, Kolkata, Chennai, Hyderabad, Ahmedabad, Bengaluru, Delhi, Noida, Mumbai + 4 Railways, Tax, Chance, Community Chest, GO, Jail, Free Parking)
  - **2-Dice Roll with Doubles Bonus** (3 doubles in a row â†’ straight to Jail!)
  - **Interactive Deed Cards:** Tap ANY city on the board to view price, base rent, upgraded rent, mortgage value, and owner
  - **Build Houses (`ðŸ ` Lv 1â€“4) & Hotels (`ðŸ¨` Lv 5)** for multiplied rent
  - **Mortgage / Unmortgage** properties for emergency cash
  - **Jail Bail (`$50`)** or skip 1 turn
  - **8 Board Themes + `Random`**, `2D/3D` toggle, Custom Player Names
  - **Analytics:** Live Net Worth Leaderboard (Cash + Deeds + Houses âˆ’ Mortgages), Transaction Ledger, and saved Career Vault (`Wins`, `Matches`, `Best Net Worth`, `Deeds Built`).

### 5.6 Venom Ascent *(Snake & Ladder)*
- **File:** `games/venom-ascent.html` (~31 KB)
- **Players:** 2â€“4 (Vs Bots or Same Device)
- **Dynamic Board Generator:** Builds a **fresh, balanced, non-overlapping random layout** every single match.
- **3 Hazard Presets:** `Easy` (10 Ladders / 5 Snakes), `Balanced` (8 / 8), `Chaos` (6 Ladders / 11 Snakes!)
- **Mystery Tiles (`â­`):** 4 random bonus tiles per match grant **Venom Shield (`ðŸ›¡ï¸` â€” blocks next snake bite)**, **+3 Jump**, or **Bonus Roll**.
- **Rules & Features:** Exact Roll to 100 vs. Easy Finish toggle, Corner Dice docks, **8 Board Themes + `Random`**, `2D/3D` toggle, Custom Names, Auto-Roll, Roll Speed (`Normal`/`Fast`/`Turbo`), race progress bars, live event feed, and saved Career Records.

### 5.7 Gravity Drop *(Four in a Row)*
- **File:** `games/gravity-drop.html` (~29 KB)
- **Modes:** Classic `7Ã—6` | Giant `8Ã—7` | Vs Smart Bot | 2P Same Device
- **Customization:** **4 Disc Color Pairs** (Gold/Red, Cyan/Pink, Lime/Violet, Amber/Ice), **8 Board Themes + `Random`**, `2D/3D` toggle, Custom Player Names
- **Engine & Tools:** 5-tier threat/lookahead bot, hover column preview disc, animated gravity drop, winning 4-disc highlight beam, **Hint**, **Undo**, Move History, and persistent win streaks.

### 5.8 Dune Sprint *(Endless Runner)*
- **File:** `games/dune-sprint.html` (~27 KB)
- **Speeds:** Chill | Normal | Turbo
- **Worlds:** **8 World Themes + `Random`** (Sunny Desert, Neon Night, Candy Skies, Arctic Snow, Jungle Dawn, Sunset Canyon, Retro Slate, Cyber Grid)
- **Gameplay:** **Double Jump** (tap Jump twice in mid-air), duck under flying birds, parallax mountains, dynamic day/night cycle, dust/particle bursts
- **4 Powerups:** `ðŸ›¡ï¸ Shield` (blocks 1 hit), `ðŸ§² Coin Magnet`, `âš¡ 2Ã— Score`, `ðŸ¢ Slow-Mo`
- **Progression:** Collectible golden **Coins**, **6 Unlockable Achievements**, **Top 5 Runs Leaderboard**, lifetime Coins & High Score saved automatically.

### 5.9 Neon Grid *(Ultimate Tic Tac Toe)*
- **File:** `games/neon-grid.html` (~27 KB)
- **Modes:** `3Ã—3 Classic` (3 in row) | `4Ã—4 Extended` (4 in row) | `5Ã—5 Pro` (4 in row)
- **Customization:** **4 Mark Styles** (`X/O`, `âš”/ðŸ›¡`, `ðŸ”¥/â„`, `â˜…/â—†`), **8 Board Themes + `Random`**, `2D/3D` toggle, Custom Names
- **Engine & Tools:** Alpha-beta minimax for `3Ã—3` + fork/threat heuristic for `4Ã—4` & `5Ã—5` across 5 tiers, **Hint**, **Undo**, Move History, and persistent Career Records & Streaks.

---

## 6. Storage Keys (`localStorage`)

All user stats and settings stay privately in the player's browser (no external tracking):

| Key | Purpose |
|---|---|
| `pocketplay_profile_v1` | Hub display name, `@username`, Elo |
| `pocketplay_usernames_v1` | Browser-local unique `@username` registry |
| `ig_career_v3` | Iron Gambit Elo, wins, losses, draws, solved puzzles |
| `cc_career_v3` | Crown Clash wins, matches, captures, sixes |
| `er_career_v3` | Empire Rush wins, matches, best net worth, houses built |
| `va_career_v3` | Venom Ascent wins, matches, climbs, shield saves |
| `gd_career_v3` | Gravity Drop P1/P2 wins, draws, streaks |
| `ds_career_v3` | Dune Sprint high score, lifetime coins, top 5 runs, achievements |
| `ng_career_v3` | Neon Grid X/O wins, draws, streaks |

---

## 7. Cloning & Running Locally

Anyone can clone and run PocketPlay in under 30 seconds:

```bash
git clone https://github.com/<your-username>/pocketplay.git
cd pocketplay
```

Then simply **double-click `index.html`** to open the full PocketPlay hub in any modern browserâ€”**no `npm install`, no build step, no server required!**  
You can also double-click any individual file inside `games/` (e.g., `games/iron-gambit.html`) to launch that game directly.

---

## 8. How to Add More Games Later

Adding Game #10 takes just 3 steps without touching any existing game:

1. Create your self-contained file: `games/my-new-game.html` (include copyright header & its own Pause/Rules).
2. Add its animated SVG banner inside `js/intros.js` (`window.GAME_INTRO_ART.mygame`).
3. Register it in `js/embedded.js` using `registerStandalone({ id, title, cardTitle, classicSub, category, tag, cardClass, description, meta, subtitle, url: 'games/my-new-game.html' })`.

---

## 9. Future Scaling Roadmap (After 1,000 Saves)

Once PocketPlay reaches **1,000 saves / stars**, planned Phase 2 upgrades include:
- **Cloud Accounts & Sync:** Free Supabase or Firebase Auth for cross-device login & globally unique `@usernames`
- **Live Online Multiplayer:** Real-time room-code matchmaking across devices
- **Global Leaderboards:** Live Chess Elo, Dune Sprint High Score, and Career Wins boards
- **PWA / Offline App Mode:** `manifest.json` + Service Worker for one-tap mobile installation
- **New Flagship Games:** Reversi, Checkers, Memory Flip, Air Hockey / Carrom, and Word Arena

---

*PocketPlay â€” Built by **Nityant Singhal** Â· Â© 2026 All Rights Reserved.*  
*GitHub: [github.com/Nityant-Singhal](https://github.com/Nityant-Singhal) Â· Instagram: [@nityant.singhal](https://www.instagram.com/nityant.singhal/?hl=en)*
