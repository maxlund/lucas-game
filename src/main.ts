import 'phaser'
import { Boot } from './scenes/Boot'
import { Preload } from './scenes/Preload'
import { Game } from './scenes/Game'
import { UIScene } from './scenes/UIScene'

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#2c3e50',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false
    }
  },
  scene: [Boot, Preload, Game, UIScene],
  input: {
    keyboard: true,
    mouse: true,
    touch: true,
    gamepad: false
  }
}

// Start the game
window.game = new Phaser.Game(config)

// Handle window resize
window.addEventListener('resize', () => {
  window.game.scale.refresh()
})
