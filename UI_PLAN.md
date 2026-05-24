You are a senior frontend engineer and UI/UX designer.

I’m building a web-based Mahjong Hand Betting Game using Next.js, TypeScript, Tailwind CSS, Framer Motion, and XState.

Build a polished, premium, smooth UI for the game.

Game concept:

- User starts from a landing page.
- Landing page has:
  - Game title
  - Short description
  - New Game button
  - Leaderboard card showing top 5 scores
- Game screen has:
  - Current score
  - Draw pile count
  - Discard pile count
  - Reshuffle remaining count
  - Current hand section with Mahjong tiles
  - Current hand total
  - Bet Higher and Bet Lower buttons
  - Exit button
  - Round result state
  - History section with previous hands
  - Game Over screen with final score and Play Again button

Use my existing XState machine from:
src/features/game/machine/game.machine.ts
and use:
src/features/game/hooks/useGame.ts

Important:

- Do not change the machine logic unless needed.
- UI should send events using GameEventType:
  - START_GAME
  - BET_HIGHER
  - BET_LOWER
  - NEXT_ROUND
  - EXIT

Design direction:
Create a premium casino / mahjong inspired UI, but modern and clean. It should feel like a polished technical assessment project, not a basic demo.

Color palette:

- Background: #0B1020
- Surface/Card: #111827
- Surface elevated: #1F2937
- Primary Emerald: #10B981
- Primary Hover: #059669
- Gold Accent: #F59E0B
- Red Accent: #EF4444
- Text Primary: #F9FAFB
- Text Secondary: #9CA3AF
- Border: rgba(255,255,255,0.08)

Font:
Use Inter for general UI.
Use Playfair Display or Cinzel for the game title/headings to give a premium game feeling.
Add them via Google Fonts or Next.js font imports.

UI style:

- Dark elegant background
- Subtle radial gradients
- Glassmorphism cards
- Soft borders
- Rounded 2xl corners
- Smooth hover states
- Smooth transitions
- Framer Motion animations for:
  - page enter
  - card enter
  - tile reveal
  - button hover/tap
  - result message
  - history item appearing
- Use responsive layout.
- Must look good on mobile and desktop.

Components to create:
src/features/game/components/
LandingPage.tsx
GameScreen.tsx
GameHeader.tsx
CurrentHand.tsx
MahjongTile.tsx
GameActions.tsx
GameStats.tsx
HistoryPanel.tsx
RoundResult.tsx
GameOverScreen.tsx

Build the UI with clean component separation.

MahjongTile requirements:

- Render each tile as a beautiful small vertical tile card.
- White/off-white tile background.
- Dark text.
- Slight shadow.
- Rounded corners.
- Different visual accent depending on tile category:
  - NUMBER: emerald accent
  - DRAGON: red accent
  - WIND: gold accent
- Show tile label clearly.
- On hover, tile slightly lifts.
- On reveal, animate from opacity 0 and y 12 to opacity 1 and y 0.

Game layout:
Desktop:

- Centered max-width container.
- Header at top.
- Main game area grid:
  - Left/main: current hand, actions, result
  - Right/sidebar: stats and history

Mobile:

- Stack everything vertically.
- Buttons full width.

UX details:

- Disable Bet Higher / Bet Lower unless state is playing.
- Show Next Round button only when state is roundResult.
- Show Game Over screen when state is gameOver.
- Show Landing Page when state is idle.
- Exit button should be visible during game states.
- Use clear empty states for history and leaderboard.

Code requirements:

- TypeScript only.
- Tailwind CSS only for styling.
- Framer Motion for animations.
- No external UI library unless already installed.
- Keep components simple and readable.
- Avoid putting game logic inside UI components.
- Use useGame() hook as the source of truth.
- Use state.matches() or values from useGame() to conditionally render UI.
- Make sure the UI compiles.

Also add small helper functions if needed:

- formatTileLabel(tile)
- getTileCategoryStyle(tile)

Deliver all component code and update the main page to render the game UI.
