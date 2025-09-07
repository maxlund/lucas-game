export class Player extends Phaser.Physics.Arcade.Sprite {
  public health = 3
  public maxHealth = 3
  private invulnerable = false
  private speed = 140
  private blinkTween?: Phaser.Tweens.Tween

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'player-ash')
    
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    this.setCollideWorldBounds(true)
    // Make player much smaller and adjust collider
    this.setScale(0.06)
    this.body!.setSize(10, 10)
    this.setDepth(10)
  }

  takeDamage(amount: number): void {
    if (this.invulnerable || this.health <= 0) return

    this.health -= amount
    this.invulnerable = true

    // Camera shake
    this.scene.cameras.main.shake(100, 0.02)

    // Blink effect
    this.blinkTween = this.scene.tweens.add({
      targets: this,
      alpha: 0.3,
      duration: 100,
      yoyo: true,
      repeat: 5,
      onComplete: () => {
        this.alpha = 1
        this.invulnerable = false
      }
    })

    // Emit damage event for UI updates
    this.scene.events.emit('playerDamaged', this.health)

    if (this.health <= 0) {
      this.scene.events.emit('playerDied')
    }
  }

  heal(amount: number): void {
    if (this.health >= this.maxHealth) return
    
    this.health = Math.min(this.health + amount, this.maxHealth)
    this.scene.events.emit('playerHealed', this.health)
  }

  move(direction: { x: number; y: number }): void {
    if (this.health <= 0) return

    this.setVelocity(direction.x * this.speed, direction.y * this.speed)
  }

  isInvulnerable(): boolean {
    return this.invulnerable
  }

  reset(x: number, y: number): void {
    this.setPosition(x, y)
    this.setVelocity(0, 0)
    this.health = this.maxHealth
    this.invulnerable = false
    this.alpha = 1
    
    if (this.blinkTween) {
      this.blinkTween.destroy()
    }
  }
}
