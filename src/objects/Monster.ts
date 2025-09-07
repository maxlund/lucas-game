import type { MonsterConfig } from '../types/global'
import type { Player } from './Player'

export class Monster extends Phaser.Physics.Arcade.Sprite {
  private config: MonsterConfig
  private player?: Player
  private currentWaypoint = 0
  private pauseTimer = 0
  private speed = 80
  private activationRadius = 150
  private pauseDuration = 1000 // ms
  private isActive = false

  constructor(scene: Phaser.Scene, config: MonsterConfig) {
    super(scene, config.x, config.y, config.textureKey ?? 'monster-lava')
    
    this.config = config
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    // Reduce monster size to a quarter of current
    this.setScale(0.15)
    this.body!.setSize(12, 12)
    this.setDepth(5)
    
    if (config.activationRadius) {
      this.activationRadius = config.activationRadius
    }
  }

  setPlayer(player: Player): void {
    this.player = player
  }

  update(_time: number, delta: number): void {
    if (!this.player) return

    if (this.config.type === 'chaser') {
      this.updateChaser()
    } else if (this.config.type === 'patroller') {
      this.updatePatroller(delta)
    }
  }

  private updateChaser(): void {
    if (!this.player) return

    const distance = Phaser.Math.Distance.Between(this.x, this.y, this.player.x, this.player.y)
    
    if (distance <= this.activationRadius) {
      this.isActive = true
    }

    if (this.isActive && this.player.health > 0) {
      // Chase player
      const angle = Phaser.Math.Angle.Between(this.x, this.y, this.player.x, this.player.y)
      this.setVelocity(
        Math.cos(angle) * this.speed,
        Math.sin(angle) * this.speed
      )
    } else {
      this.setVelocity(0, 0)
    }
  }

  private updatePatroller(delta: number): void {
    if (!this.config.waypoints || this.config.waypoints.length === 0) {
      this.setVelocity(0, 0)
      return
    }

    if (this.pauseTimer > 0) {
      this.pauseTimer -= delta
      this.setVelocity(0, 0)
      return
    }

    const targetWaypoint = this.config.waypoints[this.currentWaypoint]
    const distance = Phaser.Math.Distance.Between(this.x, this.y, targetWaypoint.x, targetWaypoint.y)

    if (distance < 10) {
      // Reached waypoint, pause and move to next
      this.pauseTimer = this.pauseDuration
      this.currentWaypoint = (this.currentWaypoint + 1) % this.config.waypoints.length
    } else {
      // Move toward current waypoint
      const angle = Phaser.Math.Angle.Between(this.x, this.y, targetWaypoint.x, targetWaypoint.y)
      this.setVelocity(
        Math.cos(angle) * this.speed * 0.7, // Patrollers move slower
        Math.sin(angle) * this.speed * 0.7
      )
    }
  }

  onCollidePlayer(player: Player): void {
    if (player.isInvulnerable()) return
    
    player.takeDamage(1)
    
    // Knockback effect
    const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y)
    player.setVelocity(
      Math.cos(angle) * 200,
      Math.sin(angle) * 200
    )
  }

  reset(): void {
    this.setPosition(this.config.x, this.config.y)
    this.setVelocity(0, 0)
    this.currentWaypoint = 0
    this.pauseTimer = 0
    this.isActive = false
  }
}
