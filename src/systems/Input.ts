import type { JoystickInput } from '../types/global'

export class InputSystem {
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys
  private wasd!: { [key: string]: Phaser.Input.Keyboard.Key }
  private scene: Phaser.Scene
  private joystick: JoystickInput = { x: 0, y: 0, active: false }
  private joystickBase?: Phaser.GameObjects.Shape
  private joystickKnob?: Phaser.GameObjects.Shape
  private isTouchDevice = false

  constructor(scene: Phaser.Scene) {
    this.scene = scene
    this.setupKeyboard()
    this.setupJoystick()
  }

  private setupKeyboard(): void {
    this.cursors = this.scene.input.keyboard!.createCursorKeys()
    this.wasd = this.scene.input.keyboard!.addKeys('W,S,A,D') as { [key: string]: Phaser.Input.Keyboard.Key }
    // No catch key needed; catching is via overlap
  }

  private setupJoystick(): void {
    this.isTouchDevice = 'ontouchstart' in window
    
    if (!this.isTouchDevice) return

    const camera = this.scene.cameras.main
    const baseX = 120
    const baseY = camera.height - 120
    const baseRadius = 60
    const knobRadius = 25

    this.joystickBase = this.scene.add.circle(baseX, baseY, baseRadius, 0x333333, 0.3)
    this.joystickKnob = this.scene.add.circle(baseX, baseY, knobRadius, 0x666666, 0.7)
    
    this.joystickBase.setScrollFactor(0)
    this.joystickKnob.setScrollFactor(0)
    this.joystickBase.setDepth(1000)
    this.joystickKnob.setDepth(1001)

    this.joystickKnob.setInteractive({ draggable: true })
    
    this.joystickKnob.on('dragstart', () => {
      this.joystick.active = true
    })

    this.joystickKnob.on('drag', (_pointer: Phaser.Input.Pointer, dragX: number, dragY: number) => {
      const baseX = this.joystickBase!.x
      const baseY = this.joystickBase!.y
      const distance = Phaser.Math.Distance.Between(baseX, baseY, dragX, dragY)
      const maxDistance = baseRadius - knobRadius
      
      if (distance <= maxDistance) {
        this.joystickKnob!.setPosition(dragX, dragY)
      } else {
        const angle = Phaser.Math.Angle.Between(baseX, baseY, dragX, dragY)
        this.joystickKnob!.setPosition(
          baseX + Math.cos(angle) * maxDistance,
          baseY + Math.sin(angle) * maxDistance
        )
      }
      
      const normalizedDistance = Math.min(distance, maxDistance) / maxDistance
      const angle = Phaser.Math.Angle.Between(baseX, baseY, this.joystickKnob!.x, this.joystickKnob!.y)
      
      this.joystick.x = Math.cos(angle) * normalizedDistance
      this.joystick.y = Math.sin(angle) * normalizedDistance
    })

    this.joystickKnob.on('dragend', () => {
      this.joystick.active = false
      this.joystick.x = 0
      this.joystick.y = 0
      this.joystickKnob!.setPosition(this.joystickBase!.x, this.joystickBase!.y)
    })
  }

  getMovementVector(): { x: number; y: number } {
    let x = 0
    let y = 0

    // Keyboard input
    if (this.cursors.left.isDown || this.wasd.A.isDown) x -= 1
    if (this.cursors.right.isDown || this.wasd.D.isDown) x += 1
    if (this.cursors.up.isDown || this.wasd.W.isDown) y -= 1
    if (this.cursors.down.isDown || this.wasd.S.isDown) y += 1

    // Joystick input (overrides keyboard if active)
    if (this.joystick.active) {
      x = this.joystick.x
      y = this.joystick.y
    }

    // Normalize diagonal movement
    if (x !== 0 && y !== 0) {
      const length = Math.sqrt(x * x + y * y)
      x /= length
      y /= length
    }

    return { x, y }
  }

  getCatchPressed(): boolean { return false }

  destroy(): void {
    this.joystickBase?.destroy()
    this.joystickKnob?.destroy()
  }
}
