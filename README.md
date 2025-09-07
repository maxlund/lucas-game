# Lucas Cave Game

A simple, kid-friendly top-down 2D cave game built with TypeScript and Phaser 3.

## Quick Start

**Requirements:** Node.js 18+

```bash
npm install
npm run dev
```

The game will be available at http://localhost:5173/

## How to Play

### Goal
Navigate through the cave, avoid lava and monsters, collect heart pickups, and reach the golden exit tile to win!

### Controls
- **Desktop:** Arrow keys or WASD to move
- **Touch/Mobile:** On-screen joystick appears automatically

### Game Elements
- 🧙‍♂️ **Player** (adventurer character): That's you! A detailed character with brown hair, blue tunic, and brown pants. You start with 3 hearts
- ❤️ **Hearts** (detailed heart pickups): Sparkling red hearts that restore health (up to 3 hearts max)
- 👹 **Monsters** (scary creatures): 
  - **Chasers**: Spiky red creatures with glowing eyes that activate when you get close and pursue you
  - **Patrollers**: Follow preset paths with claws and menacing appearance, pause at waypoints
- 🌋 **Lava** (bubbling molten rock): Detailed lava tiles with hot spots - standing on lava damages you every 0.75 seconds
- 🔥 **Fire Walls** (molten stone barriers): Dark stone walls with glowing fire veins - these block movement AND damage you every 0.75 seconds when touching them
- ✨ **Exit** (magical portal): Glowing golden portal with sparkles and bright center - touch this to win!
- 🗻 **Walls** (cave stone): Detailed stone blocks with cracks and texture that block movement but are safe to touch

### UI Features
- **Hearts Display:** Shows your current health in the top-left
- **Restart Button:** Top-right corner to restart anytime
- **Mute Toggle:** Control audio (currently visual-only as audio is optional)
- **On-screen Joystick:** Automatically appears on touch devices
- **Game Over/Win Screens:** Big "Play Again" button when you die or win

## Customization

### Tweaking the Map
Edit the `levelData` array in `/src/scenes/Game.ts`:
- `0` = Ground (safe to walk on)
- `1` = Wall (blocks movement, safe to touch)
- `2` = Lava (damages player, can walk through)
- `3` = Fire Wall (blocks movement AND damages player)
- `4` = Exit (win condition)

### Monster Configuration
Modify monster spawn points and behavior in the `createMonsters()` method in `/src/scenes/Game.ts`:

```typescript
const monsterConfigs = [
  // Chaser that activates within 200 pixels
  { x: 8 * TILE_SIZE, y: 8 * TILE_SIZE, type: 'chaser', activationRadius: 200 },
  
  // Patroller with custom waypoint path
  { x: 25 * TILE_SIZE, y: 5 * TILE_SIZE, type: 'patroller', waypoints: [
    { x: 25 * TILE_SIZE, y: 5 * TILE_SIZE },
    { x: 35 * TILE_SIZE, y: 5 * TILE_SIZE },
    // ... more waypoints
  ]}
]
```

### Heart Pickup Locations
Modify heart spawn points in the `createHearts()` method:

```typescript
const heartConfigs = [
  { x: 6 * TILE_SIZE, y: 6 * TILE_SIZE },
  { x: 30 * TILE_SIZE, y: 15 * TILE_SIZE },
  // Add more heart locations
]
```

### On-Screen Joystick
The joystick automatically shows on touch devices and hides on desktop. To force enable/disable it, modify the `isTouchDevice` detection in `/src/systems/Input.ts`:

```typescript
// Force enable joystick
this.isTouchDevice = true

// Force disable joystick  
this.isTouchDevice = false
```

### Audio
Audio is currently handled via the mute button in the UI, but no actual sounds are implemented. To add sounds:

1. Add sound files to `/public/` directory
2. Load them in the Preload scene
3. Play them using `this.sound.play('soundKey')` in relevant game events

## Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Game Stats

The game automatically saves your progress to localStorage:
- **Best Time:** Fastest completion time
- **Deaths:** Total number of deaths

These stats are saved in the `SaveSystem` and persist between sessions.

## Technical Details

### Architecture
- **Vite** for fast development and building
- **TypeScript** for type safety
- **Phaser 3** with Arcade Physics
- **ESLint + Prettier** for code quality
- **Detailed runtime graphics** (all sprites procedurally generated - no external assets needed)

### File Structure
```
src/
├── main.ts              # Game initialization
├── scenes/              # Game scenes
│   ├── Boot.ts         # Initial loading screen
│   ├── Preload.ts      # Asset generation and preloading
│   ├── Game.ts         # Main game logic
│   └── UIScene.ts      # UI overlay (hearts, buttons)
├── objects/             # Game entities
│   ├── Player.ts       # Player character
│   ├── Monster.ts      # Enemy AI
│   └── Heart.ts        # Health pickups
├── systems/             # Game systems
│   ├── Input.ts        # Input handling + joystick
│   └── Save.ts         # LocalStorage management
└── types/
    └── global.d.ts     # TypeScript definitions
```

### Performance
- Compact 40x30 tilemap for smooth performance
- Efficient collision detection using Arcade Physics
- Minimal particle effects for visual polish
- Optimized for both desktop and mobile devices

## Troubleshooting

### Game won't start
- Make sure you're using Node.js 18 or higher
- Try deleting `node_modules` and running `npm install` again

### Poor performance on mobile
- The game is optimized for modern devices
- Try closing other apps and refreshing the page
- Check if hardware acceleration is enabled in your browser

### Joystick not appearing on mobile
- Make sure you're accessing the game via touch on a mobile device
- The joystick only appears when touch input is detected
- Try tapping the screen once to activate touch mode