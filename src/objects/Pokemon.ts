import type { PokemonConfig } from '../types/global'

export class Pokemon extends Phaser.Physics.Arcade.Sprite {
  private config: PokemonConfig
  private floatTween?: Phaser.Tweens.Tween
  private wanderTimer = 0
  private wanderIntervalMs = 1200
  private speed = 60

  constructor(scene: Phaser.Scene, config: PokemonConfig) {
    super(scene, config.x, config.y, config.textureKey)
    this.config = config

    scene.add.existing(this)
    scene.physics.add.existing(this)

    // Resize body based on current texture dimensions with a max cap for fairness
    // Scale down big sprites to fit the game tile size
    // Double previous size target for better visibility
    const desiredMax = 56
    const scaleX = Math.min(1.2, desiredMax / this.width)
    const scaleY = Math.min(1.2, desiredMax / this.height)
    const scale = Math.min(scaleX, scaleY)
    this.setScale(scale)
    const bw = Math.min(desiredMax, Math.max(16, this.width * scale))
    const bh = Math.min(desiredMax, Math.max(16, this.height * scale))
    this.body!.setSize(bw, bh)
    this.setDepth(6)
    this.setCollideWorldBounds(true)
    this.setBounce(1, 1)

    // Subtle floating animation to make them feel alive
    this.floatTween = scene.tweens.add({
      targets: this,
      y: this.y - 6,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    })
  }

  destroy(): void {
    this.floatTween?.destroy()
    super.destroy()
  }

  update(_time: number, delta: number): void {
    // Simple wandering: every interval, pick a random direction and move
    this.wanderTimer += delta
    if (this.wanderTimer >= this.wanderIntervalMs) {
      this.wanderTimer = 0
      const angle = Phaser.Math.FloatBetween(0, Math.PI * 2)
      this.setVelocity(Math.cos(angle) * this.speed, Math.sin(angle) * this.speed)
    }
  }
}


