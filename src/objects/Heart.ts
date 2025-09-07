import type { HeartConfig } from '../types/global'
import type { Player } from './Player'

export class Heart extends Phaser.Physics.Arcade.Sprite {
  private config: HeartConfig
  private floatTween?: Phaser.Tweens.Tween

  constructor(scene: Phaser.Scene, config: HeartConfig) {
    super(scene, config.x, config.y, 'heart')
    
    this.config = config
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    this.body!.setSize(16, 16)
    this.setDepth(3)
    
    // Add floating animation
    this.floatTween = scene.tweens.add({
      targets: this,
      y: this.y - 5,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    })
  }

  onCollectByPlayer(player: Player): void {
    if (player.health >= player.maxHealth) return
    
    player.heal(1)
    
    // Particle effect
    const particles = this.scene.add.particles(this.x, this.y, 'heart', {
      speed: { min: 50, max: 100 },
      scale: { start: 0.3, end: 0 },
      lifespan: 300,
      quantity: 5
    })
    
    // Remove particle emitter after a short delay
    this.scene.time.delayedCall(500, () => {
      particles.destroy()
    })
    
    this.destroy()
  }

  reset(): void {
    this.setPosition(this.config.x, this.config.y)
    this.setVisible(true)
    this.setActive(true)
    
    if (this.floatTween) {
      this.floatTween.restart()
    }
  }

  destroy(): void {
    if (this.floatTween) {
      this.floatTween.destroy()
    }
    super.destroy()
  }
}
